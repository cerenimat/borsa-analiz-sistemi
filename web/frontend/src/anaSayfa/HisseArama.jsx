import { useState } from 'react';

const POPULER = ['THYAO', 'ASELS', 'GARAN', 'TUPRS'];
const sayi = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Türkçe harflere duyarlı küçük harfe çevirme: "İŞ" → "iş" (toLowerCase "i̇ş" yapardı).
const kucult = (metin) => metin.toLocaleLowerCase('tr');

// hisseler: /ana-sayfa'dan gelen liste [{ sembol, ad, kapanis, degisim_yuzde }, ...]
// onSec: bir hisse seçildiğinde çağrılır, örn. onSec('THYAO')
export default function HisseArama({ hisseler, onSec }) {
  const [metin, setMetin] = useState('');
  const [acik, setAcik] = useState(false);
  const [vurgulu, setVurgulu] = useState(0); // klavyeyle seçili satır

  const aranan = kucult(metin.trim());
  const oneriler = aranan
    ? hisseler
        .filter((h) => kucult(h.sembol).includes(aranan) || kucult(h.ad).includes(aranan))
        .slice(0, 5)
    : [];

  function sec(sembol) {
    setMetin(sembol);
    setAcik(false);
    onSec(sembol);
  }

  function tusaBasildi(e) {
    if (!oneriler.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setVurgulu((v) => (v + 1) % oneriler.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setVurgulu((v) => (v - 1 + oneriler.length) % oneriler.length);
    } else if (e.key === 'Escape') {
      setAcik(false);
    }
  }

  function gonder(e) {
    e.preventDefault(); // sayfa yenilenmesin
    if (oneriler.length) sec(oneriler[Math.min(vurgulu, oneriler.length - 1)].sembol);
  }

  return (
    <form role="search" className="hisse-arama" onSubmit={gonder}>
      <label htmlFor="hisse-ara" className="gizli-etiket">Hisse ara</label>
      <div className="arama-kutusu">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          id="hisse-ara"
          type="search"
          autoComplete="off"
          placeholder="Hisse ara: THYAO, Aselsan, Garanti…"
          value={metin}
          onChange={(e) => { setMetin(e.target.value); setAcik(true); setVurgulu(0); }}
          onKeyDown={tusaBasildi}
          aria-autocomplete="list"
          aria-controls="hisse-onerileri"
          aria-expanded={acik && oneriler.length > 0}
        />
        <button type="submit">Analiz et</button>
      </div>

      {acik && oneriler.length > 0 && (
        <ul id="hisse-onerileri" className="oneriler" role="listbox">
          {oneriler.map((h, i) => (
            <li key={h.sembol} role="option" aria-selected={i === vurgulu}>
              <button
                type="button"
                className={i === vurgulu ? 'oneri vurgulu' : 'oneri'}
                onClick={() => sec(h.sembol)}
                onMouseEnter={() => setVurgulu(i)}
              >
                <strong>{h.sembol}</strong>
                <span className="oneri-ad">{h.ad}</span>
                <span className="oneri-fiyat">{sayi.format(h.kapanis)}</span>
                <span className={h.degisim_yuzde >= 0 ? 'oneri-degisim artis' : 'oneri-degisim dusus'}>
                  {h.degisim_yuzde >= 0 ? '▲' : '▼'} %{sayi.format(Math.abs(h.degisim_yuzde))}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="populer">
        Popüler:
        {POPULER.map((s) => (
          <button key={s} type="button" onClick={() => sec(s)}>{s}</button>
        ))}
      </p>
    </form>
  );
}