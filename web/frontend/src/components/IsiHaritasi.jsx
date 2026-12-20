import React, { useEffect, useMemo, useRef, useState } from 'react';
import HisseLogo from './HisseLogo';

// BIST 50 hisseleri için sektör ve yaklaşık ağırlık (kutu büyüklüğü) haritası
const SEKTOR_HARITASI = {
  // Bankacılık & Finans
  AKBNK: { sektor: 'Finansallar', agirlik: 75 },
  GARAN: { sektor: 'Finansallar', agirlik: 95 },
  ISCTR: { sektor: 'Finansallar', agirlik: 70 },
  YKBNK: { sektor: 'Finansallar', agirlik: 65 },
  HALKB: { sektor: 'Finansallar', agirlik: 35 },
  VAKBN: { sektor: 'Finansallar', agirlik: 40 },
  TSKB:  { sektor: 'Finansallar', agirlik: 20 },
  TURSG: { sektor: 'Finansallar', agirlik: 28 },
  KCHOL: { sektor: 'Holding & Yatırım', agirlik: 100 },
  SAHOL: { sektor: 'Holding & Yatırım', agirlik: 60 },
  ENKAI: { sektor: 'Holding & Yatırım', agirlik: 68 },
  OYAKC: { sektor: 'Holding & Yatırım', agirlik: 25 },
  // Ulaştırma
  THYAO: { sektor: 'Ulaştırma', agirlik: 110 },
  PGSUS: { sektor: 'Ulaştırma', agirlik: 55 },
  TAVHL: { sektor: 'Ulaştırma', agirlik: 35 },
  // Enerji & Akaryakıt
  TUPRS: { sektor: 'Enerji', agirlik: 90 },
  ASTOR: { sektor: 'Enerji', agirlik: 45 },
  ENJSA: { sektor: 'Enerji', agirlik: 28 },
  AKSEN: { sektor: 'Enerji', agirlik: 25 },
  CWENE: { sektor: 'Enerji', agirlik: 18 },
  CANTE: { sektor: 'Enerji', agirlik: 15 },
  ENERY: { sektor: 'Enerji', agirlik: 18 },
  // Teknoloji & İletişim
  ASELS: { sektor: 'Teknoloji & İletişim', agirlik: 95 },
  TCELL: { sektor: 'Teknoloji & İletişim', agirlik: 60 },
  TTKOM: { sektor: 'Teknoloji & İletişim', agirlik: 45 },
  // Otomotiv & Sanayi
  FROTO: { sektor: 'Sanayi & Otomotiv', agirlik: 78 },
  TOASO: { sektor: 'Sanayi & Otomotiv', agirlik: 42 },
  EREGL: { sektor: 'Sanayi & Otomotiv', agirlik: 55 },
  KRDMD: { sektor: 'Sanayi & Otomotiv', agirlik: 26 },
  SISE:  { sektor: 'Sanayi & Otomotiv', agirlik: 48 },
  BRSAN: { sektor: 'Sanayi & Otomotiv', agirlik: 24 },
  SASA:  { sektor: 'Sanayi & Otomotiv', agirlik: 38 },
  PETKM: { sektor: 'Sanayi & Otomotiv', agirlik: 28 },
  HEKTS: { sektor: 'Sanayi & Otomotiv', agirlik: 22 },
  GUBRF: { sektor: 'Sanayi & Otomotiv', agirlik: 30 },
  CIMSA: { sektor: 'Sanayi & Otomotiv', agirlik: 22 },
  BTCIM: { sektor: 'Sanayi & Otomotiv', agirlik: 16 },
  ALARK: { sektor: 'Sanayi & Otomotiv', agirlik: 28 },
  // Tüketim & Perakende
  BIMAS: { sektor: 'Tüketim & Perakende', agirlik: 85 },
  MGROS: { sektor: 'Tüketim & Perakende', agirlik: 36 },
  CCOLA: { sektor: 'Tüketim & Perakende', agirlik: 45 },
  AEFES: { sektor: 'Tüketim & Perakende', agirlik: 34 },
  ULKER: { sektor: 'Tüketim & Perakende', agirlik: 24 },
  DOAS:  { sektor: 'Tüketim & Perakende', agirlik: 26 },
  MAVI:  { sektor: 'Tüketim & Perakende', agirlik: 22 },
  // Gayrimenkul & Diğer
  EKGYO: { sektor: 'Gayrimenkul & Diğer', agirlik: 35 },
  ECILC: { sektor: 'Gayrimenkul & Diğer', agirlik: 22 },
  TRALT: { sektor: 'Gayrimenkul & Diğer', agirlik: 18 },
  TRMET: { sektor: 'Gayrimenkul & Diğer', agirlik: 18 },
  CVKMD: { sektor: 'Gayrimenkul & Diğer', agirlik: 16 },
  GLRMK: { sektor: 'Gayrimenkul & Diğer', agirlik: 22 },
};

