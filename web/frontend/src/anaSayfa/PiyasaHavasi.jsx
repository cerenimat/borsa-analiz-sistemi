// Piyasa havası paneli: barometre, yükselen/düşen çubuğu, haber duygusu ve son 10 günün grafiği.
// veri: /ana-sayfa cevabı { son_islem_gunu, yukselen, dusen, gecmis, duygu, hava }

// Paneldeki adlar. "Kapalı" seans rozetindeki "piyasa kapalı" ile karışmasın diye
// hava benzetmesi yerine olumlu / karışık / olumsuz kullanılıyor (backend'deki değerler aynı kalır).
const HAVA_ADI = { acik: 'Olumlu', parcali: 'Karışık', kapali: 'Olumsuz' };

// Haber duygusunun son 20 güne göre farkını sözle anlatır. 0,10 backend'deki DUYGU_ESIK ile aynı.
function duyguYorumu(fark) {
  if (fark >= 0.1) return { yazi: 'normalden belirgin olumlu', sinif: 'artis' };
  if (fark >= 0.05) return { yazi: 'normalin biraz üstünde', sinif: 'artis' };
  if (fark <= -0.1) return { yazi: 'normalden belirgin olumsuz', sinif: 'dusus' };
  if (fark <= -0.05) return { yazi: 'normalin biraz altında', sinif: 'dusus' };
  return { yazi: 'normal düzeyde', sinif: '' };
}

// "2026-12-09" → "9 Aralık"
function tarihYaz(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
}

// Barometre yayının bir parçası: açı 0 = sol uç, 180 = sağ uç.
function yay(baslangic, bitis, r = 48, mx = 64, my = 62) {
  const nokta = (aci) => {
    const rad = (aci * Math.PI) / 180;
    return [mx - r * Math.cos(rad), my - r * Math.sin(rad)];
  };
  const [x1, y1] = nokta(baslangic);
  const [x2, y2] = nokta(bitis);
  return `M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

function Barometre({ oran, hava }) {
  const aci = oran * 180; // ibre: hepsi düştüyse 0°, hepsi yükseldiyse 180°
  return (
    <figure className="barometre">
      <svg role="img" aria-label={`Piyasa barometresi: ${HAVA_ADI[hava]}`} width="128" height="76" viewBox="0 0 128 76">
        <path d={yay(0, 180)} fill="none" stroke="#0b1626" strokeWidth="14" strokeLinecap="round" />
        {/* Kırmızı: oran ≤ %40, gri: arası, yeşil: oran ≥ %60 (backend'deki eşiklerle aynı) */}
        <path d={yay(2, 70)} fill="none" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
        <path d={yay(74, 106)} fill="none" stroke="#94a3b8" strokeWidth="9" />
        <path d={yay(110, 178)} fill="none" stroke="#059669" strokeWidth="9" strokeLinecap="round" />
        <g className="ibre" style={{ transform: `rotate(${aci}deg)` }}>
          <path d="M64,59 L20,62 L64,65 Z" fill="#f8fafc" />
        </g>
        <circle cx="64" cy="62" r="7" fill="#cbd5e1" />
        <circle cx="64" cy="62" r="2.4" fill="#0f172a" />
      </svg>
      <figcaption>
        <span>Olumsuz</span>
        <span>Olumlu</span>
      </figcaption>
    </figure>
  );
}

export default function PiyasaHavasi({ veri }) {
  if (!veri) return <div className="hava-yer-tutucu" aria-hidden="true" />;

  const { yukselen, dusen, gecmis, duygu, hava, son_islem_gunu: gun } = veri;
  const toplam = yukselen + dusen || 1;
  const oran = yukselen / toplam;

  // Haber duygusu: sözle yorum + sayı (son 20 günün ortalamasına göre fark)
  let duyguYazisi = <>bu gün için henüz yok, yalnızca fiyata bakıldı</>;
  if (duygu && duygu.fark !== null) {
    const { yazi, sinif } = duyguYorumu(duygu.fark);
    const sayi = `${duygu.fark >= 0 ? '+' : '−'}${Math.abs(duygu.fark).toFixed(2).replace('.', ',')}`;
    duyguYazisi = (
      <>
        <span className={sinif}>{yazi}</span> <small>(son 20 güne göre {sayi})</small>
      </>
    );
  }

  return (
    <section className="piyasa-havasi" aria-label="Piyasa havası">
      <div className="hava-sol">
        <Barometre oran={oran} hava={hava} />
        <div className="hava-bilgi">
          <div className="hava-ust">
            <strong>Piyasa havası</strong>
            <span>{tarihYaz(gun)} kapanışı</span>
          </div>
          <p className="hava-adi">{HAVA_ADI[hava]}</p>
          <div className="oran-cubugu" role="img" aria-label={`${yukselen} hisse yükseldi, ${dusen} hisse düştü`}>
            <span className="yukselen" style={{ width: `${oran * 100}%` }} />
            <span className="dusen" style={{ width: `${(1 - oran) * 100}%` }} />
          </div>
          <div className="oran-yazi">
            <span className="artis">▲ {yukselen} yükselen</span>
            <span className="dusus">{dusen} düşen ▼</span>
          </div>
          <p className="duygu-yazi">Haber duygusu: {duyguYazisi}</p>
        </div>
      </div>

      <div className="hava-sag">
        <span>Son 10 işlem günü · yükselen oranı</span>
        <div className="gecmis-grafik" role="img" aria-label="Son 10 işlem gününde yükselen hisse oranları">
          {gecmis.map((g) => {
            const o = g.yukselen / (g.yukselen + g.dusen || 1);
            const renk = o >= 0.6 ? '#059669' : o <= 0.4 ? '#dc2626' : '#94a3b8';
            return (
              <span
                key={g.tarih}
                title={`${tarihYaz(g.tarih)}: ${g.yukselen} yükselen, ${g.dusen} düşen`}
                style={{ height: `${Math.max(6, Math.round(o * 56))}px`, background: renk }}
              />
            );
          })}
        </div>
        {gecmis.length > 1 && (
          <div className="gecmis-tarih">
            <span>{tarihYaz(gecmis[0].tarih)}</span>
            <span>{tarihYaz(gecmis[gecmis.length - 1].tarih)}</span>
          </div>
        )}
      </div>

      <details className="hava-aciklama">
        <summary>Nasıl hesaplanır?</summary>
        <div className="hava-aciklama-icerik">
        <p>Piyasa havası son kapanış gününde iki sinyale bakar:</p>
        <ul>
          <li>
            <strong>Fiyat:</strong> BIST 50 hisselerinin en az %60&apos;ı yükseldiyse olumlu, en fazla %40&apos;ı
            yükseldiyse olumsuz, arada kalırsa nötr.
          </li>
          <li>
            <strong>Haber duygusu:</strong> Günün BERTurk ortalaması, son 20 işlem gününün ortalamasından en az 0,10
            yüksekse olumlu, en az 0,10 düşükse olumsuz, arada kalırsa nötr.
          </li>
        </ul>
        <p>
          En az bir sinyal olumlu ve hiçbiri olumsuz değilse <strong>Olumlu</strong>; en az biri olumsuz ve hiçbiri
          olumlu değilse <strong>Olumsuz</strong>; sinyaller çelişiyorsa ya da ikisi de nötrse <strong>Karışık</strong>.
          O gün için haber yoksa yalnızca fiyata bakılır.
        </p>
         </div>
      </details>
    </section>
  );
}