import sqlite3
import json
from contextlib import contextmanager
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


@contextmanager
def veritabani_baglantisi():
    """Salt okunur SQLite bağlantısı açar ve kullanım sonunda kapatır."""
    db = sqlite3.connect(
        f"{VERITABANI.as_uri()}?mode=ro",
        uri=True
    )
    try:
        db.row_factory = sqlite3.Row
        yield db
    finally:
        db.close()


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
    with veritabani_baglantisi() as db:

        # Teknik göstergeler için tüm geçmiş fiyatları alıyoruz.
        veriler = db.execute(
            """
            SELECT date, open, high, low, close, volume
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
    with veritabani_baglantisi() as db:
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
    with veritabani_baglantisi() as db:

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

    with veritabani_baglantisi() as conn:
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

    with veritabani_baglantisi() as conn:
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

    with veritabani_baglantisi() as conn:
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
    with veritabani_baglantisi() as conn:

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
# --- Ana sayfa: piyasa havası ---


# Yükselen hisse oranına göre olumlu veya olumsuz
# fiyat sinyali belirlenir.
YUKSELEN_OLUMLU = 0.60
YUKSELEN_OLUMSUZ = 0.40

# Günün haber duygusunun son 20 günlük ortalamadan
# ne kadar farklı olması gerektiğini belirler.
DUYGU_ESIK = 0.10


def piyasa_havasi(yukselen, dusen, duygu_farki):
    """Fiyat ve duygu sinyallerinden piyasa havasını döndürür."""
    toplam = yukselen + dusen
    oran = yukselen / toplam if toplam else 0.5

    if oran >= YUKSELEN_OLUMLU:
        fiyat = 1
    elif oran <= YUKSELEN_OLUMSUZ:
        fiyat = -1
    else:
        fiyat = 0

    # Duygu verisi yoksa (None) sadece fiyata bakılır.
    if duygu_farki is None:
        duygu = 0
    elif duygu_farki >= DUYGU_ESIK:
        duygu = 1
    elif duygu_farki <= -DUYGU_ESIK:
        duygu = -1
    else:
        duygu = 0

    # Biri olumlu biri olumsuzsa sinyaller çelişiyor.
    if fiyat * duygu < 0:
        return "parcali"

    sinyal = fiyat + duygu
    if sinyal > 0:
        return "acik"
    if sinyal < 0:
        return "kapali"
    return "parcali"


ORTALAMA_GUN = 60


def bist_ortalamasi(conn, gun_sayisi=ORTALAMA_GUN):
    """BIST 50 eşit ağırlıklı ortalaması: son N günün mumları (% değişim)."""
    gunler = [satir[0] for satir in conn.execute(
        "SELECT DISTINCT date FROM prices ORDER BY date DESC LIMIT ?",
        (gun_sayisi,)
    )][::-1]

    if len(gunler) < 2:
        return []

    satirlar = conn.execute(
        """
        SELECT symbol, date, open, high, low, close, adj_close
        FROM prices
        WHERE date >= ?
        """,
        (gunler[0],)
    ).fetchall()

    fiyatlar = {}
    for satir in satirlar:
        fiyatlar.setdefault(satir["symbol"], {})[satir["date"]] = satir

    mumlar = []
    for gun in gunler:
        toplam = [0.0, 0.0, 0.0, 0.0]
        adet = 0

        for hisse in fiyatlar.values():
            bugun = hisse.get(gun)
            ilk = hisse.get(gunler[0])
            if bugun is None or ilk is None or not bugun["close"]:
                continue

            carpan = bugun["adj_close"] / bugun["close"] / ilk["adj_close"]
            for i, alan in enumerate(("open", "high", "low", "close")):
                toplam[i] += bugun[alan] * carpan
            adet += 1

        if adet:
            acilis, yuksek, dusuk, kapanis = (
                (t / adet - 1) * 100 for t in toplam
            )
            mumlar.append({
                "tarih": gun,
                "acilis": round(acilis, 2),
                "yuksek": round(yuksek, 2),
                "dusuk": round(dusuk, 2),
                "kapanis": round(kapanis, 2),
            })

    return mumlar


def veri_istatistikleri(db):
    """Ana sayfadaki hisse, içerik ve duygu puanı adetleri
    ile fiyat verisinin başladığı gün."""
    satir = db.execute(
        """
        SELECT
            (SELECT COUNT(*) FROM stocks) AS hisse,
            (SELECT COUNT(*) FROM contents) AS icerik,
            (SELECT COUNT(*) FROM sentiments WHERE model = 'BERTurk') AS duygu,
            (SELECT MIN(date) FROM prices) AS ilk_tarih
        """
    ).fetchone()
    return dict(satir)


DUYGU_GUN = 7
EN_AZ_HABER = 3


def haber_duygusu_ozeti(db, gun_sayisi=DUYGU_GUN):
    """Son N işlem gününde hisse başına BERTurk haber duygusu
    (ağırlıklı ortalama) ve haber sayısı."""
    son = db.execute(
        """
        SELECT MAX(trading_date)
        FROM daily_sentiment
        WHERE model = 'BERTurk' AND news_count > 0
        """
    ).fetchone()[0]
    if son is None:
        return None

    gunler = [satir[0] for satir in db.execute(
        "SELECT date FROM trading_days "
        "WHERE date <= ? ORDER BY date DESC LIMIT ?",
        (son, gun_sayisi)
    )]

    satirlar = db.execute(
        """
        SELECT
            d.symbol AS sembol,
            s.name AS ad,
            SUM(d.news_avg_score * d.news_count) / SUM(d.news_count) AS puan,
            SUM(d.news_count) AS haber
        FROM daily_sentiment d
        JOIN stocks s ON s.symbol = d.symbol
        WHERE d.model = 'BERTurk'
          AND d.news_count > 0
          AND d.trading_date BETWEEN ? AND ?
        GROUP BY d.symbol
        """,
        (gunler[-1], son)
    ).fetchall()

    return {
        "baslangic": gunler[-1],
        "bitis": son,
        "haber": sum(satir["haber"] for satir in satirlar),
        "en_az_haber": EN_AZ_HABER,
        "hisseler": [
            {
                "sembol": satir["sembol"],
                "ad": satir["ad"],
                "puan": round(satir["puan"], 3),
                "haber": satir["haber"],
            }
            for satir in satirlar
        ],
    }


def ana_sayfa_hesapla():
    with veritabani_baglantisi() as db:
        # Son 21 işlem günü: 20 günlük seri + değişim için bir önceki gün.
        gunler = [
            satir["date"]
            for satir in db.execute(
                "SELECT date FROM trading_days ORDER BY date DESC LIMIT 21"
            )
        ]

        if len(gunler) < 2:
            raise HTTPException(
                status_code=404,
                detail="Yeterli işlem günü verisi bulunamadı."
            )

        son_gun = gunler[0]
        ilk_gun = gunler[-1]

        fiyatlar = db.execute(
            """
            SELECT p.symbol, s.name, p.date, p.close, p.volume
            FROM prices p
            JOIN stocks s ON s.symbol = p.symbol
            WHERE p.date >= ?
            ORDER BY p.symbol, p.date
            """,
            (ilk_gun,)
        ).fetchall()

        duygular = db.execute(
            """
            SELECT
                trading_date,
                SUM(news_avg_score * news_count) / SUM(news_count) AS ortalama
            FROM daily_sentiment
            WHERE model = 'BERTurk'
              AND trading_date >= ?
            GROUP BY trading_date
            """,
            (ilk_gun,)
        ).fetchall()
        ortalama = bist_ortalamasi(db)
        istatistik = veri_istatistikleri(db)
        haber_duygusu = haber_duygusu_ozeti(db)

    # 1) Satırları hisselere göre grupla.
    gruplar = {}
    for satir in fiyatlar:
        gruplar.setdefault(satir["symbol"], []).append(satir)

    # 2) Her gün kaç hisse yükseldi / düştü.
    yukselen = {}
    dusen = {}
    for satirlar in gruplar.values():
        for onceki, bugun in zip(satirlar, satirlar[1:]):
            gun = bugun["date"]
            if bugun["close"] > onceki["close"]:
                yukselen[gun] = yukselen.get(gun, 0) + 1
            elif bugun["close"] < onceki["close"]:
                dusen[gun] = dusen.get(gun, 0) + 1

    gecmis = [
        {
            "tarih": gun,
            "yukselen": yukselen.get(gun, 0),
            "dusen": dusen.get(gun, 0),
        }
        for gun in reversed(gunler[:10])
    ]

    # 3) Hisse listesi: arama, kayan bant ve kartlar için.
    hisseler = []
    for sembol, satirlar in gruplar.items():
        son = satirlar[-1]
        if son["date"] != son_gun or len(satirlar) < 2:
            continue
        onceki = satirlar[-2]
        hisseler.append({
            "sembol": sembol,
            "ad": son["name"],
            "kapanis": son["close"],
            "degisim_yuzde": round(
                (son["close"] / onceki["close"] - 1) * 100, 2
            ),
            "hacim_tl": round(son["close"] * son["volume"]),
            "seri": [round(s["close"], 2) for s in satirlar[-20:]],
        })

    # 4) Duygu: son günün değeri, önceki 20 günün ortalamasına göre farkı.
    gunluk_duygu = {s["trading_date"]: s["ortalama"] for s in duygular}
    bugun_duygu = gunluk_duygu.get(son_gun)
    onceki_duygular = [
        gunluk_duygu[g] for g in gunler[1:] if g in gunluk_duygu
    ]

    duygu_farki = None
    if bugun_duygu is not None and onceki_duygular:
        normal = sum(onceki_duygular) / len(onceki_duygular)
        duygu_farki = bugun_duygu - normal

    bugun = gecmis[-1]
    return {
        "son_islem_gunu": son_gun,
        "yukselen": bugun["yukselen"],
        "dusen": bugun["dusen"],
        "gecmis": gecmis,
        "duygu": None if bugun_duygu is None else {
            "ortalama": round(bugun_duygu, 3),
            "fark": None if duygu_farki is None else round(duygu_farki, 3),
        },
        "hava": piyasa_havasi(bugun["yukselen"], bugun["dusen"], duygu_farki),
        "hisseler": hisseler,
        "ortalama": ortalama,
      "istatistik": istatistik,
        "haber_duygusu": haber_duygusu,
    }


def _salt_okunur_baglanti(db_yolu):
    uri = f"{Path(db_yolu).resolve().as_uri()}?mode=ro"
    try:
        conn = sqlite3.connect(uri, uri=True)
    except sqlite3.Error:
        conn = _salt_okunur_baglanti(db_yolu)
    return conn


@app.get("/isi-haritasi")
def isi_haritasi():
    from pathlib import Path

    db_yolu = Path(__file__).resolve().parent.parent / "data" / "borsa.db"
    conn = _salt_okunur_baglanti(db_yolu)
    cur = conn.cursor()

    try:
        sorgu = """
        WITH sirali AS (
            SELECT
                symbol,
                date,
                close,
                ROW_NUMBER() OVER (
                    PARTITION BY symbol ORDER BY date DESC
                ) AS rn
            FROM prices
        )
        SELECT
            g1.symbol AS sembol,
            g1.date AS tarih,
            g1.close AS fiyat,
            g2.close AS onceki_fiyat,
            CASE
                WHEN g2.close IS NOT NULL AND g2.close != 0
                THEN ROUND(((g1.close - g2.close) / g2.close) * 100, 2)
                ELSE 0.0
            END AS degisim
        FROM sirali g1
        LEFT JOIN sirali g2
            ON g1.symbol = g2.symbol AND g2.rn = 2
        WHERE g1.rn = 1
        ORDER BY degisim DESC
        """
        satirlar = cur.execute(sorgu).fetchall()
        hisseler = [dict(r) for r in satirlar]
        return {"hisseler": hisseler}
    finally:
        conn.close()


# Ana sayfa verisi günde bir kez değişir: sonucu sakla, veritabanı değişince yeniden hesapla.
_ana_sayfa_onbellek = {"surum": None, "veri": None}

@app.get("/ana-sayfa")
def ana_sayfa_ozeti():
    surum = VERITABANI.stat().st_mtime_ns
    if _ana_sayfa_onbellek["surum"] != surum:
        _ana_sayfa_onbellek["veri"] = ana_sayfa_hesapla()
        _ana_sayfa_onbellek["surum"] = surum
    return _ana_sayfa_onbellek["veri"]