// Basit Squarified Treemap yerleştirme algoritması
function treemapHesapla(ogeler, x, y, w, h) {
  if (!ogeler.length || w <= 0 || h <= 0) return [];
  const toplam = ogeler.reduce((acc, o) => acc + o.agirlik, 0);
  if (toplam <= 0) return [];

  const sonuclar = [];
  let kalan = [...ogeler].sort((a, b) => b.agirlik - a.agirlik);
  let cx = x, cy = y, cw = w, ch = h, kalanToplam = toplam;

  while (kalan.length > 0) {
    const yatay = cw >= ch;
    const boyut = yatay ? ch : cw;
    let satir = [kalan[0]];
    let satirToplam = kalan[0].agirlik;
    let i = 1;

    const enKotuOran = (liste, sToplam) => {
      const uzunluk = (sToplam / kalanToplam) * (yatay ? cw : ch);
      if (uzunluk <= 0) return Infinity;
      let maxOran = 0;
      for (const el of liste) {
        const kalinlik = (el.agirlik / sToplam) * boyut;
        const oran = Math.max(uzunluk / kalinlik, kalinlik / uzunluk);
        if (oran > maxOran) maxOran = oran;
      }
      return maxOran;
    };

    while (i < kalan.length) {
      const yeniSatir = [...satir, kalan[i]];
      const yeniToplam = satirToplam + kalan[i].agirlik;
      if (enKotuOran(yeniSatir, yeniToplam) <= enKotuOran(satir, satirToplam)) {
        satir = yeniSatir;
        satirToplam = yeniToplam;
        i++;
      } else {
        break;
      }
    }

    const seritGenislik = (satirToplam / kalanToplam) * (yatay ? cw : ch);
    let offset = 0;
    for (const el of satir) {
      const seritUzunluk = (el.agirlik / satirToplam) * boyut;
      sonuclar.push({
        ...el,
        x: yatay ? cx : cx + offset,
        y: yatay ? cy + offset : cy,
        w: yatay ? seritGenislik : seritUzunluk,
        h: yatay ? seritUzunluk : seritGenislik,
      });
      offset += seritUzunluk;
    }

    if (yatay) {
      cx += seritGenislik;
      cw -= seritGenislik;
    } else {
      cy += seritGenislik;
      ch -= seritGenislik;
    }
    kalanToplam -= satirToplam;
    kalan = kalan.slice(satir.length);
  }

  return sonuclar;
}

// Türkçe sayı biçimi: +%2,43 / −%1,20 / 12,50
const tr2 = (x) => Number(x).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const yuzde = (x) => `${x > 0 ? '+' : x < 0 ? '−' : ''}%${tr2(Math.abs(x))}`;

// Investing.com tarzı -3% -> 0% -> +3% renk skalası
function renkGetir(degisim) {
  if (degisim >= 3) return { bg: '#0b6e4f', text: '#ffffff' };
  if (degisim >= 2) return { bg: '#1e8a63', text: '#ffffff' };
  if (degisim >= 1) return { bg: '#5ca98a', text: '#ffffff' };
  if (degisim > 0.2) return { bg: '#9fd0ba', text: '#0f172a' };
  if (degisim > 0) return { bg: '#cde5da', text: '#0f172a' };
  if (degisim === 0) return { bg: '#e2e8f0', text: '#334155' };
  if (degisim > -0.2) return { bg: '#f5d0cc', text: '#0f172a' };
  if (degisim > -1) return { bg: '#f0aba5', text: '#0f172a' };
  if (degisim > -2) return { bg: '#df6b62', text: '#ffffff' };
  if (degisim > -3) return { bg: '#cc443b', text: '#ffffff' };
  return { bg: '#a8241d', text: '#ffffff' };
}

