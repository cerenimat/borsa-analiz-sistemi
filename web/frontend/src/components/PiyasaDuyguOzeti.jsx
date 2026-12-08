
function PiyasaDuyguOzeti({
  piyasaOzeti,
  piyasaOzetiYukleniyor,
  piyasaOzetiHata,
  toplamHisseSayisi,
  duyguVerisiOlanHisseSayisi,
  duyguVerisiOlmayanHisseSayisi,
  duyguSkoruRengi,
  setSeciliHisse,
  setAktifSekme
}) {
  return (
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
  );
}

export default PiyasaDuyguOzeti;
