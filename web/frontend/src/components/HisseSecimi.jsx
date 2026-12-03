import { useState } from 'react';

export default function HisseSecimi({ hisseler, seciliHisse, setSeciliHisse }) {
  const [arama, setArama] = useState('');
  const sorgu = arama.trim().toLocaleLowerCase('tr-TR');
  const liste = hisseler.filter(h => `${h.symbol} ${h.name}`.toLocaleLowerCase('tr-TR').includes(sorgu));
  return <div className="hisse-secimi">
    <button type="button" className={`piyasa-dugmesi ${!seciliHisse ? 'aktif' : ''}`} onClick={() => setSeciliHisse('')}>Piyasa özeti</button>
    <input type="search" aria-label="Hisse ara" placeholder="Hisse veya şirket ara" value={arama} onChange={e => setArama(e.target.value)} />
    <div className="hisse-listesi">
      {liste.map(h => <button type="button" key={h.symbol} aria-pressed={seciliHisse === h.symbol} className={seciliHisse === h.symbol ? 'aktif' : ''} onClick={() => setSeciliHisse(h.symbol)}><strong>{h.symbol}</strong><small>{h.name}</small></button>)}
      {!liste.length && <p>Hisse bulunamadı.</p>}
    </div>
  </div>;
}
