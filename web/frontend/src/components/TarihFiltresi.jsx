import { useState, useEffect } from 'react';

export function ayOnce(tarih, ay) {
  const [y, m, d] = tarih.split('-').map(Number);
  const hedef = new Date(Date.UTC(y, m - 1 - ay, 1));
  const son = new Date(Date.UTC(hedef.getUTCFullYear(), hedef.getUTCMonth() + 1, 0)).getUTCDate();
  hedef.setUTCDate(Math.min(d, son));
  return hedef.toISOString().slice(0, 10);
}
function gecerli(tarih) {
  if (!tarih) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tarih) || Number(tarih.slice(0,4)) < 1900) return false;
  const d = new Date(tarih + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0,10) === tarih;
}
export default function TarihFiltresi({ baslangicTarihi, setBaslangicTarihi, bitisTarihi, setBitisTarihi, sonIslemGunu }) {
  const [bas, setBas] = useState(baslangicTarihi);
  const [bit, setBit] = useState(bitisTarihi);
  const [hata, setHata] = useState('');
  useEffect(() => { setBas(baslangicTarihi); setBit(bitisTarihi); setHata(''); }, [baslangicTarihi, bitisTarihi]);
  function uygula(b, s) {
    if (!gecerli(b) || !gecerli(s)) { setHata('Geçerli bir tarih giriniz.'); return; }
    if (b && s && b > s) { setHata('Başlangıç tarihi bitiş tarihinden sonra olamaz.'); return; }
    setHata(''); setBas(b); setBit(s); setBaslangicTarihi(b); setBitisTarihi(s);
  }
  return <section className="tarih-filtresi" aria-label="Tarih filtresi">
    <div className="hizli-tarihler">{[[1,'1 Ay'],[3,'3 Ay'],[6,'6 Ay'],[12,'1 Yıl']].map(([ay, ad]) => <button type="button" key={ay} aria-pressed={Boolean(sonIslemGunu && baslangicTarihi === ayOnce(sonIslemGunu, ay) && bitisTarihi === sonIslemGunu)} disabled={!sonIslemGunu} onClick={() => uygula(ayOnce(sonIslemGunu, ay), sonIslemGunu)}>{ad}</button>)}<button type="button" aria-pressed={!baslangicTarihi && !bitisTarihi} onClick={() => uygula('', '')}>Tüm zamanlar</button></div>
    <div className="tarih-girdileri"><label>Başlangıç <input type="date" value={bas} onChange={e => {setBas(e.target.value);setHata('');}} /></label><label>Bitiş <input type="date" value={bit} onChange={e => {setBit(e.target.value);setHata('');}} /></label><button type="button" className="filtre-uygula" onClick={() => uygula(bas,bit)}>Uygula</button><button type="button" onClick={() => uygula('','')}>Temizle</button></div>
    {hata && <p role="alert" className="hata-mesaji">{hata}</p>}
    <small>Uygulanan dönem: {baslangicTarihi || 'İlk kayıt'} – {bitisTarihi || 'Son kayıt'}. Hızlı aralıklar son kayıtlı işlem gününe göredir.</small>
  </section>;
}
