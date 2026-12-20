// Giriş ekranının altında yavaşça kayan hisse bandı.
// hisseler: /ana-sayfa'dan gelen liste [{ sembol, kapanis, degisim_yuzde }, ...]
const sayi = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function BantOgesi({ h }) {
  const artis = h.degisim_yuzde >= 0;
  return (
    <span className="bant-ogesi">
      <strong>{h.sembol}</strong>
      <span>{sayi.format(h.kapanis)}</span>
      <span className={artis ? 'artis' : 'dusus'}>
        {artis ? '▲' : '▼'} %{sayi.format(Math.abs(h.degisim_yuzde))}
      </span>
    </span>
  );
}

export default function HisseBandi({ hisseler }) {
  if (!hisseler.length) return null;
  return (
    <div className="hisse-bandi" aria-label="BIST 50 son kapanış fiyatları">
      {/* Liste iki kez yazılıyor: ilk kopya kayıp bitince ikincisi tam onun yerine geliyor, bant kesintisiz dönüyor. */}
      <div className="bant-akisi">
        {hisseler.map((h) => <BantOgesi key={h.sembol} h={h} />)}
        <span aria-hidden="true" className="bant-kopya">
          {hisseler.map((h) => <BantOgesi key={h.sembol} h={h} />)}
        </span>
      </div>
    </div>
  );
}