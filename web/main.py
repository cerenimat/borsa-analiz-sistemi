
import sqlite3
import json
from forecasting.predict import predict_next_day
from web.teknik_gostergeler import (
    hareketli_ortalama_hesapla,
    rsi_hesapla
)
from datetime import date
from pathlib import Path

from fastapi import FastAPI, HTTPException

app = FastAPI(title="Borsa Analiz Sistemi")

# Proje ana klasörünü buluyoruz.
PROJE_KLASORU = Path(__file__).resolve().parent.parent

# Veritabanının konumunu belirliyoruz.
VERITABANI = PROJE_KLASORU / "data" / "borsa.db"

MODELLER_KLASORU = PROJE_KLASORU / "models"


@app.get("/")
def ana_sayfa():
    return {"mesaj": "Borsa Analiz Sistemi API çalışıyor"}


@app.get("/fiyat/{sembol}")
def hisse_fiyatlari(
    sembol: str,
    start: date | None = None,
    end: date | None = None
):
    if start and end and start > end:
        raise HTTPException(
            status_code=400,
            detail="Başlangıç tarihi bitiş tarihinden sonra olamaz."
        )

    # Veritabanını salt okunur modda açıyoruz.
    with sqlite3.connect(
        f"{VERITABANI.as_uri()}?mode=ro",
        uri=True
    ) as db:
        db.row_factory = sqlite3.Row

        # Teknik göstergeler için tüm geçmiş fiyatları alıyoruz.
        veriler = db.execute(
            """
            SELECT date, close, volume
            FROM prices
            WHERE symbol = ?
            ORDER BY date ASC
            """,
            (sembol.upper(),)
        ).fetchall()

    if not veriler:
        raise HTTPException(
            status_code=404,
            detail="Bu hisse için fiyat verisi bulunamadı."
        )

    # Kapanış fiyatlarını ayrı bir listeye alıyoruz.
    kapanis_fiyatlari = [
        satir["close"] for satir in veriler
    ]

    # Teknik göstergeleri hesaplıyoruz.
    ma20 = hareketli_ortalama_hesapla(kapanis_fiyatlari, 20)
    ma50 = hareketli_ortalama_hesapla(kapanis_fiyatlari, 50)
    rsi14 = rsi_hesapla(kapanis_fiyatlari, 14)

    # Fiyat verilerini göstergelerle birleştiriyoruz.
    fiyatlar = []

    for i, satir in enumerate(veriler):
        fiyat = dict(satir)

        fiyat["ma20"] = ma20[i]
        fiyat["ma50"] = ma50[i]
        fiyat["rsi14"] = rsi14[i]

        fiyatlar.append(fiyat)

    # Tarih filtresini hesaplamalardan sonra uyguluyoruz.
    if start:
        fiyatlar = [
            fiyat for fiyat in fiyatlar
            if fiyat["date"] >= start.isoformat()
        ]

    if end:
        fiyatlar = [
            fiyat for fiyat in fiyatlar
            if fiyat["date"] <= end.isoformat()
        ]

    if not fiyatlar:
        raise HTTPException(
            status_code=404,
            detail="Bu hisse için fiyat verisi bulunamadı."
        )

    return {
        "sembol": sembol.upper(),
        "fiyatlar": fiyatlar
    }


@app.get("/veri-durumu/{sembol}")
def veri_durumu(sembol: str):
    from contextlib import closing

    with closing(sqlite3.connect(
        f"{VERITABANI.as_uri()}?mode=ro", uri=True
    )) as db:
        son_gun = db.execute(
            "SELECT MAX(date) FROM prices WHERE symbol = ?",
            (sembol.upper(),)
        ).fetchone()[0]
        guncelleme = db.execute(
            """SELECT run_at FROM update_log
               WHERE symbol = ? AND source = 'yfinance'
                 AND status = 'success'
               ORDER BY datetime(run_at) DESC, id DESC LIMIT 1""",
            (sembol.upper(),)
        ).fetchone()
    return {"sembol": sembol.upper(), "son_islem_gunu": son_gun,
            "son_guncelleme": guncelleme[0] if guncelleme else None}


