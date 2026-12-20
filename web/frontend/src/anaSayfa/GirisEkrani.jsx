import './giris.css';
import { useEffect, useState } from 'react';
import Gokyuzu from './Gokyuzu';
import HisseArama from './HisseArama';
import HisseBandi from './HisseBandi';
import PiyasaHavasi from './PiyasaHavasi';
import { istanbulSaati, seansDurumu } from './seans';
import PiyasaOzeti from './PiyasaOzeti';
import './koyu-tema.css';

// Ana sayfanın giriş ekranı: gökyüzü sahnesi, başlık, arama, piyasa havası ve hisse bandı.
// onSec: aramada bir hisse seçilince çağrılır (App.jsx'teki setSeciliHisse).
export default function GirisEkrani({ onSec }) {
  const [saat, setSaat] = useState(istanbulSaati());
  const [veri, setVeri] = useState(null);
  const [hata, setHata] = useState('');
  const [kaydirma, setKaydirma] = useState({ px1: 0, px2: 0, px3: 0, px4: 0 });

  // Gökyüzü ve geri sayım dakikada bir güncellenir.
  useEffect(() => {
    const zamanlayici = setInterval(() => setSaat(istanbulSaati()), 60000);
    return () => clearInterval(zamanlayici);
  }, []);

  // Ana sayfa verisi bir kez çekilir.
  useEffect(() => {
    const kontrol = new AbortController();
    fetch('/api/ana-sayfa', { signal: kontrol.signal })
      .then((cevap) => {
        if (!cevap.ok) throw new Error('Ana sayfa verisi alınamadı.');
        return cevap.json();
      })
      .then(setVeri)
      .catch((e) => {
        if (e.name !== 'AbortError') setHata(e.message);
      });
    return () => kontrol.abort();
  }, []);

  // Fare konumuna göre katmanları hafifçe kaydır (derinlik hissi).
  function fareHareketi(e) {
    const kutu = e.currentTarget.getBoundingClientRect();
    const oran = ((e.clientX - kutu.left) / kutu.width - 0.5) * 2; // -1 … +1
    setKaydirma({ px1: -oran * 2, px2: -oran * 5, px3: -oran * 9, px4: -oran * 14 });
  }

  const seans = seansDurumu(saat.gun, saat.dakika);
  const hava = veri ? veri.hava : 'acik';
  
  return (
    <>
      <section className={`giris-ekrani durum-${seans.ad}`} onMouseMove={fareHareketi}>
        <Gokyuzu durum={seans.ad} hava={hava} kaydirma={kaydirma} ortalama={veri ? veri.ortalama : []} />

        <div className="giris-icerik">
          <p className="seans-rozeti">
            <span className={`seans-nokta ${seans.ad}`} aria-hidden="true" />
            {seans.yazi}
          </p>
          <h2 className="giris-baslik">
            BIST 50&apos;yi <span>yapay zekâ</span> ile okuyun
          </h2>
          <p className="giris-alt">
            Fiyatlar, KAP bildirimleri, haberler ve yorumlar; duygu analizi ve yön tahminiyle tek ekranda.
          </p>

          <HisseArama hisseler={veri ? veri.hisseler : []} onSec={onSec} />
          {hata && <p className="giris-hata" role="alert">{hata}</p>}
          <PiyasaHavasi veri={veri} />
        </div>

        <HisseBandi hisseler={veri ? veri.hisseler : []} />
      </section>

      <PiyasaOzeti veri={veri} onSec={onSec} />
    </>
  );
}