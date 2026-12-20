"""
Ana sayfa hesaplarının testi: piyasa_havasi() ve bist_ortalamasi().

Gerçek veritabanına dokunmaz: bellekte geçici bir veritabanı kurar.
Çalıştırma: python tests\\test_ana_sayfa.py
"""

import sqlite3
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from web.main import bist_ortalamasi, piyasa_havasi  # noqa: E402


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


if __name__ == "__main__":
    test_piyasa_havasi()
    test_bist_ortalamasi()
    test_bolunme()
    test_eksik_gun_ve_bos_veri()
    print("Tüm ana sayfa testleri geçti.")