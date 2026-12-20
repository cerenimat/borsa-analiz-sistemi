// "Yapay zekâ ne diyor?": son 7 işlem gününde haberlerin BERTurk duygu puanı, hisse hisse.
// ozet: /ana-sayfa cevabındaki haber_duygusu { baslangic, bitis, haber, en_az_haber, hisseler[] }
// Bu bir tahmin değil; haberlerin tonunun ölçümü.

const puanYaz = (p) => `${p >= 0 ? '+' : '−'}${Math.abs(p).toFixed(2).replace('.', ',')}`;

function tarihYaz(gun) {
  return new Date(`${gun}T12:00:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
}

// −1 … +1 arası puanı ortadan sağa (olumlu) ya da sola (olumsuz) uzanan bir çubukla gösterir.
function PuanCubugu({ puan }) {
  const genislik = `${Math.min(Math.abs(puan), 1) * 50}%`;
  const konum = puan >= 0 ? { left: '50%' } : { right: '50%' };
  return (
    <span className="puan-cubugu" aria-hidden="true">
      <span style={{ ...konum, width: genislik, background: puan >= 0 ? '#00D06C' : '#f87171' }} />
    </span>
  );
}

function DuyguKarti({ baslik, aciklama, hisseler, onSec }) {
  return (
    <section className="ozet-karti">
      <h3>{baslik}</h3>
      <p className="ozet-karti-aciklama">{aciklama}</p>
      {hisseler.length === 0 && <p className="ozet-bos">Bu dönemde listeye giren hisse yok.</p>}
      <ul>
        {hisseler.map((h) => (
          <li key={h.sembol}>
            <button type="button" onClick={() => onSec(h.sembol)}>
              <span className="ozet-ad">
                <strong>{h.sembol}</strong>
                <small>{h.ad}</small>
              </span>
              <PuanCubugu puan={h.puan} />
              <span className="ozet-deger">{h.haber} haber</span>
              <span className={h.puan >= 0 ? 'ozet-degisim artis' : 'ozet-degisim azalis'}>{puanYaz(h.puan)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function YapayZekaOzeti({ ozet, onSec }) {
  if (!ozet || ozet.hisseler.length === 0) return null;

  const yeterli = ozet.hisseler.filter((h) => h.haber >= ozet.en_az_haber);
  const olumlu = yeterli.filter((h) => h.puan > 0).sort((a, b) => b.puan - a.puan).slice(0, 5);
  const olumsuz = yeterli.filter((h) => h.puan < 0).sort((a, b) => a.puan - b.puan).slice(0, 5);
  const konusulan = [...ozet.hisseler].sort((a, b) => b.haber - a.haber).slice(0, 5);

  return (
    <section className="yz-ozet" aria-label="Yapay zekâ ne diyor?">
      <div className="ozet-baslik">
        <h2>Yapay zekâ ne diyor?</h2>
        <p>
          Haber ve KAP bildirimlerinin BERTurk duygu puanı · {tarihYaz(ozet.baslangic)} – {tarihYaz(ozet.bitis)} ·{' '}
          {ozet.haber.toLocaleString('tr-TR')} haber
        </p>
      </div>

      <div className="ozet-kartlari">
        <DuyguKarti
          baslik="Haber havası olumlu hisseler"
          aciklama={`Son 7 işlem günü · en az ${ozet.en_az_haber} haberi olanlar`}
          hisseler={olumlu}
          onSec={onSec}
        />
        <DuyguKarti
          baslik="Haber havası olumsuz hisseler"
          aciklama={`Son 7 işlem günü · en az ${ozet.en_az_haber} haberi olanlar`}
          hisseler={olumsuz}
          onSec={onSec}
        />
        <DuyguKarti baslik="Gündemdeki hisseler" aciklama="Son 7 işlem günü · haber sayısına göre" hisseler={konusulan} onSec={onSec} />
      </div>

      <p className="yz-not">
        Puan −1 (çok olumsuz) ile +1 (çok olumlu) arasındadır. Bu bir tahmin değil, haberlerin tonunun ölçümüdür;
        yatırım tavsiyesi değildir.
      </p>
    </section>
  );
}