export default function IsiHaritasi({ onHisseSec }) {
  const [veriler, setVeriler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  // Kutunun üzerine gelince ya da Tab ile odaklanınca açılan bilgi kutusu
  const haritaRef = useRef(null);
  const [ipucu, setIpucu] = useState(null);
  const ipucuGoster = (e, h) => {
    const k = haritaRef.current?.getBoundingClientRect();
    if (!k) return;
    const r = e.currentTarget.getBoundingClientRect();
    setIpucu({
      h,
      x: Math.min(Math.max(r.left - k.left + r.width / 2, 90), k.width - 90),
      altta: r.bottom - k.top + 70 < k.height,
      y: r.bottom - k.top + 6,
      ust: r.top - k.top - 6,
    });
  };

  useEffect(() => {
    let iptal = false;
    async function getir() {
      try {
        setYukleniyor(true);
        setHata(null);
        let res = await fetch('/api/isi-haritasi');
        if (!res.ok) {
          res = await fetch('http://127.0.0.1:8000/isi-haritasi');
        }
        if (!res.ok) throw new Error('Isı haritası verisi alınamadı.');
        const json = await res.json();
        const liste = Array.isArray(json)
          ? json
          : json?.hisseler || json?.veri || json?.data || [];
        if (!iptal) setVeriler(liste);
      } catch (err) {
        if (!iptal) setHata(err.message || 'Bağlantı hatası');
      } finally {
        if (!iptal) setYukleniyor(false);
      }
    }
    getir();
    const timer = setInterval(getir, 5 * 60 * 1000); // 5 dakikada bir yenile
    return () => {
      iptal = true;
      clearInterval(timer);
    };
  }, []);

  // Hisseleri sektörlere göre gruplayıp treemap koordinatlarını hesapla
  const sektorBloklari = useMemo(() => {
    if (!veriler.length) return [];
    const gruplar = {};
    for (const item of veriler) {
      const hamSembol = item.sembol || item.symbol || '';
      const kod = hamSembol.replace('.IS', '');
      const bilgi = SEKTOR_HARITASI[kod] || { sektor: 'Diğer', agirlik: 20 };
      const degisim = Number(item.degisim ?? 0);
      const fiyat = item.fiyat ?? item.close;
      if (!gruplar[bilgi.sektor]) {
        gruplar[bilgi.sektor] = { ad: bilgi.sektor, agirlik: 0, hisseler: [], degisimToplam: 0 };
      }
      gruplar[bilgi.sektor].hisseler.push({ sembol: hamSembol, kod, degisim, fiyat, agirlik: bilgi.agirlik });
      gruplar[bilgi.sektor].agirlik += bilgi.agirlik;
      gruplar[bilgi.sektor].degisimToplam += degisim;
    }

    const sektorListesi = Object.values(gruplar).map((g) => ({
      ...g,
      ortDegisim: g.hisseler.length ? g.degisimToplam / g.hisseler.length : 0,
    }));

    return treemapHesapla(sektorListesi, 0, 0, 100, 100);
  }, [veriler]);

  return (
    <section
      style={{
        background: '#0A2540',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '14px',
        padding: '16px',
        marginBottom: '20px',
        color: '#f8fafc',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
        <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
          BIST 50 Isı Haritası
        </h2>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
          Sektörlere göre gruplanmış • Detay için hisseye tıklayın
        </span>
      </div>

      {yukleniyor && <p style={{ color: '#94a3b8', margin: '20px 0' }}>Isı haritası yükleniyor...</p>}
      {!yukleniyor && hata && <p style={{ color: '#f87171', margin: '20px 0' }}>{hata}</p>}

      {!yukleniyor && !hata && sektorBloklari.length > 0 && (
        <>
          <div ref={haritaRef} style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '500px',
              background: '#071b30',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            {sektorBloklari.map((sektor) => {
              const hisseKutulari = treemapHesapla(sektor.hisseler, 0, 0, 100, 100);
              const sRenk = sektor.ortDegisim >= 0 ? '#00D06C' : '#f87171';
              return (
                <div
                  key={sektor.ad}
                  style={{
                    position: 'absolute',
                    left: `${sektor.x}%`,
                    top: `${sektor.y}%`,
                    width: `${sektor.w}%`,
                    height: `${sektor.h}%`,
                    boxSizing: 'border-box',
                    border: '2px solid #0A2540',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                  }}
                >
                  {/* Sektör başlığı */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '3px 6px',
                      background: '#0f2d4a',
                      borderBottom: '1px solid rgba(255,255,255,0.08)',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#e2e8f0',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                    }}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{sektor.ad} &rsaquo;</span>
                    <span style={{ color: sRenk, marginLeft: '4px' }}>
                      {yuzde(sektor.ortDegisim)}
                    </span>
                  </div>

                  {/* Sektör içi hisseler */}
                  <div style={{ position: 'relative', flex: 1 }}>
                    {hisseKutulari.map((h) => {
                      const { bg, text } = renkGetir(h.degisim);
                      const gercekYukseklik = (sektor.h * h.h) / 100;
                      const gercekGenislik = (sektor.w * h.w) / 100;

                      // Önce yüzde, sonra logo: logo yalnızca üçü birden sığıyorsa gösterilir
                      const yuzdeGoster = gercekYukseklik >= 7 && gercekGenislik >= 6;
                      const logoGoster = gercekGenislik >= 5.5 && gercekYukseklik >= (yuzdeGoster ? 13 : 9);
                      const cokDar = gercekYukseklik < 7 || gercekGenislik < 5;

                      return (
                        <button
                          key={h.kod}
                          type="button"
                          aria-label={`${h.kod}: ${yuzde(h.degisim)}, ${tr2(h.fiyat)} lira`}
                          onClick={() => onHisseSec && onHisseSec(h.sembol)}
                          style={{
                            position: 'absolute',
                            left: `${h.x}%`,
                            top: `${h.y}%`,
                            width: `${h.w}%`,
                            height: `${h.h}%`,
                            boxSizing: 'border-box',
                            background: bg,
                            color: text,
                            border: '1px solid #0A2540',
                            padding: '2px',
                            margin: 0,
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '2px',
                            overflow: 'hidden',
                            transition: 'filter 0.12s ease',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.1)'; ipucuGoster(e, h); }}
                          onMouseLeave={(e) => { e.currentTarget.style.filter = 'brightness(1)'; setIpucu(null); }}
                          onFocus={(e) => ipucuGoster(e, h)}
                          onBlur={() => setIpucu(null)}
                        >
                          {logoGoster && <HisseLogo kod={h.kod} boyut={gercekYukseklik >= 16 ? 22 : 16} />}
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: cokDar ? '0.58rem' : yuzdeGoster && logoGoster ? '0.78rem' : '0.68rem',
                              lineHeight: 1.05,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {h.kod}
                          </span>
                          {yuzdeGoster && (
                            <span style={{ fontSize: '0.64rem', fontWeight: 600, lineHeight: 1, whiteSpace: 'nowrap' }}>
                              {yuzde(h.degisim)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

            {ipucu && (
              <div
                role="tooltip"
                style={{
                  position: 'absolute',
                  left: ipucu.x,
                  top: ipucu.altta ? ipucu.y : ipucu.ust,
                  transform: ipucu.altta ? 'translateX(-50%)' : 'translate(-50%, -100%)',
                  zIndex: 5,
                  pointerEvents: 'none',
                  minWidth: '150px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #17385C',
                  background: '#061A2E',
                  boxShadow: '0 10px 24px rgba(0, 0, 0, 0.45)',
                  color: '#e2e8f0',
                  fontSize: '0.78rem',
                  lineHeight: 1.45,
                  whiteSpace: 'nowrap',
                }}
              >
                <div style={{ fontWeight: 700, color: '#f8fafc' }}>{ipucu.h.kod}</div>
                <div>
                  <span style={{ fontWeight: 600, color: ipucu.h.degisim > 0 ? '#00D06C' : ipucu.h.degisim < 0 ? '#F87171' : '#cbd5e1' }}>
                    {yuzde(ipucu.h.degisim)}
                  </span>
                  <span style={{ color: '#8ea0b8' }}> · {tr2(ipucu.h.fiyat)} ₺</span>
                </div>
              </div>
            )}
          </div>

          {/* Alt uyarı ve -3% ... +3% renk skalası */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '10px',
              fontSize: '0.78rem',
              color: '#94a3b8',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            <span>Veriler kayıtlı son işlem gününden gösterilmektedir</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>−%3</span>
              <div
                style={{
                  width: '160px',
                  height: '8px',
                  borderRadius: '2px',
                  background: 'linear-gradient(to right, #a8241d, #df6b62, #f5d0cc, #e2e8f0, #cde5da, #5ca98a, #0b6e4f)',
                }}
              />
              <span>+%3</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}