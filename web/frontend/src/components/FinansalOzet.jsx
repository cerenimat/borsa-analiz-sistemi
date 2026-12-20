const tl = (x) => x.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const yuzde = (x) => `${x < 0 ? '−' : ''}%${tl(Math.abs(x))}`;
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
                    ? '#00D06C'
                    : finansalOzet.donemGetirisi < 0
                      ? '#f87171'
                      : 'inherit'
            }}
          >
            {finansalOzet.donemGetirisi !== null
              ? yuzde(finansalOzet.donemGetirisi)
              : 'Yetersiz veri'}
          </strong>
        </div>

        <div className="finansal-kart">
          <span>En Yüksek Kapanış</span>
          <strong>
            {tl(finansalOzet.enYuksekFiyat)} TL
          </strong>
        </div>

        <div className="finansal-kart">
          <span>En Düşük Kapanış</span>
          <strong>
            {tl(finansalOzet.enDusukFiyat)} TL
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
              ? yuzde(finansalOzet.volatilite)
              : 'Yetersiz veri'}
          </strong>
        </div>

      </div>
    </section>
  );
}

export default FinansalOzet;
