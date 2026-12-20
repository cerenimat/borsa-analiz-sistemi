"""
Ana sayfa hesaplarının testi: piyasa_havasi() ve bist_ortalamasi().

Gerçek veritabanına dokunmaz: bellekte geçici bir veritabanı kurar.
Çalıştırma: python tests\\test_ana_sayfa.py
"""

import sqlite3
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from web.main import bist_ortalamasi, haber_duygusu_ozeti, piyasa_havasi  # noqa: E402

SEMA = Path(__file__).resolve().parent.parent / "data_collection" / "schema.sql"


def test_piyasa_havasi():
    # (yükselen, düşen, duygu farkı) -> beklenen hava
    durumlar = {
        "cogu_yukseldi": ((35, 15, None), "acik"),
        "cogu_dustu": ((15, 35, None), "kapali"),
        "yari_yariya": ((25, 25, None), "parcali"),
        "sinir_yuzde_60": ((30, 20, None), "acik"),
        "sinir_yuzde_40": ((20, 30, None), "kapali"),
        "fiyat_notr_duygu_olumlu": ((25, 25, 0.12), "acik"),
        "fiyat_notr_duygu_olumsuz": ((25, 25, -0.12), "kapali"),
        "celiski": ((35, 15, -0.15), "parcali"),
        "duygu_esik_alti": ((35, 15, 0.05), "acik"),
        "hic_veri_yok": ((0, 0, None), "parcali"),
    }
    for ad, (girdi, beklenen) in durumlar.items():
        sonuc = piyasa_havasi(*girdi)
        assert sonuc == beklenen, f"{ad}: {sonuc} != {beklenen}"


def make_db(fiyatlar) -> sqlite3.Connection:
    """fiyatlar: (sembol, tarih, kapanış, düzeltilmiş kapanış) listesi."""
    conn = sqlite3.connect(":memory:")
    conn.row_factory = sqlite3.Row
    conn.execute(
        """CREATE TABLE prices (symbol TEXT, date TEXT, open REAL, high REAL,
           low REAL, close REAL, adj_close REAL, volume INTEGER)"""
    )
    conn.executemany(
        "INSERT INTO prices VALUES (?, ?, ?, ?, ?, ?, ?, 0)",
        [(s, t, k, k, k, k, a) for s, t, k, a in fiyatlar],
    )
    return conn


def test_bist_ortalamasi():
    # A: 10 -> 11 -> 12 (+%10, +%20), B: 100 -> 90 -> 99 (-%10, -%1)
    conn = make_db([
        ("A", "2026-11-02", 10, 10), ("A", "2026-11-03", 11, 11), ("A", "2026-11-04", 12, 12),
        ("B", "2026-11-02", 100, 100), ("B", "2026-11-03", 90, 90), ("B", "2026-11-04", 99, 99),
    ])
    mumlar = bist_ortalamasi(conn)
    assert [m["tarih"] for m in mumlar] == ["2026-11-02", "2026-11-03", "2026-11-04"]
    # İlk gün 0, sonra iki hissenin ortalama değişimi: (10 - 10) / 2 = 0, (20 - 1) / 2 = 9,5
    assert [m["kapanis"] for m in mumlar] == [0.0, 0.0, 9.5], mumlar

    # Gün sayısı sınırı: son 2 gün, başlangıç yeniden 0 olur.
    mumlar = bist_ortalamasi(conn, gun_sayisi=2)
    assert [m["tarih"] for m in mumlar] == ["2026-11-03", "2026-11-04"]
    assert mumlar[0]["kapanis"] == 0.0


def test_bolunme():
    # Hisse 2'ye bölündü: ham kapanış 20 -> 10 ama düzeltilmiş kapanış aynı (10).
    # Gerçek değişim %0 olmalı, sahte %-50 düşüş görünmemeli.
    conn = make_db([("C", "2026-11-02", 20, 10), ("C", "2026-11-03", 10, 10)])
    mumlar = bist_ortalamasi(conn)
    assert mumlar[-1]["kapanis"] == 0.0, mumlar


