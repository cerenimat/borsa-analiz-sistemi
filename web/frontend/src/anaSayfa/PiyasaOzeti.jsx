import './ozet.css';
import YapayZekaOzeti from './YapayZekaOzeti';

// Giriş ekranının altındaki özet: veri seti sayıları ve en çok yükselen / düşen / işlem gören hisseler.

const fiyatYaz = (sayi) =>
  sayi.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const binYaz = (sayi) => (sayi >= 1000 ? `${Math.round(sayi / 1000)} bin` : String(sayi));

function hacimYaz(tl) {
  if (tl >= 1e9) return `${(tl / 1e9).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} mr ₺`;
  if (tl >= 1e6) return `${(tl / 1e6).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} mn ₺`;
  return `${tl.toLocaleString('tr-TR')} ₺`;
}

function tarihYaz(gun) {
  return new Date(`${gun}T12:00:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
}

// Son 20 günün kapanışlarından küçük çizgi. 20 günde yükseldiyse yeşil, düştüyse kırmızı.
function MiniGrafik({ seri }) {
  if (!seri || seri.length < 2) return null;
  const G = 76;
  const Y = 26;
  const enDusuk = Math.min(...seri);
  const aralik = Math.max(...seri) - enDusuk || 1;
  const noktalar = seri
    .map((d, i) => `${((i * G) / (seri.length - 1)).toFixed(1)},${(3 + (1 - (d - enDusuk) / aralik) * (Y - 6)).toFixed(1)}`)
    .join(' ');
 

  return (
    <svg className="mini-grafik" width={G} height={Y} viewBox={`0 0 ${G} ${Y}`} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={noktalar} fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function OzetKarti({ baslik, aciklama, hisseler, hacimGoster, onSec }) {
  return (
    <section className="ozet-karti">
      <h3>{baslik}</h3>
      <p className="ozet-karti-aciklama">{aciklama}</p>
      {hisseler.length === 0 && <p className="ozet-bos">Bugün bu listeye giren hisse yok.</p>}
      <ul>
        {hisseler.map((h) => (
          <li key={h.sembol}>
            <button type="button" onClick={() => onSec(h.sembol)}>
              <span className="ozet-ad">
                <strong>{h.sembol}</strong>
                <small>{h.ad}</small>
              </span>
              <MiniGrafik seri={h.seri} />
              <span className="ozet-deger">{hacimGoster ? hacimYaz(h.hacim_tl) : fiyatYaz(h.kapanis)}</span>
              <span className={h.degisim_yuzde >= 0 ? 'ozet-degisim artis' : 'ozet-degisim azalis'}>
                {h.degisim_yuzde >= 0 ? '▲' : '▼'} %{fiyatYaz(Math.abs(h.degisim_yuzde))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function PiyasaOzeti({ veri, onSec }) {
  if (!veri) return null;

  const hisseler = veri.hisseler;
  const yukselenler = hisseler.filter((h) => h.degisim_yuzde > 0).sort((a, b) => b.degisim_yuzde - a.degisim_yuzde).slice(0, 5);
  const dusenler = hisseler.filter((h) => h.degisim_yuzde < 0).sort((a, b) => a.degisim_yuzde - b.degisim_yuzde).slice(0, 5);
  const aktifler = [...hisseler].sort((a, b) => b.hacim_tl - a.hacim_tl).slice(0, 5);
  const ist = veri.istatistik;

  // Bir hisse seçilince sayfa başa döner; analiz ekranı üstten açılır.
  function sec(sembol) {
    window.scrollTo({ top: 0 });
    onSec(sembol);
  }

  return (
    <div className="ozet-alani">
      {ist && (
        <section className="ozet-sayilar" aria-label="Veri seti">
          <div><strong>{ist.hisse}</strong><span>BIST 50 hissesi</span></div>
          <div><strong>{binYaz(ist.icerik)}</strong><span>KAP bildirimi, haber ve yorum</span></div>
          <div><strong>{binYaz(ist.duygu)}</strong><span>BERTurk duygu puanı</span></div>
          <div><strong>{ist.ilk_tarih.slice(0, 4)}</strong><span>yılından bugüne günlük fiyatlar</span></div>
        </section>
      )}

      <div className="ozet-baslik">
        <h2>Piyasa özeti</h2>
        <p>
          {tarihYaz(veri.son_islem_gunu)} kapanışı · {veri.yukselen} hisse yükseldi, {veri.dusen} hisse düştü
        </p>
      </div>

      <div className="ozet-kartlari">
        <OzetKarti baslik="En çok yükselenler" aciklama="Çizgi: son 20 gün · Günlük değişime göre" hisseler={yukselenler} onSec={sec} />
        <OzetKarti baslik="En çok düşenler" aciklama="Çizgi: son 20 gün · Günlük değişime göre" hisseler={dusenler} onSec={sec} />
        <OzetKarti baslik="En aktifler" aciklama="Çizgi: son 20 gün · İşlem hacmine göre (TL)" hisseler={aktifler} hacimGoster onSec={sec} />
      </div>
      
      <YapayZekaOzeti ozet={veri.haber_duygusu} onSec={sec} />
    </div>
  );
}