import { useEffect, useState } from 'react'
import Plot from 'react-plotly.js'
import { koyuDuzen, koyuEksen } from './plotlyTema';
import './App.css';
import Hakkinda from './pages/Hakkinda';
import HacimGrafigi from './components/HacimGrafigi';
import FinansalOzet from './components/FinansalOzet';
import FiyatGrafigi from './components/FiyatGrafigi';
import HisseSecimi from './components/HisseSecimi';
import TarihFiltresi from './components/TarihFiltresi';
import PiyasaDuyguOzeti from './components/PiyasaDuyguOzeti';
import GirisEkrani from './anaSayfa/GirisEkrani';
import IsiHaritasi from './components/IsiHaritasi';
import IsiHaritasiDrawer from './components/IsiHaritasiDrawer';
import HisseLogo from './components/HisseLogo';

const ikonYollari = { 'logo': 'M3 20V13h4v7M10 20V9h4v11M17 20V5h4v15M3 9l6-5 5 2 7-5', 'home': 'M3 10l9-7 9 7v10h-6v-6H9v6H3z', 'info': 'M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0', 'chart': 'M4 20V12h4v8M10 20V7h4v13M16 20V3h4v17', 'chat': 'M4 4h16v12H9l-5 4zM8 9h8M8 12h5', 'spark': 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z', 'layers': 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5', 'calendar': 'M4 5h16v16H4zM8 3v4M16 3v4M4 10h16' };
function ArayuzIkonu({ ad }) { return <svg className="arayuz-ikonu" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ikonYollari[ad]} /></svg>; }


// Duygu skorları: null veri yok, sıfır ise ölçülmüş nötr skordur.
function DuyguGrafikleri({ tarihler, haber, yorum, fiyat = null, sembol }) {
  const fiyatVar = fiyat !== null;
  const eksen = {
    ...koyuEksen, range: [-1, 1], tickvals: [-1, -0.5, 0, 0.5, 1],
    gridcolor: '#173A59', zeroline: true, zerolinecolor: '#28516F', fixedrange: true
  };
  const sutun = (degerler, ad, yaxis) => ({
    x: tarihler, y: degerler, type: 'bar', name: ad, yaxis,
    marker: { color: degerler.map(v => v == null ? 'transparent' : v > 0 ? '#00D06C' : v < 0 ? '#f87171' : '#8ea0b8') },
    hovertemplate: '%{y:.3f}<extra>' + ad + '</extra>'
  });
  const notr = (degerler, ad, yaxis) => ({
    x: tarihler, y: degerler.map(v => v === 0 ? 0 : null),
    type: 'scatter', mode: 'markers', yaxis, name: ad + ' (nötr)', marker: { color: '#8ea0b8', size: 6 },
    hovertemplate: '0 (Nötr)<extra>' + ad + '</extra>'
  });
  const haberEkseni = fiyatVar ? 'y2' : 'y';
  const yorumEkseni = fiyatVar ? 'y3' : 'y2';
  return <>
    <p style={{ fontSize: 13, color: '#8ea0b8' }}>Yeşil: olumlu · Kırmızı: olumsuz · Gri nokta: nötr · Boş: içerik yok</p>
    <Plot data={[
      ...(fiyatVar ? [{ x: tarihler, y: fiyat, type: 'scatter', mode: 'lines+markers', name: 'Kapanış fiyatı', yaxis: 'y', line: { color: '#3D8BFF', width: 2.5 }, marker: { size: 3 }, hovertemplate: '%{y:.2f} TL<extra>Kapanış fiyatı</extra>' }] : []),
      sutun(haber, 'Haber duyarlılığı', haberEkseni), notr(haber, 'Haber duyarlılığı', haberEkseni),
      sutun(yorum, 'Yatırımcı duyarlılığı', yorumEkseni), notr(yorum, 'Yatırımcı duyarlılığı', yorumEkseni)
    ]} layout={{
      ...koyuDuzen, autosize: true,
      title: { text: sembol + (fiyatVar ? ' · Fiyat ve duygu' : ' · Günlük duygu skorları'), font: { size: 15 } },
      margin: { l: 75, r: 30, t: 55, b: 45 }, showlegend: false, barmode: 'overlay', bargap: 0.25,
      hovermode: 'x unified', xaxis: { ...koyuEksen, type: 'date', tickformat: '%d.%m.%y', hoverformat: '%d.%m.%Y', anchor: yorumEkseni, showgrid: true, gridcolor: '#173A59' },
      ...(fiyatVar ? {
        yaxis: { ...koyuEksen, domain: [0.65, 1], title: { text: 'Fiyat (TL)' }, gridcolor: '#173A59', tickformat: '.2f' },
        yaxis2: { ...eksen, domain: [0.33, 0.57], title: { text: 'Haber' } },
        yaxis3: { ...eksen, domain: [0, 0.24], title: { text: 'Yorum' } }
      }
        : { yaxis: { ...eksen, domain: [0.55, 1], title: { text: 'Haber' } }, yaxis2: { ...eksen, domain: [0, 0.45], title: { text: 'Yorum' } } })
    }} useResizeHandler style={{ width: '100%', height: fiyatVar ? '520px' : '380px' }} config={{ responsive: true, displaylogo: false }} />
  </>;
}