def test_eksik_gun_ve_bos_veri():
    # B ikinci gün işlem görmemiş: o gün yalnızca A'nın değişimi sayılır.
    conn = make_db([
        ("A", "2026-11-02", 10, 10), ("A", "2026-11-03", 11, 11),
        ("B", "2026-11-02", 50, 50),
    ])
    assert bist_ortalamasi(conn)[-1]["kapanis"] == 10.0

    # Tek gün ya da hiç veri yoksa boş liste döner.
    assert bist_ortalamasi(make_db([])) == []
    assert bist_ortalamasi(make_db([("A", "2026-11-02", 10, 10)])) == []


def sema_db() -> sqlite3.Connection:
    """Gerçek şemayla (tablolar ve görünümler) bellekte boş bir veritabanı."""
    conn = sqlite3.connect(":memory:")
    conn.row_factory = sqlite3.Row
    conn.executescript(SEMA.read_text(encoding="utf-8"))
    return conn


def icerik_ekle(conn, sembol, tur, gun, puan, sirket_bildirimi=None):
    """Tek içerik + hisse bağlantısı + BERTurk puanı ekler."""
    cur = conn.execute(
        """INSERT INTO contents (type, source, text, published_at, trading_date, is_company_notice)
           VALUES (?, 'test', 'metin', ?, ?, ?)""",
        (tur, f"{gun}T12:00:00+03:00", gun, sirket_bildirimi),
    )
    conn.execute("INSERT INTO content_symbols VALUES (?, ?)", (cur.lastrowid, sembol))
    etiket = "positive" if puan > 0 else "negative" if puan < 0 else "neutral"
    conn.execute("INSERT INTO sentiments (content_id, model, label, score) VALUES (?, 'BERTurk', ?, ?)",
                 (cur.lastrowid, etiket, puan))


def test_haber_duygusu():
    conn = sema_db()
    for sembol in ("A", "B", "C"):
        conn.execute("INSERT INTO stocks (symbol, name, yahoo_symbol) VALUES (?, ?, ?)",
                     (sembol, f"{sembol} Şirketi", f"{sembol}.IS"))
    # 8 işlem günü (1-10 Aralık, hafta sonu yok)
    gunler = ["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04",
              "2026-12-05", "2026-12-08", "2026-12-09", "2026-12-10"]
    for gun in gunler:
        conn.execute("INSERT INTO prices VALUES ('A', ?, 10, 10, 10, 10, 10, 0)", (gun,))

    # A: son gün 3 haber (ortalama 0,6); 1 Aralık'taki haber 7 günlük pencerenin dışında kalmalı
    for puan in (0.9, 0.6, 0.3):
        icerik_ekle(conn, "A", "news", "2026-12-10", puan)
    icerik_ekle(conn, "A", "news", "2026-12-01", -1.0)
    # Yorumlar haber sayılmaz
    icerik_ekle(conn, "A", "comment", "2026-12-10", -1.0)
    # B: 1 haber; şirket bildirimi olmayan KAP duyurusu (borsa duyurusu) sayılmaz
    icerik_ekle(conn, "B", "news", "2026-12-09", -0.5)
    icerik_ekle(conn, "B", "kap", "2026-12-09", -1.0, sirket_bildirimi=0)

    ozet = haber_duygusu_ozeti(conn)
    assert ozet["baslangic"] == "2026-12-02" and ozet["bitis"] == "2026-12-10", ozet
    assert ozet["haber"] == 4, ozet
    hisseler = {h["sembol"]: h for h in ozet["hisseler"]}
    assert set(hisseler) == {"A", "B"}, hisseler          # C'nin haberi yok
    assert hisseler["A"]["puan"] == 0.6 and hisseler["A"]["haber"] == 3, hisseler["A"]
    assert hisseler["B"]["puan"] == -0.5 and hisseler["B"]["haber"] == 1, hisseler["B"]

    # Hiç haber yoksa None döner
    assert haber_duygusu_ozeti(sema_db()) is None


if __name__ == "__main__":
    test_piyasa_havasi()
    test_bist_ortalamasi()
    test_bolunme()
    test_eksik_gun_ve_bos_veri()
    test_haber_duygusu()
    print("Tüm ana sayfa testleri geçti.")
