import './gokyuzu.css';
import { useMemo } from 'react';
import IstanbulSiluet from './IstanbulSiluet';
import { TEMALAR, KAPALI_GOK, BULUT, BULUT_ISIK, ISIK_ACISI } from './temalar';

// --- Bulutlar ---------------------------------------------------------------
// Bulutlar elle çizilmiyor: bir gürültü deseni üretilip üzerine güneş yönünden ışık vuruluyor.
function Bulutlar({ hava, durum, kaydirma }) {
  const b = BULUT[hava];
  return (
    <div className="bulut-katmani paralaks" style={{ transform: `translateX(${kaydirma}px)` }}>
      <div className="bulut-kay">
        <svg className="bulut-svg" viewBox="0 0 1440 1080" preserveAspectRatio="none">
          <defs>
            <filter id="bulut-dokusu" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              {/* 1) Doğadaki bulut desenlerine benzeyen rastgele bir gürültü üret */}
              <feTurbulence type="fractalNoise" baseFrequency={b.frek} numOctaves="5" seed="11" result="gurultu" />
              {/* 2) Gürültünün parlak yerleri bulut, koyu yerleri boşluk olsun */}
              <feColorMatrix
                in="gurultu"
                type="matrix"
                values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${b.k} 0 0 0 ${b.b}`}
                result="maske"
              />
              {/* 3) Gürültüyü inişli çıkışlı bir yüzey gibi düşünüp güneş yönünden ışık vur */}
              <feDiffuseLighting in="gurultu" surfaceScale={b.hacim} lightingColor={BULUT_ISIK[hava][durum]} result="isik">
                <feDistantLight azimuth={ISIK_ACISI[durum]} elevation="38" />
              </feDiffuseLighting>
              {/* 4) Gölgeleri biraz aç, tamamen siyah olmasınlar */}
              <feComponentTransfer in="isik" result="isik2">
                <feFuncR type="linear" slope={b.egim} intercept={b.ortam} />
                <feFuncG type="linear" slope={b.egim} intercept={b.ortam} />
                <feFuncB type="linear" slope={b.egim} intercept={b.ortam} />
              </feComponentTransfer>
              {/* 5) Işıklı yüzeyi sadece bulut olan yerlerde göster */}
              <feComposite in="isik2" in2="maske" operator="in" result="bulut" />
              <feGaussianBlur in="bulut" stdDeviation="1.2" />
            </filter>
            {/* Bulutlar ufka doğru incelsin */}
            <linearGradient id="bulut-dikey" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.45" stopColor="#fff" />
              <stop offset="0.78" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="bulut-maskesi">
              <rect width="1440" height="1080" fill="url(#bulut-dikey)" />
            </mask>
          </defs>
          <rect width="1440" height="1080" filter="url(#bulut-dokusu)" mask="url(#bulut-maskesi)" />
        </svg>
      </div>
    </div>
  );
}

// --- Yağmur -----------------------------------------------------------------
// Her açılışta aynı damlaları üreten basit rastgele sayı üreteci.
function rastgele(tohum) {
  let s = tohum;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

// Uzak damlalar kısa, ince, soluk ve yavaş; yakındakiler uzun, kalın ve hızlı.
const DAMLA_KATMANLARI = [
  { ad: 'uzak', karo: 140, adet: 110, boy: [6, 14], kalinlik: 0.6, opaklik: [0.12, 0.28] },
  { ad: 'orta', karo: 220, adet: 70, boy: [14, 26], kalinlik: 0.9, opaklik: [0.18, 0.36] },
  { ad: 'yakin', karo: 320, adet: 22, boy: [30, 54], kalinlik: 1.3, opaklik: [0.25, 0.5] },
];

function damlalariUret(katman, tohum) {
  const r = rastgele(tohum);
  const arasi = ([en, enCok]) => en + r() * (enCok - en);
  const damlalar = [];
  for (let i = 0; i < katman.adet; i++) {
    const d = { x: r() * katman.karo, y: r() * katman.karo, boy: arasi(katman.boy), opak: arasi(katman.opaklik) };
    damlalar.push(d);
    // Karonun altından taşan damla, üstten de çizilsin ki desen kesintisiz tekrar etsin.
    if (d.y + d.boy > katman.karo) damlalar.push({ ...d, y: d.y - katman.karo });
  }
  return damlalar;
}

function Yagmur() {
  const katmanlar = useMemo(
    () => DAMLA_KATMANLARI.map((k, i) => ({ ...k, damlalar: damlalariUret(k, 7 + i * 31) })),
    [],
  );
  const halkalar = useMemo(() => {
    const r = rastgele(5);
    return Array.from({ length: 16 }, () => ({ sol: 2 + r() * 94, alt: 52 + r() * 66, en: 14 + r() * 20, gecikme: r() * 1.4 }));
  }, []);

  return (
    <div className="yagmur">
      <div className="yagmur-perdesi" />
      <div className="yagmur-egim">
        {katmanlar.map((k) => (
          <div key={k.ad} className={`damla-${k.ad}`} style={{ top: -k.karo, height: `calc(100% + ${k.karo}px)` }}>
            <svg width="100%" height="100%">
              <defs>
                <linearGradient id={`damla-iz-${k.ad}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#e2e8f0" stopOpacity="0" />
                  <stop offset="1" stopColor="#e2e8f0" stopOpacity="0.9" />
                </linearGradient>
                <pattern id={`damla-karo-${k.ad}`} width={k.karo} height={k.karo} patternUnits="userSpaceOnUse">
                  {k.damlalar.map((d, i) => (
                    <rect key={i} x={d.x} y={d.y} width={k.kalinlik} height={d.boy} opacity={d.opak} fill={`url(#damla-iz-${k.ad})`} />
                  ))}
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#damla-karo-${k.ad})`} />
            </svg>
          </div>
        ))}
      </div>
      {halkalar.map((h, i) => (
        <span
          key={i}
          className="halka"
          style={{ left: `${h.sol}%`, bottom: h.alt, width: h.en, height: Math.max(4, h.en / 4), marginLeft: -h.en / 2, animationDelay: `-${h.gecikme}s` }}
        />
      ))}
      <div className="yagmur-sisi" />
    </div>
  );
}

