
function FinansalOzet({ finansalOzet }) {
  return (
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
  );
}

export default FinansalOzet;