function App() {
  const [hisseler, setHisseler] = useState([])
  const [seciliHisse, setSeciliHisse] = useState('')
  const [menuAcik, setMenuAcik] = useState(false);
  function menudenHisseSec(sembol) {
    setSeciliHisse(sembol);
    setMenuAcik(false);
  }
  const [hata, setHata] = useState('')
  const [hisseListeHata, setHisseListeHata] = useState('')
  const [fiyatlar, setFiyatlar] = useState([])
  const [fiyatYukleniyor, setFiyatYukleniyor] = useState(false)
  const [baslangicTarihi, setBaslangicTarihi] = useState('')
  const [bitisTarihi, setBitisTarihi] = useState('')
  const [veriDurumu, setVeriDurumu] = useState(null)
  const [bosDonem, setBosDonem] = useState(false)
  const [grafikAraligi, setGrafikAraligi] = useState(null)
  useEffect(() => {
    if (!seciliHisse) return
    const controller = new AbortController()
    fetch(`/api/veri-durumu/${seciliHisse}`, { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error('Veri durumu alınamadı'); return r.json() })
      .then(v => { if (!controller.signal.aborted) setVeriDurumu(v) })
      .catch(() => { if (!controller.signal.aborted) setVeriDurumu(null) })
    return () => controller.abort()
  }, [seciliHisse])
  const hisseDurumu = veriDurumu?.sembol === seciliHisse ? veriDurumu : null
  useEffect(() => { setGrafikAraligi(null) }, [seciliHisse, baslangicTarihi, bitisTarihi])
  useEffect(() => { window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }, [seciliHisse])
  function grafikDegisti(e) {
    if (e['xaxis.autorange'] === true) setGrafikAraligi(null)
    else if (Array.isArray(e['xaxis.range'])) setGrafikAraligi(e['xaxis.range'])
    else if (e['xaxis.range[0]'] != null && e['xaxis.range[1]'] != null)
      setGrafikAraligi([e['xaxis.range[0]'], e['xaxis.range[1]']])
  }
  const [tahmin, setTahmin] = useState(null)
  const [tahminYukleniyor, setTahminYukleniyor] = useState(false)
  const [tahminHata, setTahminHata] = useState('')
  const [duyguAnalizleri, setDuyguAnalizleri] = useState([]);
  const [duyguYukleniyor, setDuyguYukleniyor] = useState(false);
  const [duyguHata, setDuyguHata] = useState('');
  const [icerikler, setIcerikler] = useState([]);
  const [icerikYukleniyor, setIcerikYukleniyor] = useState(false);
  const [icerikHata, setIcerikHata] = useState('');
  const [duyguDagilimi, setDuyguDagilimi] = useState(null);
  const [dagilimYukleniyor, setDagilimYukleniyor] = useState(false);
  const [dagilimHata, setDagilimHata] = useState('');
  const [aktifSekme, setAktifSekme] = useState('genel');
  const [ma20Goster, setMa20Goster] = useState(false);
  const [ma50Goster, setMa50Goster] = useState(false);
  const [rsi14Goster, setRsi14Goster] = useState(false);
  const [aktifSayfa, setAktifSayfa] = useState('ana');
  const [modelPerformansi, setModelPerformansi] = useState(null);
  const [performansYukleniyor, setPerformansYukleniyor] = useState(false);
  const [performansHata, setPerformansHata] = useState('');
  const [testTahminleri, setTestTahminleri] = useState(null);
  const [testTahminYukleniyor, setTestTahminYukleniyor] = useState(false);
  const [testTahminHata, setTestTahminHata] = useState('');
  const [teknikDetayAcik, setTeknikDetayAcik] = useState(false);
  const [seciliMatrisModeli, setSeciliMatrisModeli] = useState('Lojistik Regresyon');
  const [seciliGrafikModeli, setSeciliGrafikModeli] = useState('Lojistik Regresyon');
  const [piyasaOzeti, setPiyasaOzeti] = useState(null);
  const [piyasaOzetiYukleniyor, setPiyasaOzetiYukleniyor] = useState(false);
  const [piyasaOzetiHata, setPiyasaOzetiHata] = useState('');



  useEffect(() => {
    fetch('/api/hisseler')
      .then((cevap) => {
        if (!cevap.ok) {
          throw new Error('Hisse listesi alınamadı.')
        }
        return cevap.json()
      })
      .then((veri) => {
        setHisseler(veri.hisseler)
      })
      .catch((error) => {
        setHisseListeHata(error.message)
      })
  }, [])

  useEffect(() => {
    const controller = new AbortController();

    const piyasaOzetiniGetir = async () => {
      setPiyasaOzetiYukleniyor(true);
      setPiyasaOzetiHata('');

      try {
        const response = await fetch('/api/piyasa-duygu-ozeti', {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error('Piyasa duygu özeti alınamadı.');
        }

        const data = await response.json();
        setPiyasaOzeti(data);

      } catch (error) {
        if (error.name !== 'AbortError') {
          setPiyasaOzetiHata(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setPiyasaOzetiYukleniyor(false);
        }
      }
    };

    piyasaOzetiniGetir();

    return () => controller.abort();
  }, []);


  useEffect(() => {

    if (!seciliHisse) {
      setFiyatlar([])
      setHata('')
      setFiyatYukleniyor(false)
      return
    }

    setBosDonem(false)
    setFiyatYukleniyor(true)
    setFiyatlar([])
    setHata('')

    const controller = new AbortController()


    const parametreler = new URLSearchParams()

    if (baslangicTarihi) {
      parametreler.append('start', baslangicTarihi)
    }

    if (bitisTarihi) {
      parametreler.append('end', bitisTarihi)
    }

    fetch(`/api/fiyat/${seciliHisse}?${parametreler.toString()}`, {
      signal: controller.signal,
    })

      .then(async (cevap) => {
        if (!cevap.ok) {
          if (!controller.signal.aborted) setBosDonem(cevap.status === 404)
          const hataVerisi = await cevap.json().catch(() => ({}))

          throw new Error(
            typeof hataVerisi.detail === 'string'
              ? hataVerisi.detail
              : 'Fiyat verileri alınamadı.'
          )
        }





        return cevap.json()
      })

      .then((veri) => {
        setFiyatlar(veri.fiyatlar)
        setHata('')
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setFiyatlar([])
          setHata(error.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setFiyatYukleniyor(false)
        }
      })

    return () => controller.abort()
  }, [seciliHisse, baslangicTarihi, bitisTarihi])


  useEffect(() => {
    if (!seciliHisse) {
      setTahmin(null)
      setTahminHata('')
      setTahminYukleniyor(false)
      return
    }

    setTahmin(null)
    setTahminHata('')
    setTahminYukleniyor(true)

    const controller = new AbortController()

    fetch(`/api/tahmin/${seciliHisse}`, {
      signal: controller.signal,
    })
      .then(async (cevap) => {
        if (!cevap.ok) {
          const hataVerisi = await cevap.json().catch(() => ({}))

          throw new Error(
            typeof hataVerisi.detail === 'string'
              ? hataVerisi.detail
              : 'Tahmin verileri alınamadı.'
          )
        }

        return cevap.json()
      })
      .then((veri) => {
        if (!controller.signal.aborted) {
          setTahmin(veri)
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setTahminHata(error.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setTahminYukleniyor(false)
        }
      })

    return () => controller.abort()
  }, [seciliHisse])

  useEffect(() => {
    setDuyguAnalizleri([]);
    setDuyguHata('');

    if (!seciliHisse) {
      setDuyguYukleniyor(false);
      return;
    }

    const controller = new AbortController();

    const duyguVerileriniGetir = async () => {
      setDuyguYukleniyor(true);

      try {
        const parametreler = new URLSearchParams();

        if (baslangicTarihi) {
          parametreler.append('baslangic', baslangicTarihi);
        }

        if (bitisTarihi) {
          parametreler.append('bitis', bitisTarihi);
        }

        const response = await fetch(
          `/api/duygu/${seciliHisse}?${parametreler.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Duygu analizi verileri alınamadı.');
        }

        const data = await response.json();

        setDuyguAnalizleri(data.duygu_analizleri);
      } catch (error) {
        if (error.name !== 'AbortError') {
          setDuyguHata(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setDuyguYukleniyor(false);
        }
      }
    };

    duyguVerileriniGetir();

    return () => controller.abort();
  }, [seciliHisse, baslangicTarihi, bitisTarihi]);

  useEffect(() => {
    setIcerikler([]);
    setIcerikHata('');

    if (!seciliHisse) {
      setIcerikYukleniyor(false);
      return;
    }

    const controller = new AbortController();

    const icerikleriGetir = async () => {
      setIcerikYukleniyor(true);

      try {
        const parametreler = new URLSearchParams();

        if (baslangicTarihi) {
          parametreler.append('baslangic', baslangicTarihi);
        }

        if (bitisTarihi) {
          parametreler.append('bitis', bitisTarihi);
        }

        const response = await fetch(
          `/api/icerikler/${seciliHisse}?${parametreler.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Haber ve yorumlar alınamadı.');
        }

        const data = await response.json();

        setIcerikler(data.icerikler);

      } catch (error) {
        if (error.name !== 'AbortError') {
          setIcerikHata(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIcerikYukleniyor(false);
        }
      }
    };

    icerikleriGetir();

    return () => controller.abort();

  }, [seciliHisse, baslangicTarihi, bitisTarihi]);

  useEffect(() => {
    setDuyguDagilimi(null);
    setDagilimHata('');

    if (!seciliHisse) {
      setDagilimYukleniyor(false);
      return;
    }

    const controller = new AbortController();

    const dagilimiGetir = async () => {
      setDagilimYukleniyor(true);

      try {
        const parametreler = new URLSearchParams();

        if (baslangicTarihi) {
          parametreler.append('baslangic', baslangicTarihi);
        }

        if (bitisTarihi) {
          parametreler.append('bitis', bitisTarihi);
        }

        const response = await fetch(
          `/api/duygu-dagilimi/${seciliHisse}?${parametreler.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Duygu dağılımı verileri alınamadı.');
        }

        const data = await response.json();

        setDuyguDagilimi(data.dagilim);

      } catch (error) {
        if (error.name !== 'AbortError') {
          setDagilimHata(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setDagilimYukleniyor(false);
        }
      }
    };

    dagilimiGetir();

    return () => controller.abort();

  }, [seciliHisse, baslangicTarihi, bitisTarihi]);

  useEffect(() => {
    setModelPerformansi(null);
    setPerformansHata('');

    if (!seciliHisse) {
      setPerformansYukleniyor(false);
      return;
    }

    const controller = new AbortController();

    const performansVerileriniGetir = async () => {
      setPerformansYukleniyor(true);

      try {
        const response = await fetch(
          `/api/model-performansi/${seciliHisse}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Model performans verileri alınamadı.');
        }

        const data = await response.json();
        setModelPerformansi(data);

      } catch (error) {
        if (error.name !== 'AbortError') {
          setPerformansHata(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setPerformansYukleniyor(false);
        }
      }
    };

    performansVerileriniGetir();

    return () => controller.abort();

  }, [seciliHisse]);

  useEffect(() => {
    setTestTahminleri(null);
    setTestTahminHata('');

    if (!seciliHisse) {
      setTestTahminYukleniyor(false);
      return;
    }

    const controller = new AbortController();

    const testTahminleriniGetir = async () => {
      setTestTahminYukleniyor(true);

      try {
        const response = await fetch(
          `/api/test-tahminleri/${seciliHisse}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Test tahminleri alınamadı.');
        }

        const data = await response.json();
        setTestTahminleri(data);

      } catch (error) {
        if (error.name !== 'AbortError') {
          setTestTahminHata(error.message);
        }

      } finally {
        if (!controller.signal.aborted) {
          setTestTahminYukleniyor(false);
        }
      }
    };

    testTahminleriniGetir();

    return () => controller.abort();
  }, [seciliHisse]);

  const karsilastirmaVerileri = fiyatlar.map((fiyat) => {
    const duygu = duyguAnalizleri.find(
      (veri) => veri.trading_date === fiyat.date
    );

    return {
      tarih: fiyat.date,
      kapanis: fiyat.close,
      haberSkoru: duygu?.news_avg_score ?? null,
      yorumSkoru: duygu?.comment_avg_score ?? null
    };
  });

  let finansalOzet = null;

  if (fiyatlar.length > 0) {
    const kapanisFiyatlari = fiyatlar.map(
      (veri) => veri.close
    );

    const ilkFiyat = kapanisFiyatlari[0];

    const sonFiyat =
      kapanisFiyatlari[kapanisFiyatlari.length - 1];

    const donemGetirisi =
      kapanisFiyatlari.length > 1 && ilkFiyat > 0
        ? ((sonFiyat - ilkFiyat) / ilkFiyat) * 100
        : null;

    const enYuksekFiyat = Math.max(...kapanisFiyatlari);

    const enDusukFiyat = Math.min(...kapanisFiyatlari);

    const ortalamaHacim =
      fiyatlar.reduce(
        (toplam, veri) => toplam + veri.volume,
        0
      ) / fiyatlar.length;

    const gunlukGetiriler = [];

    for (let i = 1; i < kapanisFiyatlari.length; i++) {
      const oncekiFiyat = kapanisFiyatlari[i - 1];
      const mevcutFiyat = kapanisFiyatlari[i];

      if (oncekiFiyat > 0) {
        const getiri =
          (mevcutFiyat - oncekiFiyat) / oncekiFiyat;

        gunlukGetiriler.push(getiri);
      }
    }

    let volatilite = null;

    if (gunlukGetiriler.length > 1) {
      const ortalamaGetiri =
        gunlukGetiriler.reduce(
          (toplam, getiri) => toplam + getiri,
          0
        ) / gunlukGetiriler.length;

      const varyans =
        gunlukGetiriler.reduce(
          (toplam, getiri) =>
            toplam + Math.pow(getiri - ortalamaGetiri, 2),
          0
        ) / (gunlukGetiriler.length - 1);

      volatilite = Math.sqrt(varyans) * 100;
    }

    finansalOzet = {
      donemGetirisi,
      enYuksekFiyat,
      enDusukFiyat,
      ortalamaHacim,
      volatilite
    };
  }

  const seciliModelPerformansi = modelPerformansi?.results.find(
    (model) => model.model === seciliMatrisModeli
  );

  const karisiklikMatrisi =
    seciliModelPerformansi?.confusion_matrix;

  const toplamHisseSayisi = piyasaOzeti?.hisseler.length ?? 0;

  const duyguVerisiOlanHisseSayisi =
    piyasaOzeti?.hisseler.filter(
      (hisse) =>
        hisse.news_avg_score !== null ||
        hisse.comment_avg_score !== null
    ).length ?? 0;

  const duyguVerisiOlmayanHisseSayisi =
    toplamHisseSayisi - duyguVerisiOlanHisseSayisi;

  const duyguSkoruRengi = (skor) => {
    if (skor === null) return '#9ca3af';
    if (skor > 0) return '#00D06C';
    if (skor < 0) return '#f87171';
    return '#8ea0b8';
  };

  const ma20VerisiVar = fiyatlar.some(
    (fiyat) => Number.isFinite(fiyat.ma20)
  );

  const ma50VerisiVar = fiyatlar.some(
    (fiyat) => Number.isFinite(fiyat.ma50)
  );

  const rsi14VerisiVar = fiyatlar.some(
    (fiyat) => Number.isFinite(fiyat.rsi14)
  );


  return (
    <div className="uygulama">
      <header className="ust-bar">
        {aktifSayfa === 'ana' && (
        <button
          type="button"
          className="hamburger-dugmesi"
          aria-label={menuAcik ? 'Hisse menüsünü kapat' : 'Hisse menüsünü aç'}
          aria-expanded={menuAcik}
          aria-controls="hisse-paneli"
          onClick={() => setMenuAcik(!menuAcik)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        )}
        <a
          className="marka"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setAktifSayfa('ana');
            setSeciliHisse('');
            setMenuAcik(false);
          }}
        >
          <img className="marka-logo" src="/logo.png" alt="" width="44" height="44" />
          <div>
            <h1><span className="marka-borsa">BORSA</span> <span className="marka-pusula">PUSULASI</span></h1>
            <p>VERİYLE YÖN BULUN, KARARI SİZ VERİN</p>
          </div>
        </a>
        <nav className="sayfa-navigasyonu">
          <button
            type="button"
            className={aktifSayfa === 'ana' && !seciliHisse ? 'aktif' : ''}
            onClick={() => {
              setAktifSayfa('ana');
              setSeciliHisse('');
              setMenuAcik(false);
            }}
          >
            <ArayuzIkonu ad="home" /> Ana Sayfa
          </button>

          <button
            type="button"
            className={aktifSayfa === 'hakkinda' ? 'aktif' : ''}
            onClick={() => {
              setAktifSayfa('hakkinda');
              setMenuAcik(false);
            }}
          >
            <ArayuzIkonu ad="info" /> Hakkında ve Sınırlılıklar
          </button>
        </nav>

      </header>
      {aktifSayfa === 'hakkinda' && <main className="hakkinda-alani"><Hakkinda /></main>}

      {aktifSayfa === 'ana' && !seciliHisse && <GirisEkrani onSec={setSeciliHisse} />}

      {aktifSayfa === 'ana' && (
        <div className="calisma-alani">
          {menuAcik && (
            <button
              type="button"
              className="menu-arka-plan"
              aria-label="Hisse menüsünü kapat"
              onClick={() => setMenuAcik(false)}
            />
          )}
          <aside
            id="hisse-paneli"
            className={`hisse-paneli ${menuAcik ? 'menu-acik' : ''}`}
          >
            <div className="hisse-paneli-baslik">
  <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
    <svg width="22" height="15" viewBox="0 0 1200 800" style={{ borderRadius: '2px', flexShrink: 0 }} aria-label="Türkiye Bayrağı">
      <rect width="1200" height="800" fill="#E30A17" />
      <circle cx="425" cy="400" r="200" fill="#FFFFFF" />
      <circle cx="475" cy="400" r="160" fill="#E30A17" />
      <polygon fill="#FFFFFF" points="583.334,400 764.235,458.779 652.431,304.894 652.431,495.106 764.235,341.221" />
    </svg>
    <span>BIST 50</span>
  </h2>

  <button
    type="button"
    className="menu-kapat"
    aria-label="Hisse menüsünü kapat"
    onClick={() => setMenuAcik(false)}
  >
    ×
  </button>
</div>


            <HisseSecimi
              hisseler={hisseler}
              seciliHisse={seciliHisse}
              setSeciliHisse={menudenHisseSec}
            />



          </aside>
          <main className="analiz-alani">
            {hisseListeHata && <p className="hata-mesaji" role="alert">{hisseListeHata}</p>}
            {hata && <p className="hata-mesaji" role="alert">{hata} Tarih aralığını değiştirerek tekrar deneyebilirsiniz. {bosDonem && hisseDurumu?.son_islem_gunu && <button type="button" onClick={() => { setBaslangicTarihi(hisseDurumu.son_islem_gunu); setBitisTarihi(hisseDurumu.son_islem_gunu) }}>Son kayıtlı verileri göster</button>}</p>}
            <div className="veri-durumu" role="status"><ArayuzIkonu ad="calendar" /> {seciliHisse ? `Son kayıtlı hisse işlem günü: ${hisseDurumu?.son_islem_gunu || 'Henüz doğrulanamadı'}. Son başarılı fiyat güncellemesi: ${hisseDurumu?.son_guncelleme ? new Date(hisseDurumu.son_guncelleme).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }) : 'Bilinmiyor'}.` : `Son kayıtlı piyasa işlem günü: ${piyasaOzeti?.son_islem_gunu || 'Henüz doğrulanamadı'}.`} Veriler canlı değildir; güncel piyasayı yansıtmayabilir.</div>
            {!seciliHisse && (
              <>
                <IsiHaritasiDrawer
  onHisseSec={(sembol) => {
    setSeciliHisse(sembol);
    setAktifSekme('genel');
  }}
/>
                <PiyasaDuyguOzeti
                  piyasaOzeti={piyasaOzeti}
                  piyasaOzetiYukleniyor={piyasaOzetiYukleniyor}
                  piyasaOzetiHata={piyasaOzetiHata}
                  toplamHisseSayisi={toplamHisseSayisi}
                  duyguVerisiOlanHisseSayisi={duyguVerisiOlanHisseSayisi}
                  duyguVerisiOlmayanHisseSayisi={duyguVerisiOlmayanHisseSayisi}
                  duyguSkoruRengi={duyguSkoruRengi}
                  setSeciliHisse={setSeciliHisse}
                  setAktifSekme={setAktifSekme}
                />
              </>
            )}



            {seciliHisse && (
              <div className="hisse-analizi">
                <div className="hisse-baslik">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <HisseLogo kod={seciliHisse} boyut={44} />
                    <div>
                      <h2>{seciliHisse}</h2>
                      <p>{hisseler.find(h => h.symbol === seciliHisse)?.name}</p>
                    </div>
                  </div>
                  {!fiyatYukleniyor && fiyatlar.length > 0 && (() => {
                    const son = fiyatlar.at(-1);
                    const onceki = fiyatlar.at(-2);
                    const tl = (x) => x?.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                    const degisim = onceki ? (son.close / onceki.close - 1) * 100 : null;
                    return (
                      <div className="son-fiyat">
                        <small>Seçili dönemin son günü · {son.date}</small>
                        <div className="son-fiyat-satir">
                          <strong>{tl(son.close)} TL</strong>
                          {degisim !== null && (
                            <span className={degisim >= 0 ? 'artis' : 'dusus'}>
                              {degisim >= 0 ? '▲' : '▼'} %{tl(Math.abs(degisim))}
                            </span>
                          )}
                        </div>
                        {son.open != null && (
                          <small className="gun-araligi">
                            Açılış {tl(son.open)} · En yüksek {tl(son.high)} · En düşük {tl(son.low)}
                          </small>
                        )}
                      </div>
                    );
                  })()}
                </div>

                <TarihFiltresi
                  baslangicTarihi={baslangicTarihi}
                  setBaslangicTarihi={setBaslangicTarihi}
                  bitisTarihi={bitisTarihi}
                  setBitisTarihi={setBitisTarihi}
                  sonIslemGunu={hisseDurumu?.son_islem_gunu}
                />

                <nav className="sekme-menusu">

                  <button
                    type="button"
                    className={aktifSekme === 'genel' ? 'aktif' : ''}
                    onClick={() => setAktifSekme('genel')}
                  >
                    <ArayuzIkonu ad="chart" /> Genel Bakış
                  </button>

                  <button
                    type="button"
                    className={aktifSekme === 'duygu' ? 'aktif' : ''}
                    onClick={() => setAktifSekme('duygu')}
                  >
                    <ArayuzIkonu ad="chat" /> Duygu Analizi
                  </button>

                  <button
                    type="button"
                    className={aktifSekme === 'tahmin' ? 'aktif' : ''}
                    onClick={() => setAktifSekme('tahmin')}
                  >
                    <ArayuzIkonu ad="spark" /> Yapay Zekâ Tahminleri
                  </button>

                  <button
                    type="button"
                    className={aktifSekme === 'performans' ? 'aktif' : ''}
                    onClick={() => setAktifSekme('performans')}
                  >
                    <ArayuzIkonu ad="layers" /> Model Karşılaştırması
                  </button>

                </nav>

                {aktifSekme === 'genel' && !fiyatYukleniyor && finansalOzet && (
                  <FinansalOzet finansalOzet={finansalOzet} />
                )}


                {aktifSekme === 'genel' && !fiyatYukleniyor && fiyatlar.length > 0 && (
                  <div className="grafik-karti"><FiyatGrafigi
                    grafikAraligi={grafikAraligi}
                    grafikDegisti={grafikDegisti}
                    fiyatlar={fiyatlar}
                    seciliHisse={seciliHisse}
                    ma20Goster={ma20Goster}
                    setMa20Goster={setMa20Goster}
                    ma50Goster={ma50Goster}
                    setMa50Goster={setMa50Goster}
                    rsi14Goster={rsi14Goster}
                    setRsi14Goster={setRsi14Goster}
                    ma20VerisiVar={ma20VerisiVar}
                    ma50VerisiVar={ma50VerisiVar}
                    rsi14VerisiVar={rsi14VerisiVar}
                  /></div>
                )}



                {aktifSekme === 'genel' && !fiyatYukleniyor && fiyatlar.length > 0 && (
                  <div className="grafik-karti"><HacimGrafigi
                    grafikAraligi={grafikAraligi}
                    grafikDegisti={grafikDegisti}
                    fiyatlar={fiyatlar}
                    seciliHisse={seciliHisse}
                  /></div>
                )}


                {aktifSekme === 'duygu' && (
                  <>
                    <div className="analiz-paneli">
                      <h2>Duygu Analizi</h2>

                      {duyguYukleniyor && (
                        <p>Duygu analizi verileri yükleniyor...</p>
                      )}

                      {duyguHata && (
                        <p style={{ color: '#f87171' }}>{duyguHata}</p>
                      )}

                      {!duyguYukleniyor &&
                        !duyguHata &&
                        duyguAnalizleri.length === 0 && (
                          <p>Seçilen tarih aralığında duygu analizi verisi bulunamadı.</p>
                        )}

                      {!duyguYukleniyor &&
                        !duyguHata &&
                        duyguAnalizleri.length > 0 && (
                          <DuyguGrafikleri sembol={seciliHisse}
                            tarihler={duyguAnalizleri.map(v => v.trading_date)}
                            haber={duyguAnalizleri.map(v => v.news_avg_score)}
                            yorum={duyguAnalizleri.map(v => v.comment_avg_score)} />
                        )}
                    </div>

                    <div className="analiz-paneli">
                      <h2>Fiyat ve Duygu Analizi Karşılaştırması</h2>

                      {(fiyatYukleniyor || duyguYukleniyor) && (
                        <p>Karşılaştırma verileri yükleniyor...</p>
                      )}

                      {duyguHata && (
                        <p>Karşılaştırma için duygu verileri alınamadı.</p>
                      )}

                      {!fiyatYukleniyor &&
                        !duyguYukleniyor &&
                        !duyguHata &&
                        karsilastirmaVerileri.length > 0 && (
                          <>
                            <DuyguGrafikleri sembol={seciliHisse}
                              tarihler={karsilastirmaVerileri.map(v => v.tarih)}
                              fiyat={karsilastirmaVerileri.map(v => v.kapanis)}
                              haber={karsilastirmaVerileri.map(v => v.haberSkoru)}
                              yorum={karsilastirmaVerileri.map(v => v.yorumSkoru)} />

                            <p style={{ fontSize: '14px', color: '#8ea0b8' }}>
                              Fiyat hareketleri ile duygu skorları arasındaki
                              ilişki, tek başına neden-sonuç ilişkisi göstermez.
                            </p>
                          </>
                        )}
                    </div>

                    <div className="analiz-paneli">
                      <h2>Duygu Dağılımı</h2>

                      {dagilimYukleniyor && (
                        <p>Duygu dağılımı yükleniyor...</p>
                      )}

                      {dagilimHata && (
                        <p style={{ color: '#f87171' }}>{dagilimHata}</p>
                      )}

                      {!dagilimYukleniyor && !dagilimHata && duyguDagilimi && (
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '20px'
                          }}
                        >
                          {['haber', 'yorum'].map((tur) => {
                            const veriler = duyguDagilimi[tur];

                            const degerler = [
                              veriler.positive,
                              veriler.negative,
                              veriler.neutral
                            ];

                            const toplam = degerler.reduce(
                              (sum, deger) => sum + deger,
                              0
                            );

                            const baslik =
                              tur === 'haber'
                                ? 'Haberler (KAP dahil)'
                                : 'Yorumlar';

                            return (
                              <div
                                key={tur}
                                style={{
                                  flex: '1 1 300px',
                                  minWidth: 0
                                }}
                              >
                                <h3>{baslik}</h3>



                                {toplam === 0 ? (
                                  <p>Bu tarih aralığında içerik bulunamadı.</p>
                                ) : (
                                  <Plot
                                    data={[
                                      {
                                        type: 'pie',
                                        labels: [
                                          'Olumlu',
                                          'Olumsuz',
                                          'Nötr'
                                        ],
                                        values: degerler,
                                        hole: 0.72,
                                        marker: {
                                          colors: [
                                            '#00D06C',
                                            '#f87171',
                                            '#9ca3af'
                                          ]
                                        },
                                        textinfo: 'percent',
                                        insidetextfont: { color: '#061A2E' },
                                        hovertemplate:
                                          '%{label}: %{value} adet (%{percent})<extra></extra>',
                                        sort: false
                                      }
                                    ]}
                                    layout={{
                                      ...koyuDuzen,
                                      autosize: true,
                                      annotations: [{ x: 0.5, y: 0.5, xref: 'paper', yref: 'paper', text: `<b>${toplam.toLocaleString('tr-TR')}</b><br>İçerik`, showarrow: false, font: { size: 15, color: '#e2e8f0' } }],
                                      showlegend: true,
                                      legend: {
                                        orientation: 'h'
                                      },
                                      margin: {
                                        t: 20,
                                        b: 40,
                                        l: 20,
                                        r: 20
                                      }
                                    }}
                                    useResizeHandler={true}
                                    style={{
                                      width: '100%',
                                      height: '320px'
                                    }}
                                    config={{
                                      responsive: true,
                                      displaylogo: false
                                    }}
                                  />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="analiz-paneli">
                      <h2>Haber ve Yorumlar</h2>

                      {icerikYukleniyor && (
                        <p>Haber ve yorumlar yükleniyor...</p>
                      )}

                      {icerikHata && (
                        <p style={{ color: '#f87171' }}>{icerikHata}</p>
                      )}

                      {!icerikYukleniyor &&
                        !icerikHata &&
                        icerikler.length === 0 && (
                          <p>Bu aralıkta haber veya yorum bulunamadı.</p>
                        )}

                      {!icerikYukleniyor &&
                        !icerikHata &&
                        icerikler.length > 0 && (
                          <div className="icerik-alani">
                            <p>Gösterilen içerik sayısı: {icerikler.length}</p>

                            <div className="icerik-listesi" tabIndex={0} aria-label="Haber ve yorum listesi">
                              {icerikler.map((icerik) => (
                                <div
                                  key={icerik.id}
                                  className="icerik-karti"
                                  style={{
                                    border: '1px solid #173A59',
                                    borderRadius: '8px',
                                    padding: '16px',
                                    marginBottom: '12px',
                                    overflowWrap: 'anywhere'
                                  }}
                                >
                                  <p>
                                    {new Date(icerik.published_at).toLocaleString(
                                      'tr-TR',
                                      { timeZone: 'Europe/Istanbul' }
                                    )}
                                    {' | '}
                                    {icerik.source}
                                    {' | '}
                                    {icerik.type === 'news'
                                      ? 'Haber'
                                      : icerik.type === 'kap'
                                        ? 'KAP Bildirimi'
                                        : icerik.type === 'comment'
                                          ? 'Yorum'
                                          : icerik.type}
                                  </p>

                                  {icerik.title && <h3>{icerik.title}</h3>}

                                  <p>
                                    {icerik.text.length > 300
                                      ? icerik.text.slice(0, 300) + '...'
                                      : icerik.text}
                                  </p>

                                  <p>
                                    Duygu:{' '}
                                    <strong
                                      style={{
                                        color:
                                          icerik.label === 'positive'
                                            ? '#00D06C'
                                            : icerik.label === 'negative'
                                              ? '#f87171'
                                              : '#8ea0b8'
                                      }}
                                    >
                                      {icerik.label === 'positive'
                                        ? 'Olumlu'
                                        : icerik.label === 'negative'
                                          ? 'Olumsuz'
                                          : icerik.label === 'neutral'
                                            ? 'Nötr'
                                            : icerik.label}
                                    </strong>
                                    {' | '}
                                    Skor: {icerik.score.toLocaleString('tr-TR', { minimumFractionDigits: 4, maximumFractionDigits: 4 })}
                                  </p>

                                  {icerik.url && (
                                    <a
                                      href={icerik.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      Kaynağa git
                                    </a>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>

                  </>
                )}

                {aktifSekme === 'tahmin' && (

                  <div className="analiz-paneli">
                    <h2>Yapay Zekâ Tahminleri</h2>

                    {tahminYukleniyor && (
                      <p>Tahminler yükleniyor...</p>
                    )}

                    {tahminHata && (
                      <p style={{ color: '#f87171' }}>{tahminHata}</p>
                    )}

                    {!tahminYukleniyor && tahmin && tahmin.symbol === seciliHisse && (
                      <div>
                        <p>Tahminin dayandığı işlem günü: {tahmin.son_islem_gunu}</p>
                        <p>Bir sonraki işlem günü için tahminler (seçili tarih filtresinden bağımsızdır):</p>

                        <div className="tahmin-kartlari">
                          {tahmin.tahminler.map((model) => (
                            <div className="tahmin-karti" key={model.model}>
                              <h3>{model.model}</h3>

                              <p>
                                Tahmin edilen yön:{' '}
                                <strong
                                  style={{
                                    color: model.yon === 'Yükseliş'
                                      ? '#00D06C'
                                      : '#f87171',
                                  }}
                                >
                                  {model.yon}
                                </strong>
                              </p>

                              <p>
                                Tahmin olasılığı: %
                                {(model.olasilik * 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </p>
                            </div>
                          ))}
                        </div>

                        <p className="tahmin-uyarisi" style={{ color: '#fde68a' }}>
                          {tahmin.uyari}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {aktifSekme === 'performans' && (
                  <section className="model-performansi">
                    <h2>Model Performansı</h2>

                    {performansYukleniyor && (
                      <p>Model performans verileri yükleniyor...</p>
                    )}

                    {performansHata && (
                      <p style={{ color: '#f87171' }}>{performansHata}</p>
                    )}

                    {!performansYukleniyor &&
                      !performansHata &&
                      modelPerformansi &&
                      modelPerformansi.symbol === seciliHisse && (
                        <>
                          <p>
                            Modellerin geçmiş test verileri üzerindeki
                            performans sonuçları.
                          </p>

                          <div className="finansal-kartlar">
                            {modelPerformansi.results.map((model) => (
                              <div
                                className="finansal-kart"
                                key={model.model}
                              >
                                <span>
                                  {model.model === 'Cogunluk Sinifi (Temel)'
                                    ? 'Çoğunluk Sınıfı (Temel)'
                                    : model.model}
                                </span>

                                <strong>
                                  %{(model.accuracy * 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </strong>

                                <span>Geçmiş test doğruluğu</span>
                              </div>
                            ))}
                          </div>

                          <p>
                            Test dönemi: {modelPerformansi.test_period[0]}
                            {' – '}
                            {modelPerformansi.test_period[1]}
                          </p>

                          <p>
                            Test veri sayısı: {modelPerformansi.test_size}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              setTeknikDetayAcik(!teknikDetayAcik)
                            }
                            aria-expanded={teknikDetayAcik}
                          >
                            {teknikDetayAcik
                              ? 'Teknik detayları gizle'
                              : 'Teknik detayları incele'}
                          </button>

                          {teknikDetayAcik && (
                            <div>
                              <h3>Detaylı Model Karşılaştırması</h3>
                              <p style={{ fontSize: '14px', color: '#8ea0b8' }}>
                                Çoğunluk sınıfı, eğitim verilerinde en sık görülen yönü
                                sürekli tahmin eden temel karşılaştırma yöntemidir.
                                Makine öğrenmesi modellerinin bu basit yönteme göre
                                başarısını değerlendirmek için kullanılır.
                              </p>

                              <div style={{ overflowX: 'auto' }}>
                                <table>
                                  <thead>
                                    <tr>
                                      <th>Model</th>

                                      <th>
                                        Doğruluk (Accuracy){' '}
                                        <span
                                         tabIndex={0} className="bilgi-ipucu" data-ipucu=" Tüm tahminler içinde doğru tahminlerin oranıdır."
                                          style={{ cursor: 'help', color: '#8ea0b8' }}
                                        >
                                          <ArayuzIkonu ad="info" />
                                        </span>
                                      </th>

                                      <th>
                                        Kesinlik (Precision){' '}
                                        <span
                                          tabIndex={0} className="bilgi-ipucu" data-ipucu="Yükseliş olarak tahmin edilen örneklerin ne kadarının gerçekten yükseliş olduğunu gösterir."
                                          style={{ cursor: 'help', color: '#8ea0b8' }}
                                        >
                                          <ArayuzIkonu ad="info" />
                                        </span>
                                      </th>

                                      <th>
                                        Duyarlılık (Recall){' '}
                                        <span
                                          tabIndex={0} className="bilgi-ipucu" data-ipucu="Gerçekleşen yükselişlerin ne kadarının model tarafından doğru tespit edildiğini gösterir."
                                          style={{ cursor: 'help', color: '#8ea0b8' }}
                                        >
                                          <ArayuzIkonu ad="info" />
                                        </span>
                                      </th>

                                      <th>
                                        F1 Skoru{' '}
                                        <span
                                          tabIndex={0} className="bilgi-ipucu" data-ipucu="Kesinlik ve duyarlılık değerlerinin harmonik ortalamasıdır."
                                          style={{ cursor: 'help', color: '#8ea0b8' }}
                                        >
                                          <ArayuzIkonu ad="info" />
                                        </span>
                                      </th>
                                    </tr>
                                  </thead>

                                  <tbody>
                                    {modelPerformansi.results.map((model) => (
                                      <tr key={model.model}>
                                        <td>
                                          {model.model === 'Cogunluk Sinifi (Temel)'
                                            ? 'Çoğunluk Sınıfı (Temel)'
                                            : model.model}
                                        </td>

                                        <td>
                                          %{(model.accuracy * 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>

                                        <td>
                                          %{(model.precision * 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>

                                        <td>
                                          %{(model.recall * 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>

                                        <td>
                                          %{(model.f1 * 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                              <Plot
                                data={[
                                  {
                                    x: modelPerformansi.results.map(model =>
                                      model.model === 'Cogunluk Sinifi (Temel)'
                                        ? 'Çoğunluk Sınıfı (Temel)'
                                        : model.model
                                    ),
                                    y: modelPerformansi.results.map(model => model.accuracy * 100),
                                    type: 'bar',
                                    name: 'Doğruluk',
                                    marker: { color: '#3D8BFF' }
                                  },
                                  {
                                    x: modelPerformansi.results.map(model =>
                                      model.model === 'Cogunluk Sinifi (Temel)'
                                        ? 'Çoğunluk Sınıfı (Temel)'
                                        : model.model
                                    ),
                                    y: modelPerformansi.results.map(model => model.precision * 100),
                                    type: 'bar',
                                    name: 'Kesinlik',
                                    marker: { color: '#00D06C' }
                                  },
                                  {
                                    x: modelPerformansi.results.map(model =>
                                      model.model === 'Cogunluk Sinifi (Temel)'
                                        ? 'Çoğunluk Sınıfı (Temel)'
                                        : model.model
                                    ),
                                    y: modelPerformansi.results.map(model => model.recall * 100),
                                    type: 'bar',
                                    name: 'Duyarlılık',
                                    marker: { color: '#a78bfa' }
                                  },
                                  {
                                    x: modelPerformansi.results.map(model =>
                                      model.model === 'Cogunluk Sinifi (Temel)'
                                        ? 'Çoğunluk Sınıfı (Temel)'
                                        : model.model
                                    ),
                                    y: modelPerformansi.results.map(model => model.f1 * 100),
                                    type: 'bar',
                                    name: 'F1 Skoru',
                                    marker: { color: '#e879f9' }
                                  }
                                ]}
                                layout={{
                                  ...koyuDuzen,
                                  title: {
                                    text: `${seciliHisse} Model Performansı Karşılaştırması`
                                  },
                                  barmode: 'group', bargap: 0.28,
                                  xaxis: {
                                    ...koyuEksen,
                                    title: { text: 'Modeller' },
                                    automargin: true
                                  },
                                  yaxis: {
                                    ...koyuEksen,
                                    title: { text: 'Performans (%)' },
                                    range: [0, 100],
                                    ticksuffix: '%', gridcolor: '#173A59', dtick: 20
                                  },
                                  legend: {
                                    orientation: 'h',
                                    y: -0.25
                                  },
                                  autosize: true,
                                  margin: { l: 60, r: 30, t: 60, b: 120 }
                                }}
                                useResizeHandler={true}
                                style={{ width: '100%', height: '450px' }}
                                config={{ responsive: true, displaylogo: false }}
                              />
                              <div>
                                <h3>Karışıklık Matrisi</h3>

                                <label>
                                  İncelenecek model:{' '}
                                  <select
                                    value={seciliMatrisModeli}
                                    onChange={(event) =>
                                      setSeciliMatrisModeli(event.target.value)
                                    }
                                  >
                                    {modelPerformansi.results.map((model) => (
                                      <option key={model.model} value={model.model}>
                                        {model.model === 'Cogunluk Sinifi (Temel)'
                                          ? 'Çoğunluk Sınıfı (Temel)'
                                          : model.model}
                                      </option>
                                    ))}
                                  </select>
                                </label>

                                {karisiklikMatrisi && (
                                  <table style={{ marginTop: '20px' }}>
                                    <thead>
                                      <tr>
                                        <th>Gerçek / Tahmin</th>
                                        <th>Tahmin: Yükseliş yok</th>
                                        <th>Tahmin: Yükseliş</th>
                                      </tr>
                                    </thead>

                                    <tbody>
                                      <tr>
                                        <th>Gerçek: Yükseliş yok</th>

                                        <td style={{
                                          backgroundColor: 'rgba(52,211,153,0.12)',
                                          color: '#00D06C'
                                        }}>
                                          <strong>{karisiklikMatrisi.tn}</strong>
                                          <p>Doğru negatif (TN)</p>
                                        </td>

                                        <td style={{
                                          backgroundColor: 'rgba(248,113,113,0.12)',
                                          color: '#f87171'
                                        }}>
                                          <strong>{karisiklikMatrisi.fp}</strong>
                                          <p>Yanlış pozitif (FP)</p>
                                        </td>
                                      </tr>

                                      <tr>
                                        <th>Gerçek: Yükseliş</th>

                                        <td style={{
                                          backgroundColor: 'rgba(248,113,113,0.12)',
                                          color: '#f87171'
                                        }}>
                                          <strong>{karisiklikMatrisi.fn}</strong>
                                          <p>Yanlış negatif (FN)</p>
                                        </td>

                                        <td style={{
                                          backgroundColor: 'rgba(52,211,153,0.12)',
                                          color: '#00D06C'
                                        }}>
                                          <strong>{karisiklikMatrisi.tp}</strong>
                                          <p>Doğru yükseliş (TP)</p>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                )}

                                {karisiklikMatrisi && (
                                  <div>
                                    <p>
                                      Doğru tahmin sayısı:{' '}
                                      {karisiklikMatrisi.tn + karisiklikMatrisi.tp}
                                    </p>

                                    <p>
                                      Yanlış tahmin sayısı:{' '}
                                      {karisiklikMatrisi.fp + karisiklikMatrisi.fn}
                                    </p>
                                    <p style={{ fontSize: '14px', color: '#8ea0b8' }}>
                                      Pozitif sınıf fiyatın yükselmesini, negatif sınıf
                                      ise fiyatın düşmesini veya değişmemesini ifade eder.
                                    </p>
                                  </div>
                                )}
                              </div>

                              <div>
                                <h3>Gerçekleşen ve Tahmin Edilen Yön</h3>

                                {testTahminYukleniyor && (
                                  <p>Test tahminleri yükleniyor...</p>
                                )}

                                {testTahminHata && (
                                  <p style={{ color: '#f87171' }}>
                                    {testTahminHata}
                                  </p>
                                )}

                                {!testTahminYukleniyor &&
                                  !testTahminHata &&
                                  testTahminleri &&
                                  testTahminleri.symbol === seciliHisse && (
                                    <>
                                      <label>
                                        İncelenecek model:{' '}
                                        <select
                                          value={seciliGrafikModeli}
                                          onChange={(event) =>
                                            setSeciliGrafikModeli(event.target.value)
                                          }
                                        >
                                          {Object.keys(testTahminleri.predictions).map(
                                            (model) => (
                                              <option key={model} value={model}>
                                                {model === 'Cogunluk Sinifi (Temel)'
                                                  ? 'Çoğunluk Sınıfı (Temel)'
                                                  : model}
                                              </option>
                                            )
                                          )}
                                        </select>
                                      </label>

                                      <Plot
                                        data={[
                                          {
                                            type: 'heatmap',
                                            x: testTahminleri.dates,
                                            y: ['Gerçekleşen', 'Tahmin edilen', 'Tahmin sonucu'],
                                            z: [
                                              testTahminleri.actual,
                                              testTahminleri.predictions[seciliGrafikModeli] || [],
                                              testTahminleri.actual.map((actual, i) => {
                                                const predicted = testTahminleri.predictions[seciliGrafikModeli]?.[i];
                                                return predicted == null || actual == null ? null : Number(actual) === Number(predicted) ? 2 : 3;
                                              })
                                            ],
                                            text: [
                                              testTahminleri.actual.map(v => v == null ? 'Veri yok' : Number(v) === 1 ? 'Yükseliş' : 'Yükseliş yok'),
                                              (testTahminleri.predictions[seciliGrafikModeli] || []).map(v => v == null ? 'Veri yok' : Number(v) === 1 ? 'Yükseliş' : 'Yükseliş yok'),
                                              testTahminleri.actual.map((actual, i) => {
                                                const predicted = testTahminleri.predictions[seciliGrafikModeli]?.[i];
                                                return predicted == null || actual == null ? 'Veri yok' : Number(actual) === Number(predicted) ? 'Doğru tahmin' : 'Yanlış tahmin';
                                              })
                                            ],
                                            zmin: 0, zmax: 3,
                                            colorscale: [[0, '#f87171'], [1 / 6, '#f87171'], [1 / 6, '#00D06C'], [0.5, '#00D06C'], [0.5, '#3D8BFF'], [5 / 6, '#3D8BFF'], [5 / 6, '#f59e0b'], [1, '#f59e0b']],
                                            showscale: false,
                                            xgap: 1, ygap: 5,
                                            hoverongaps: false,
                                            hovertemplate: '%{x|%d.%m.%Y}<br>%{y}: %{text}<extra></extra>'
                                          }
                                        ]}
                                        layout={{
                                          ...koyuDuzen,
                                          title: { text: `${seciliHisse} - ${seciliGrafikModeli === 'Cogunluk Sinifi (Temel)' ? 'Çoğunluk Sınıfı (Temel)' : seciliGrafikModeli}`, font: { size: 15 } },
                                          xaxis: { ...koyuEksen, title: { text: 'Tahmine esas işlem günü' }, type: 'date', tickformat: '%d.%m.%y', hoverformat: '%d.%m.%Y', rangebreaks: [{ bounds: ['sat', 'mon'] }], showgrid: false },
                                          yaxis: { ...koyuEksen, type: 'category', autorange: 'reversed', fixedrange: true, showgrid: false, automargin: true },
                                          hovermode: 'closest', dragmode: 'zoom', autosize: true,
                                          margin: { l: 120, r: 25, t: 55, b: 65 }
                                        }}
                                        useResizeHandler={true}
                                        style={{ width: '100%', height: '280px' }}
                                        config={{ responsive: true, displaylogo: false }}
                                      />
                                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 20px', fontSize: '13px', color: '#cbd5e1' }}>
                                        {[
                                          ['#00D06C', 'Yükseliş'], ['#f87171', 'Yükseliş yok'],
                                          ['#3D8BFF', 'Doğru tahmin'], ['#f59e0b', 'Yanlış tahmin']
                                        ].map(([color, label]) => (
                                          <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                            <span style={{ width: '11px', height: '11px', backgroundColor: color, borderRadius: '2px' }} />
                                            {label}
                                          </span>
                                        ))}
                                      </div>

                                      <p style={{
                                        fontSize: '14px',
                                        color: '#8ea0b8'
                                      }}>
                                        Grafikteki tarihler tahmine esas işlem gününü
                                        gösterir. Gerçekleşen ve tahmin edilen yönler
                                        bir sonraki işlem gününe aittir.
                                        Yükseliş yok ifadesi, fiyatın düşmesi veya
                                        değişmemesi durumlarını kapsar.
                                      </p>
                                    </>
                                  )}
                              </div>
                            </div>
                          )}

                          <p style={{ fontSize: '14px', color: '#8ea0b8' }}>
                            Geçmiş model performansı gelecekteki başarıyı
                            garanti etmez. Yatırım tavsiyesi değildir.
                          </p>
                        </>
                      )}
                  </section>
                )}

                {aktifSekme === 'genel' && fiyatYukleniyor && (
                  <p>Fiyatlar yükleniyor...</p>
                )}

                {aktifSekme === 'genel' && !fiyatYukleniyor && fiyatlar.length > 0 && (
                  <section className="analiz-paneli fiyat-kayitlari"><h2>Geçmiş Fiyat ve İşlem Hacmi</h2><div className="fiyat-tablosu" tabIndex={0} aria-label="Geçmiş fiyat tablosu"><table>
                    <thead>
                      <tr>
                        <th>Tarih</th>
                        <th>Kapanış Fiyatı (TL)</th>
                        <th>İşlem Hacmi (Adet)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fiyatlar.map((fiyat) => (
                        <tr key={fiyat.date}>
                          <td>{fiyat.date}</td>
                          <td>{fiyat.close.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                          <td>{fiyat.volume.toLocaleString('tr-TR')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table></div></section>
                )}
              </div>
            )}

            <footer className="yatirim-uyarisi">Bu bilgiler yatırım tavsiyesi değildir. Veriler kayıtlı veri setinden sunulur; canlı fiyat akışı değildir.</footer>
          </main>
        </div>
      )}

    </div>
  )
}


export default App