// --- Martılar ---------------------------------------------------------------
function Martilar({ renk }) {
  const martilar = [
    { ust: 300, gecikme: -4, olcek: 1 },
    { ust: 336, gecikme: -19, olcek: 0.8 },
    { ust: 270, gecikme: -31, olcek: 1.15 },
    { ust: 352, gecikme: -40, olcek: 0.7 },
  ];
  return (
    <div className="martilar">
      {martilar.map((m, i) => (
        <div key={i} className="marti" style={{ top: m.ust, animationDelay: `${m.gecikme}s` }}>
          <svg width={26 * m.olcek} height={10 * m.olcek} viewBox="0 0 26 10" fill="none" stroke={renk} strokeWidth="1.6" strokeLinecap="round">
            <path d="M1,8 Q7,1 13,7 Q19,1 25,8" />
          </svg>
        </div>
      ))}
    </div>
  );
}

// --- Gökyüzü ----------------------------------------------------------------
// durum: 'safak' | 'gunduz' | 'aksam' | 'gece'   (seans.js → seansDurumu)
// hava:  'acik' | 'parcali' | 'kapali'          (backend → /ana-sayfa)
// kaydirma: fareye göre katman kaymaları, örn. { px1: -2, px2: -5, px3: -9, px4: -14 }
export default function Gokyuzu({ durum, hava, kaydirma }) {
  const tema = TEMALAR[durum];
  const gece = durum === 'gece';
  const kapali = hava === 'kapali';

  // Kapalı havada gök kurşuni olur, güneş/ay bulutların arkasında kaybolur.
  const gokRengi = kapali ? KAPALI_GOK[durum] : tema.skyBg;
  const govdeOpaklik = kapali ? 0.12 : hava === 'parcali' ? 0.9 : 1;

  return (
    <div className="gokyuzu" style={{ background: gokRengi }} aria-hidden="true">
      {gece && !kapali && <div className="yildizlar" />}

      <div className="govde paralaks" style={{ opacity: govdeOpaklik, transform: `translateX(${kaydirma.px1}px)` }}>
        <div
          className="gunes-hale"
          style={{
            left: tema.bodyX,
            bottom: tema.haloBottom,
            width: tema.haloW,
            height: tema.haloH,
            marginLeft: tema.haloMl,
            background: tema.haloBg,
          }}
        />
        {gece ? (
          <div className="ay" style={{ left: tema.bodyX, bottom: tema.coreBottom }} />
        ) : (
          <>
            <div
              className="isinlar"
              style={{
                left: tema.bodyX,
                bottom: tema.rayBottom,
                background: `repeating-conic-gradient(from 0deg, ${tema.rayRenk} 0deg 5deg, transparent 5deg 16deg)`,
              }}
            />
            <div
              className="gunes"
              style={{
                left: tema.bodyX,
                bottom: tema.coreBottom,
                width: tema.coreSize,
                height: tema.coreSize,
                marginLeft: tema.coreMl,
                background: tema.coreBg,
              }}
            />
          </>
        )}
      </div>

      {kapali && <div className="karartma" />}
      {hava !== 'acik' && <Bulutlar hava={hava} durum={durum} kaydirma={kaydirma.px4} />}
      {!gece && !kapali && <Martilar renk={tema.marti} />}

      {/* Kapalı havada şehir de solar. */}
      <IstanbulSiluet renk={tema} kaydirma={kaydirma} filtre={kapali ? 'saturate(.3) brightness(.82)' : 'none'} />

      {kapali && <Yagmur />}
    </div>
  );
}
