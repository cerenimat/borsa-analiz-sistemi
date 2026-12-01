
import { useEffect, useState } from 'react'
import Plot from 'react-plotly.js'
import './App.css';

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



  return (
    <div>
      <h1>Borsa Analiz Sistemi</h1>

      <p>
        Yapay zeka destekli borsa ve finansal piyasa analiz sistemi
      </p>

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
              }}
              useResizeHandler={true}
              style={{ width: '100%', height: '450px' }}
              config={{
                responsive: true,
                displaylogo: false,
              }}
            />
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

    </div>
  )
}


export default App
