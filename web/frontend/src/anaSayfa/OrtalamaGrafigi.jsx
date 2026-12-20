// Gökyüzündeki soluk grafik: BIST 50 hisselerinin eşit ağırlıklı ortalaması (son 60 işlem günü).
const GENISLIK = 1440;
const YUKSEKLIK = 180;
const BOSLUK = 14;

export default function OrtalamaGrafigi({ mumlar }) {
  if (!mumlar || mumlar.length < 2) return null;

  // Grafiğin dikey ölçeği: en düşük ve en yüksek değer arası.
  const enDusuk = Math.min(...mumlar.map((m) => m.dusuk));
  const enYuksek = Math.max(...mumlar.map((m) => m.yuksek));
  const aralik = enYuksek - enDusuk || 1;

  const x = (i) => (i * GENISLIK) / (mumlar.length - 1);
  const y = (deger) => BOSLUK + ((enYuksek - deger) * (YUKSEKLIK - 2 * BOSLUK)) / aralik;
  const govdeGenisligi = (GENISLIK / (mumlar.length - 1)) * 0.5;

  // Kapanışları birleştiren çizgi.
  const cizgi = mumlar
    .map((m, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(m.kapanis).toFixed(1)}`)
    .join(' ');

  return (
    <svg className="ortalama-grafigi" viewBox={`0 0 ${GENISLIK} ${YUKSEKLIK}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="ortalama-alan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className="ortalama-mumlar">
        {mumlar.map((m, i) => {
          const renk = m.kapanis >= m.acilis ? '#9fd8c4' : '#e6a6a6';
          const ust = y(Math.max(m.acilis, m.kapanis));
          const boy = Math.max(1.2, y(Math.min(m.acilis, m.kapanis)) - ust);
          return (
            <g key={m.tarih}>
              <line x1={x(i)} y1={y(m.yuksek)} x2={x(i)} y2={y(m.dusuk)} stroke={renk} vectorEffect="non-scaling-stroke" />
              <rect x={x(i) - govdeGenisligi / 2} y={ust} width={govdeGenisligi} height={boy} fill={renk} />
            </g>
          );
        })}
      </g>

      <path d={`${cizgi} L${GENISLIK},${YUKSEKLIK} L0,${YUKSEKLIK} Z`} fill="url(#ortalama-alan)" />
      <path className="ortalama-cizgi" d={cizgi} pathLength="1" />
    </svg>
  );
}