@app.get("/hisseler")
def hisseleri_listele():
    with sqlite3.connect(
        f"{VERITABANI.as_uri()}?mode=ro",
        uri=True
    ) as db:
        db.row_factory = sqlite3.Row

        hisseler = db.execute(
            """
            SELECT symbol, name
            FROM stocks
            ORDER BY symbol ASC
            """
        ).fetchall()

    return {
        "hisseler": [dict(hisse) for hisse in hisseler]
    }

@app.get("/tahmin/{sembol}")
def hisse_tahmini(sembol: str):
    try:
        sonuc = predict_next_day(sembol.upper())
        return sonuc

    except FileNotFoundError:
        raise HTTPException(
            status_code=404,
            detail=f"{sembol.upper()} için eğitilmiş model bulunamadı."
        )


@app.get("/duygu/{sembol}")
def duygu_analizi(
    sembol: str,
    baslangic: date | None = None,
    bitis: date | None = None
):
    if baslangic and bitis and baslangic > bitis:
        raise HTTPException(
            status_code=400,
            detail="Başlangıç tarihi bitiş tarihinden büyük olamaz."
        )

    sorgu = """
        SELECT trading_date, news_avg_score, news_count,
               comment_avg_score, comment_count
        FROM daily_sentiment
        WHERE symbol = ? AND model = ?
    """

    parametreler = [sembol.upper(), "BERTurk"]

    if baslangic:
        sorgu += " AND trading_date >= ?"
        parametreler.append(baslangic.isoformat())

    if bitis:
        sorgu += " AND trading_date <= ?"
        parametreler.append(bitis.isoformat())

    sorgu += " ORDER BY trading_date ASC"

    with sqlite3.connect(
        f"file:{VERITABANI.as_posix()}?mode=ro",
        uri=True
    ) as conn:
        conn.row_factory = sqlite3.Row
        sonuclar = conn.execute(sorgu, parametreler).fetchall()

    return {
        "sembol": sembol.upper(),
        "model": "BERTurk",
        "duygu_analizleri": [dict(satir) for satir in sonuclar]
    }

@app.get("/icerikler/{sembol}")
def icerikleri_getir(
    sembol: str,
    baslangic: date | None = None,
    bitis: date | None = None
):
    if baslangic and bitis and baslangic > bitis:
        raise HTTPException(
            status_code=400,
            detail="Başlangıç tarihi bitiş tarihinden büyük olamaz."
        )

    sorgu = """
        SELECT c.id, c.published_at, c.type, c.source,
               c.title,
               CASE WHEN length(c.text) > 300
                    THEN substr(c.text, 1, 297) || '...'
                    ELSE c.text END AS text,
               CASE WHEN c.type = 'comment' THEN NULL
                    ELSE c.url END AS url, c.trading_date,
               s.label, s.score
        FROM contents c
        JOIN content_symbols cs ON cs.content_id = c.id
        JOIN sentiments s ON s.content_id = c.id
        WHERE cs.symbol = ?
          AND s.model = ?
          AND c.purpose = 'analysis'
    """

    parametreler = [sembol.upper(), "BERTurk"]

    if baslangic:
        sorgu += " AND c.trading_date >= ?"
        parametreler.append(baslangic.isoformat())

    if bitis:
        sorgu += " AND c.trading_date <= ?"
        parametreler.append(bitis.isoformat())

    sorgu += " ORDER BY c.published_at DESC LIMIT 50"

    with sqlite3.connect(
        f"file:{VERITABANI.as_posix()}?mode=ro",
        uri=True
    ) as conn:
        conn.row_factory = sqlite3.Row
        sonuclar = conn.execute(
            sorgu, parametreler
        ).fetchall()

    return {
        "sembol": sembol.upper(),
        "model": "BERTurk",
        "icerikler": [dict(satir) for satir in sonuclar]
    }

