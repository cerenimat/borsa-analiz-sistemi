
import { useEffect, useState } from 'react'
import Plot from 'react-plotly.js'
import './App.css';
import Hakkinda from './pages/Hakkinda';

function App() {
  const [hisseler, setHisseler] = useState([])
  const [seciliHisse, setSeciliHisse] = useState('')
  const [hata, setHata] = useState('')
  const [fiyatlar, setFiyatlar] = useState([])
  const [fiyatYukleniyor, setFiyatYukleniyor] = useState(false)
  const [baslangicTarihi, setBaslangicTarihi] = useState('')
  const [bitisTarihi, setBitisTarihi] = useState('')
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
        setHata(error.message)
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
          const hataVerisi = await cevap.json()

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
    if (skor > 0) return '#16a34a';
    if (skor < 0) return '#dc2626';
    return '#6b7280';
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
    <div>
      <h1>Borsa Analiz Sistemi</h1>

      <p>
        Yapay zeka destekli borsa ve finansal piyasa analiz sistemi
      </p>

      <nav className="sayfa-navigasyonu">
        <button
          type="button"
          className={aktifSayfa === 'ana' ? 'aktif' : ''}
          onClick={() => setAktifSayfa('ana')}
        >
          Ana Sayfa
        </button>

        <button
          type="button"
          className={aktifSayfa === 'hakkinda' ? 'aktif' : ''}
          onClick={() => setAktifSayfa('hakkinda')}
        >
          Hakkında ve Sınırlılıklar
        </button>
      </nav>

      {aktifSayfa === 'hakkinda' && <Hakkinda />}

      {aktifSayfa === 'ana' && (
        <>

          <h2>Hisse Secimi</h2>

          {hata && <p style={{ color: 'red' }}>{hata}</p>}

          <select
            value={seciliHisse}
            onChange={(event) => setSeciliHisse(event.target.value)}
          >
            <option value="">Bir hisse seçiniz</option>

            {hisseler.map((hisse) => (
              <option key={hisse.symbol} value={hisse.symbol}>
                {hisse.symbol} - {hisse.name}
              </option>
            ))}
          </select>

          {!seciliHisse && (
            <section className="piyasa-ozeti">
              <h2>Son Kayıtlı İşlem Günü Duygu Özeti</h2>

              {piyasaOzetiYukleniyor && (
                <p>Piyasa duygu özeti yükleniyor...</p>
              )}

              {piyasaOzetiHata && (
                <p style={{ color: 'red' }}>{piyasaOzetiHata}</p>
              )}

              {!piyasaOzetiYukleniyor &&
                !piyasaOzetiHata &&
                piyasaOzeti && (
                  <>
                    <p>
                      Son işlem günü: {piyasaOzeti.son_islem_gunu}
                    </p>
                    <div className="finansal-kartlar">
                      <div className="finansal-kart">
                        <span>Toplam Hisse</span>
                        <strong>{toplamHisseSayisi}</strong>
                      </div>

                      <div className="finansal-kart">
                        <span>Duygu Verisi Olan</span>
                        <strong>{duyguVerisiOlanHisseSayisi}</strong>
                      </div>

                      <div className="finansal-kart">
                        <span>Duygu Verisi Olmayan</span>
                        <strong>{duyguVerisiOlmayanHisseSayisi}</strong>
                      </div>
                    </div>

                    <p>
                      BIST 50 hisselerine ait haber ve yatırımcı
                      yorumlarının ortalama duygu skorları.
                    </p>

                    <div style={{ overflowX: 'auto' }}>
                      <table>
                        <thead>
                          <tr>
                            <th>Hisse</th>
                            <th>Şirket</th>
                            <th>Haber Skoru</th>
                            <th>Haber Sayısı</th>
                            <th>Yorum Skoru</th>
                            <th>Yorum Sayısı</th>
                          </tr>
                        </thead>

                        <tbody>
                          {piyasaOzeti.hisseler.map((hisse) => (
                            <tr key={hisse.symbol}>
                              <td>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSeciliHisse(hisse.symbol);
                                    setAktifSekme('genel');
                                  }}
                                >
                                  {hisse.symbol}
                                </button>
                              </td>

                              <td>{hisse.name}</td>

                              <td style={{
                                color: duyguSkoruRengi(hisse.news_avg_score)
                              }}>
                                {hisse.news_avg_score === null
                                  ? 'İçerik yok'
                                  : hisse.news_avg_score.toFixed(4)}
                              </td>

                              <td>{hisse.news_count}</td>

                              <td style={{
                                color: duyguSkoruRengi(hisse.comment_avg_score)
                              }}>
                                {hisse.comment_avg_score === null
                                  ? 'İçerik yok'
                                  : hisse.comment_avg_score.toFixed(4)}
                              </td>

                              <td>{hisse.comment_count}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <p style={{ fontSize: '14px', color: '#6b7280' }}>
                      Duygu skorları -1 ile +1 arasındadır.
                      İçerik bulunmaması nötr duygu anlamına gelmez.
                      Bu bilgiler yatırım tavsiyesi değildir.
                    </p>
                  </>
                )}
            </section>
          )}


          {seciliHisse && (
            <div>
              <h2>{seciliHisse} Fiyat Bilgileri</h2>


              <div>
                <label>
                  Başlangıç Tarihi:
                  <input
                    type="date"
                    value={baslangicTarihi}
                    onChange={(event) =>
                      setBaslangicTarihi(event.target.value)
                    }
                  />
                </label>

                <label>
                  Bitiş Tarihi:
                  <input
                    type="date"
                    value={bitisTarihi}
                    onChange={(event) =>
                      setBitisTarihi(event.target.value)
                    }
                  />
                </label>
              </div>

              <nav className="sekme-menusu">

                <button
                  type="button"
                  className={aktifSekme === 'genel' ? 'aktif' : ''}
                  onClick={() => setAktifSekme('genel')}
                >
                  Genel Bakış
                </button>

                <button
                  type="button"
                  className={aktifSekme === 'duygu' ? 'aktif' : ''}
                  onClick={() => setAktifSekme('duygu')}
                >
                  Duygu Analizi
                </button>

                <button
                  type="button"
                  className={aktifSekme === 'tahmin' ? 'aktif' : ''}
                  onClick={() => setAktifSekme('tahmin')}
                >
                  Yapay Zekâ Tahminleri
                </button>

                <button
                  type="button"
                  className={aktifSekme === 'performans' ? 'aktif' : ''}
                  onClick={() => setAktifSekme('performans')}
                >
                  Model Karşılaştırması
                </button>

              </nav>

              {aktifSekme === 'genel' && !fiyatYukleniyor && finansalOzet && (
                <section className="finansal-ozet">
                  <h2>Finansal Özet</h2>

                  <div className="finansal-kartlar">

                    <div className="finansal-kart">
                      <span>Dönem Getirisi</span>
                      <strong
                        style={{
                          color:
                            finansalOzet.donemGetirisi === null
                              ? 'inherit'
                              : finansalOzet.donemGetirisi > 0
                                ? '#16a34a'
                                : finansalOzet.donemGetirisi < 0
                                  ? '#dc2626'
                                  : 'inherit'
                        }}
                      >
                        {finansalOzet.donemGetirisi !== null
                          ? `%${finansalOzet.donemGetirisi.toFixed(2)}`
                          : 'Yetersiz veri'}
                      </strong>
                    </div>

                    <div className="finansal-kart">
                      <span>En Yüksek Kapanış</span>
                      <strong>
                        {finansalOzet.enYuksekFiyat.toFixed(2)} TL
                      </strong>
                    </div>

                    <div className="finansal-kart">
                      <span>En Düşük Kapanış</span>
                      <strong>
                        {finansalOzet.enDusukFiyat.toFixed(2)} TL
                      </strong>
                    </div>

                    <div className="finansal-kart">
                      <span>Ortalama İşlem Hacmi</span>
                      <strong>
                        {finansalOzet.ortalamaHacim.toLocaleString(
                          'tr-TR',
                          { maximumFractionDigits: 2 }
                        )}
                      </strong>
                    </div>

                    <div className="finansal-kart">
                      <span>Günlük Volatilite</span>
                      <strong>
                        {finansalOzet.volatilite !== null
                          ? `%${finansalOzet.volatilite.toFixed(2)}`
                          : 'Yetersiz veri'}
                      </strong>
                    </div>

                  </div>
                </section>
              )}



              {aktifSekme === 'genel' && !fiyatYukleniyor && fiyatlar.length > 0 && (
                <>
                  <div className="teknik-gosterge-secimleri">
                    <strong>Teknik Göstergeler: </strong>

                    <label>
                      <input
                        type="checkbox"
                        checked={ma20Goster}
                        onChange={(e) => setMa20Goster(e.target.checked)}
                      />
                      MA20
                    </label>

                    <label>
                      <input
                        type="checkbox"
                        checked={ma50Goster}
                        onChange={(e) => setMa50Goster(e.target.checked)}
                      />
                      MA50
                    </label>

                    <label>
                      <input
                        type="checkbox"
                        checked={rsi14Goster}
                        onChange={(e) => setRsi14Goster(e.target.checked)}
                      />
                      RSI14
                    </label>
                  </div>

                  <div className="teknik-gosterge-bilgilendirme">
                    {ma20Goster && !ma20VerisiVar && (
                      <p>
                        MA20: Hesaplama için yeterli geçmiş fiyat
                        verisi bulunmamaktadır.
                      </p>
                    )}

                    {ma50Goster && !ma50VerisiVar && (
                      <p>
                        MA50: Hesaplama için yeterli geçmiş fiyat
                        verisi bulunmamaktadır.
                      </p>
                    )}

                    {rsi14Goster && !rsi14VerisiVar && (
                      <p>
                        RSI14: Hesaplama için yeterli geçmiş fiyat
                        verisi bulunmamaktadır.
                      </p>
                    )}
                  </div>

                  <Plot
                    data={[
                      {
                        x: fiyatlar.map((fiyat) => fiyat.date),
                        y: fiyatlar.map((fiyat) => fiyat.close),
                        type: 'scatter',
                        mode: 'lines',
                        name: 'Kapanış Fiyatı',
                        line: {
                          color: '#2563eb',
                          width: 2,
                        },
                      },
                      ...(ma20Goster && ma20VerisiVar
                        ? [
                          {
                            x: fiyatlar.map((fiyat) => fiyat.date),
                            y: fiyatlar.map((fiyat) => fiyat.ma20),
                            type: 'scatter',
                            mode: 'lines',
                            name: 'MA20',
                            connectgaps: false,
                            line: {
                              color: '#d97706',
                              width: 2,
                            },
                          },
                        ]
                        : []),
                      ...(ma50Goster && ma50VerisiVar
                        ? [
                          {
                            x: fiyatlar.map((fiyat) => fiyat.date),
                            y: fiyatlar.map((fiyat) => fiyat.ma50),
                            type: 'scatter',
                            mode: 'lines',
                            name: 'MA50',
                            connectgaps: false,
                            line: {
                              color: '#8b5cf6',
                              width: 2,
                            },
                          },
                        ]
                        : []),
                    ]}
                    layout={{
                      title: {
                        text: `${seciliHisse} Kapanış Fiyatları`,
                      },
                      xaxis: {
                        title: { text: 'Tarih' },
                      },
                      yaxis: {
                        title: { text: 'Fiyat (TL)' },
                      },
                      autosize: true,
                      hovermode: 'x unified',
                      legend: {
                        orientation: 'h',
                      },
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '450px' }}
                    config={{
                      responsive: true,
                      displaylogo: false,
                    }}
                  />
                  {rsi14Goster && rsi14VerisiVar && (
                    <div className="rsi-grafigi">
                      <Plot
                        data={[
                          {
                            x: fiyatlar.map((fiyat) => fiyat.date),
                            y: fiyatlar.map((fiyat) => fiyat.rsi14),
                            type: 'scatter',
                            mode: 'lines',
                            name: 'RSI14',
                            connectgaps: false,
                            line: {
                              color: '#8b5cf6',
                              width: 2,
                            },
                            hovertemplate: 'RSI14: %{y:.2f}<extra></extra>',
                          },
                        ]}
                        layout={{
                          title: {
                            text: `${seciliHisse} RSI (14)`,
                          },
                          xaxis: {
                            title: { text: 'Tarih' },
                          },
                          yaxis: {
                            title: { text: 'RSI' },
                            range: [0, 100],
                            tickvals: [0, 30, 50, 70, 100],
                            fixedrange: true,
                          },
                          shapes: [
                            {
                              type: 'line',
                              xref: 'paper',
                              x0: 0,
                              x1: 1,
                              y0: 70,
                              y1: 70,
                              line: {
                                color: '#dc2626',
                                width: 1,
                                dash: 'dash',
                              },
                            },
                            {
                              type: 'line',
                              xref: 'paper',
                              x0: 0,
                              x1: 1,
                              y0: 30,
                              y1: 30,
                              line: {
                                color: '#16a34a',
                                width: 1,
                                dash: 'dash',
                              },
                            },
                          ],
                          autosize: true,
                          hovermode: 'x unified',
                        }}
                        useResizeHandler={true}
                        style={{ width: '100%', height: '300px' }}
                        config={{
                          responsive: true,
                          displaylogo: false,
                        }}
                      />

                      <p>
                        RSI değerinin 70'in üzerinde olması aşırı alım,
                        30'un altında olması aşırı satım bölgesi olarak
                        yorumlanabilir. Bu gösterge tek başına yatırım
                        kararı vermek için yeterli değildir.
                      </p>
                    </div>
                  )}
                </>
              )}


              {aktifSekme === 'genel' && !fiyatYukleniyor && fiyatlar.length > 0 && (
                <Plot
                  data={[
                    {
                      x: fiyatlar.map((fiyat) => fiyat.date),
                      y: fiyatlar.map((fiyat) => fiyat.volume),
                      type: 'bar',
                      name: 'İşlem Hacmi',
                      marker: {
                        color: '#0d9488',
                      },
                    },
                  ]}
                  layout={{
                    title: {
                      text: `${seciliHisse} İşlem Hacmi`,
                    },
                    xaxis: {
                      title: { text: 'Tarih' },
                    },
                    yaxis: {
                      title: { text: 'İşlem Hacmi (Adet)' },
                    },
                    autosize: true,
                  }}
                  useResizeHandler={true}
                  style={{ width: '100%', height: '300px' }}
                  config={{
                    responsive: true,
                    displaylogo: false,
                  }}
                />
              )}

              {aktifSekme === 'duygu' && (
                <>
                  <div>
                    <h2>Duygu Analizi</h2>

                    {duyguYukleniyor && (
                      <p>Duygu analizi verileri yükleniyor...</p>
                    )}

                    {duyguHata && (
                      <p style={{ color: 'red' }}>{duyguHata}</p>
                    )}

                    {!duyguYukleniyor &&
                      !duyguHata &&
                      duyguAnalizleri.length === 0 && (
                        <p>Seçilen tarih aralığında duygu analizi verisi bulunamadı.</p>
                      )}

                    {!duyguYukleniyor &&
                      !duyguHata &&
                      duyguAnalizleri.length > 0 && (
                        <Plot
                          data={[
                            {
                              x: duyguAnalizleri.map((veri) => veri.trading_date),
                              y: duyguAnalizleri.map((veri) => veri.news_avg_score),
                              type: 'scatter',
                              mode: 'lines+markers',
                              name: 'Haberler',
                              line: { color: '#2563eb', width: 2 },
                              connectgaps: false,
                            },
                            {
                              x: duyguAnalizleri.map((veri) => veri.trading_date),
                              y: duyguAnalizleri.map((veri) => veri.comment_avg_score),
                              type: 'scatter',
                              mode: 'lines+markers',
                              name: 'Yorumlar',
                              line: { color: '#ea580c', width: 2 },
                              connectgaps: false,
                            },
                          ]}
                          layout={{
                            title: {
                              text: `${seciliHisse} Günlük Duygu Analizi`,
                            },
                            xaxis: {
                              title: { text: 'Tarih' },
                            },
                            yaxis: {
                              title: { text: 'Duygu Skoru' },
                              range: [-1, 1],
                              zeroline: true,
                              zerolinewidth: 2,
                            },
                            autosize: true,
                          }}
                          useResizeHandler={true}
                          style={{ width: '100%', height: '400px' }}
                          config={{
                            responsive: true,
                            displaylogo: false,
                          }}
                        />
                      )}
                  </div>

                  <div>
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
                          <Plot
                            data={[
                              {
                                x: karsilastirmaVerileri.map(
                                  (veri) => veri.tarih
                                ),
                                y: karsilastirmaVerileri.map(
                                  (veri) => veri.kapanis
                                ),
                                type: 'scatter',
                                mode: 'lines',
                                name: 'Kapanış Fiyatı',
                                yaxis: 'y',
                                line: {
                                  color: '#2563eb',
                                  width: 3
                                }
                              },
                              {
                                x: karsilastirmaVerileri.map(
                                  (veri) => veri.tarih
                                ),
                                y: karsilastirmaVerileri.map(
                                  (veri) => veri.haberSkoru
                                ),
                                type: 'scatter',
                                mode: 'lines+markers',
                                name: 'Haber Skoru',
                                yaxis: 'y2',
                                line: {
                                  color: '#16a34a',
                                  width: 2
                                },
                                connectgaps: false
                              },
                              {
                                x: karsilastirmaVerileri.map(
                                  (veri) => veri.tarih
                                ),
                                y: karsilastirmaVerileri.map(
                                  (veri) => veri.yorumSkoru
                                ),
                                type: 'scatter',
                                mode: 'lines+markers',
                                name: 'Yorum Skoru',
                                yaxis: 'y2',
                                line: {
                                  color: '#ea580c',
                                  width: 2
                                },
                                connectgaps: false
                              }
                            ]}
                            layout={{
                              title: {
                                text: `${seciliHisse} Fiyat ve Duygu Analizi`
                              },
                              xaxis: {
                                title: { text: 'Tarih' },
                                type: 'date'
                              },
                              yaxis: {
                                title: { text: 'Fiyat (TL)' },
                                side: 'left'
                              },
                              yaxis2: {
                                title: { text: 'Duygu Skoru' },
                                overlaying: 'y',
                                side: 'right',
                                range: [-1, 1],
                                showgrid: false,
                                zeroline: true
                              },
                              legend: {
                                orientation: 'h',
                                y: -0.2
                              },
                              hovermode: 'x unified',
                              autosize: true,
                              margin: {
                                l: 70,
                                r: 70,
                                t: 60,
                                b: 100
                              }
                            }}
                            useResizeHandler={true}
                            style={{
                              width: '100%',
                              height: '450px'
                            }}
                            config={{
                              responsive: true,
                              displaylogo: false
                            }}
                          />

                          <p style={{ fontSize: '14px', color: '#6b7280' }}>
                            Fiyat hareketleri ile duygu skorları arasındaki
                            ilişki, tek başına neden-sonuç ilişkisi göstermez.
                          </p>
                        </>
                      )}
                  </div>

                  <div>
                    <h2>Duygu Dağılımı</h2>

                    {dagilimYukleniyor && (
                      <p>Duygu dağılımı yükleniyor...</p>
                    )}

                    {dagilimHata && (
                      <p style={{ color: 'red' }}>{dagilimHata}</p>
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

                              <p>Toplam içerik: {toplam}</p>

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
                                      hole: 0.5,
                                      marker: {
                                        colors: [
                                          '#16a34a',
                                          '#dc2626',
                                          '#9ca3af'
                                        ]
                                      },
                                      textinfo: 'percent',
                                      hovertemplate:
                                        '%{label}: %{value} adet (%{percent})<extra></extra>',
                                      sort: false
                                    }
                                  ]}
                                  layout={{
                                    autosize: true,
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

                  <div>
                    <h2>Haber ve Yorumlar</h2>

                    {icerikYukleniyor && (
                      <p>Haber ve yorumlar yükleniyor...</p>
                    )}

                    {icerikHata && (
                      <p style={{ color: 'red' }}>{icerikHata}</p>
                    )}

                    {!icerikYukleniyor &&
                      !icerikHata &&
                      icerikler.length === 0 && (
                        <p>Bu aralıkta haber veya yorum bulunamadı.</p>
                      )}

                    {!icerikYukleniyor &&
                      !icerikHata &&
                      icerikler.length > 0 && (
                        <div>
                          <p>Gösterilen içerik sayısı: {icerikler.length}</p>

                          {icerikler.map((icerik) => (
                            <div
                              key={icerik.id}
                              style={{
                                border: '1px solid #d1d5db',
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
                                        ? '#16a34a'
                                        : icerik.label === 'negative'
                                          ? '#dc2626'
                                          : '#6b7280'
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
                                Skor: {icerik.score.toFixed(4)}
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
                      )}
                  </div>

                </>
              )}

              {aktifSekme === 'tahmin' && (

                <div>
                  <h2>Yapay Zekâ Tahminleri</h2>

                  {tahminYukleniyor && (
                    <p>Tahminler yükleniyor...</p>
                  )}

                  {tahminHata && (
                    <p style={{ color: 'red' }}>{tahminHata}</p>
                  )}

                  {!tahminYukleniyor && tahmin && tahmin.symbol === seciliHisse && (
                    <div>
                      <p>Son işlem günü: {tahmin.son_islem_gunu}</p>
                      <p>Bir sonraki işlem günü için tahminler:</p>

                      {tahmin.tahminler.map((model) => (
                        <div key={model.model}>
                          <h3>{model.model}</h3>

                          <p>
                            Tahmin edilen yön:{' '}
                            <strong
                              style={{
                                color: model.yon === 'Yükseliş'
                                  ? 'green'
                                  : 'red',
                              }}
                            >
                              {model.yon}
                            </strong>
                          </p>

                          <p>
                            Tahmin olasılığı: %
                            {(model.olasilik * 100).toFixed(2)}
                          </p>
                        </div>
                      ))}

                      <p style={{ color: '#b45309' }}>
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
                    <p style={{ color: 'red' }}>{performansHata}</p>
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
                                %{(model.accuracy * 100).toFixed(2)}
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
                            <p style={{ fontSize: '14px', color: '#6b7280' }}>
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
                                        title="Tüm tahminler içinde doğru tahminlerin oranıdır."
                                        style={{ cursor: 'help', color: '#64748b' }}
                                      >
                                        ⓘ
                                      </span>
                                    </th>

                                    <th>
                                      Kesinlik (Precision){' '}
                                      <span
                                        title="Yükseliş olarak tahmin edilen örneklerin ne kadarının gerçekten yükseliş olduğunu gösterir."
                                        style={{ cursor: 'help', color: '#64748b' }}
                                      >
                                        ⓘ
                                      </span>
                                    </th>

                                    <th>
                                      Duyarlılık (Recall){' '}
                                      <span
                                        title="Gerçekleşen yükselişlerin ne kadarının model tarafından doğru tespit edildiğini gösterir."
                                        style={{ cursor: 'help', color: '#64748b' }}
                                      >
                                        ⓘ
                                      </span>
                                    </th>

                                    <th>
                                      F1 Skoru{' '}
                                      <span
                                        title="Kesinlik ve duyarlılık değerlerinin harmonik ortalamasıdır."
                                        style={{ cursor: 'help', color: '#64748b' }}
                                      >
                                        ⓘ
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
                                        %{(model.accuracy * 100).toFixed(2)}
                                      </td>

                                      <td>
                                        %{(model.precision * 100).toFixed(2)}
                                      </td>

                                      <td>
                                        %{(model.recall * 100).toFixed(2)}
                                      </td>

                                      <td>
                                        %{(model.f1 * 100).toFixed(2)}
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
                                  marker: { color: '#2563eb' }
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
                                  marker: { color: '#16a34a' }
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
                                  marker: { color: '#ea580c' }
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
                                  marker: { color: '#9333ea' }
                                }
                              ]}
                              layout={{
                                title: {
                                  text: `${seciliHisse} Model Performansı Karşılaştırması`
                                },
                                barmode: 'group',
                                xaxis: {
                                  title: { text: 'Modeller' },
                                  automargin: true
                                },
                                yaxis: {
                                  title: { text: 'Performans (%)' },
                                  range: [0, 100],
                                  ticksuffix: '%'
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
                                        backgroundColor: '#dcfce7',
                                        color: '#166534'
                                      }}>
                                        <strong>{karisiklikMatrisi.tn}</strong>
                                        <p>Doğru pozitif (TN)</p>
                                      </td>

                                      <td style={{
                                        backgroundColor: '#fee2e2',
                                        color: '#991b1b'
                                      }}>
                                        <strong>{karisiklikMatrisi.fp}</strong>
                                        <p>Yanlış pozitif (FP)</p>
                                      </td>
                                    </tr>

                                    <tr>
                                      <th>Gerçek: Yükseliş</th>

                                      <td style={{
                                        backgroundColor: '#fee2e2',
                                        color: '#991b1b'
                                      }}>
                                        <strong>{karisiklikMatrisi.fn}</strong>
                                        <p>Yanlış negatif (FN)</p>
                                      </td>

                                      <td style={{
                                        backgroundColor: '#dcfce7',
                                        color: '#166534'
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
                                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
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
                                <p style={{ color: 'red' }}>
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
                                          x: testTahminleri.dates,
                                          y: testTahminleri.actual,
                                          type: 'scatter',
                                          mode: 'lines+markers',
                                          name: 'Gerçekleşen yön',
                                          line: {
                                            color: '#2563eb',
                                            shape: 'hv',
                                            width: 2
                                          }
                                        },
                                        {
                                          x: testTahminleri.dates,
                                          y: testTahminleri.predictions[
                                            seciliGrafikModeli
                                          ],
                                          type: 'scatter',
                                          mode: 'lines+markers',
                                          name: 'Tahmin edilen yön',
                                          line: {
                                            color: '#ea580c',
                                            shape: 'hv',
                                            dash: 'dash',
                                            width: 2
                                          }
                                        }
                                      ]}
                                      layout={{
                                        title: {
                                          text: `${seciliHisse} - ${seciliGrafikModeli}`
                                        },
                                        xaxis: {
                                          title: { text: 'Tahmine esas işlem günü' },
                                          type: 'date'
                                        },
                                        yaxis: {
                                          tickvals: [0, 1],
                                          ticktext: ['Yükseliş yok', 'Yükseliş'],
                                          range: [-0.2, 1.2],
                                          fixedrange: true
                                        },
                                        hovermode: 'x unified',
                                        legend: {
                                          orientation: 'h',
                                          y: -0.25
                                        },
                                        autosize: true,
                                        margin: {
                                          l: 110,
                                          r: 30,
                                          t: 60,
                                          b: 100
                                        }
                                      }}
                                      useResizeHandler={true}
                                      style={{ width: '100%', height: '400px' }}
                                      config={{
                                        responsive: true,
                                        displaylogo: false
                                      }}
                                    />

                                    <p style={{
                                      fontSize: '14px',
                                      color: '#6b7280'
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

                        <p style={{ fontSize: '14px', color: '#6b7280' }}>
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
                <table>
                  <thead>
                    <tr>
                      <th>Tarih</th>
                      <th>Kapanis Fiyati (TL)</th>
                      <th>Islem Hacmi (Adet)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fiyatlar.map((fiyat) => (
                      <tr key={fiyat.date}>
                        <td>{fiyat.date}</td>
                        <td>{fiyat.close}</td>
                        <td>{fiyat.volume}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

        </>
      )}

    </div>
  )
}


export default App