@app.get("/duygu-dagilimi/{sembol}")
def duygu_dagilimi(
    sembol: str,
    baslangic: date | None = None,
    bitis: date | None = None
):
    if baslangic and bitis and baslangic > bitis:
        raise HTTPException(
            status_code=400,
            detail="Başlangıç tarihi bitiş tarihinden büyük olamaz."
        )

    sorgu = """
        SELECT
            CASE
                WHEN c.type IN ('news', 'kap') THEN 'haber'
                WHEN c.type = 'comment' THEN 'yorum'
            END AS tur,
            s.label,
            COUNT(DISTINCT c.id) AS adet
        FROM contents c
        JOIN content_symbols cs ON cs.content_id = c.id
        JOIN sentiments s ON s.content_id = c.id
        WHERE cs.symbol = ?
          AND s.model = ?
          AND c.purpose = 'analysis'
          AND c.type IN ('news', 'kap', 'comment')
    """

    parametreler = [sembol.upper(), "BERTurk"]

    if baslangic:
        sorgu += " AND c.trading_date >= ?"
        parametreler.append(baslangic.isoformat())

    if bitis:
        sorgu += " AND c.trading_date <= ?"
        parametreler.append(bitis.isoformat())

    sorgu += " GROUP BY tur, s.label"

    with sqlite3.connect(
        f"file:{VERITABANI.as_posix()}?mode=ro",
        uri=True
    ) as conn:
        conn.row_factory = sqlite3.Row
        sonuclar = conn.execute(
            sorgu, parametreler
        ).fetchall()

    dagilim = {
        "haber": {
            "positive": 0,
            "negative": 0,
            "neutral": 0
        },
        "yorum": {
            "positive": 0,
            "negative": 0,
            "neutral": 0
        }
    }

    for satir in sonuclar:
        dagilim[satir["tur"]][satir["label"]] = satir["adet"]

    return {
        "sembol": sembol.upper(),
        "model": "BERTurk",
        "dagilim": dagilim
    }

@app.get("/model-performansi/{sembol}")
def model_performansi(sembol: str):
    sembol = sembol.upper()

    if not sembol.isascii() or not sembol.isalnum():
        raise HTTPException(
            status_code=400,
            detail="Geçersiz hisse sembolü."
        )

    dosya_yolu = MODELLER_KLASORU / sembol / "metrics.json"

    if not dosya_yolu.is_file():
        raise HTTPException(
            status_code=404,
            detail="Bu hisse için model performans verisi bulunamadı."
        )

    try:
        with open(dosya_yolu, "r", encoding="utf-8") as dosya:
            performans = json.load(dosya)

    except (OSError, ValueError):
        raise HTTPException(
            status_code=500,
            detail="Model performans verisi okunamadı."
        )

    return performans

@app.get("/test-tahminleri/{sembol}")
def test_tahminleri(sembol: str):
    sembol = sembol.upper()

    if not sembol.isascii() or not sembol.isalnum():
        raise HTTPException(
            status_code=400,
            detail="Geçersiz hisse sembolü."
        )

    dosya_yolu = (
        MODELLER_KLASORU / sembol / "test_predictions.json"
    )

    if not dosya_yolu.is_file():
        raise HTTPException(
            status_code=404,
            detail="Bu hisse için test tahminleri bulunamadı."
        )

    try:
        with open(dosya_yolu, "r", encoding="utf-8") as dosya:
            test_verileri = json.load(dosya)

    except (OSError, ValueError):
        raise HTTPException(
            status_code=500,
            detail="Test tahminleri okunamadı."
        )

    return test_verileri

@app.get("/piyasa-duygu-ozeti")
def piyasa_duygu_ozeti():
    with sqlite3.connect(
        f"file:{VERITABANI}?mode=ro",
        uri=True
    ) as conn:

        conn.row_factory = sqlite3.Row

        son_islem_gunu = conn.execute(
            "SELECT MAX(date) FROM prices"
        ).fetchone()[0]

        if son_islem_gunu is None:
            raise HTTPException(
                status_code=404,
                detail="İşlem günü verisi bulunamadı."
            )

        sorgu = """
            SELECT
                s.symbol,
                s.name,
                d.news_avg_score,
                COALESCE(d.news_count, 0) AS news_count,
                d.comment_avg_score,
                COALESCE(d.comment_count, 0) AS comment_count
            FROM stocks s
            LEFT JOIN daily_sentiment d
                ON d.symbol = s.symbol
                AND d.model = 'BERTurk'
                AND d.trading_date = ?
            ORDER BY
                d.news_avg_score IS NULL,
                d.news_avg_score DESC,
                s.symbol
        """

        satirlar = conn.execute(
            sorgu,
            (son_islem_gunu,)
        ).fetchall()

    return {
        "son_islem_gunu": son_islem_gunu,
        "model": "BERTurk",
        "hisseler": [dict(satir) for satir in satirlar]
    }


