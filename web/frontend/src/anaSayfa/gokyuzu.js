// Borsa İstanbul pay piyasası seans saatleri (günün dakikası olarak).
const ACILIS = 10 * 60;          // 10:00
const KAPANIS = 18 * 60 + 10;    // 18:10 (kapanış seansı dahil)
const SAFAK = 7 * 60;            // 07:00
const AKSAM = 17 * 60;           // 17:00

const GUNLER = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Kullanıcı hangi ülkede olursa olsun İstanbul saatini döndürür.
// gun: 0 = Pazartesi … 6 = Pazar, dakika: günün kaçıncı dakikası.
export function istanbulSaati(tarih = new Date()) {
  const parcalar = {};
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Istanbul',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
    .formatToParts(tarih)
    .forEach((p) => { parcalar[p.type] = p.value; });

  return {
    gun: GUNLER.indexOf(parcalar.weekday),
    dakika: Number(parcalar.hour) * 60 + Number(parcalar.minute),
  };
}

// 135 dakika → "2 sa 15 dk", 2 gün sonrası → "2 gün 4 sa"
export function sureYaz(dakika) {
  const gun = Math.floor(dakika / 1440);
  const saat = Math.floor((dakika % 1440) / 60);
  const dk = dakika % 60;
  if (gun > 0) return `${gun} gün ${saat} sa`;
  if (saat > 0) return dk > 0 ? `${saat} sa ${dk} dk` : `${saat} sa`;
  return `${dk} dk`;
}

// Gökyüzü durumu ve rozet yazısı: 'safak' | 'gunduz' | 'aksam' | 'gece'
export function seansDurumu(gun, dakika) {
  const haftaIci = gun < 5;

  if (haftaIci && dakika >= SAFAK && dakika < ACILIS) {
    return { ad: 'safak', yazi: `Seans öncesi · açılışa ${sureYaz(ACILIS - dakika)}` };
  }
  if (haftaIci && dakika >= ACILIS && dakika < AKSAM) {
    return { ad: 'gunduz', yazi: `Piyasa açık · kapanışa ${sureYaz(KAPANIS - dakika)}` };
  }
  if (haftaIci && dakika >= AKSAM && dakika < KAPANIS) {
    return { ad: 'aksam', yazi: `Kapanışa ${sureYaz(KAPANIS - dakika)}` };
  }

  // Gece: bir sonraki açılışa kaç gün var?
  let gunSonra;
  if (haftaIci && dakika < ACILIS) gunSonra = 0;   // hafta içi sabaha karşı
  else if (gun <= 3) gunSonra = 1;                 // Pzt–Per akşamı → ertesi gün
  else gunSonra = 7 - gun;                         // Cuma, Cmt, Paz → Pazartesi

  const kalan = gunSonra * 1440 - dakika + ACILIS;
  return { ad: 'gece', yazi: `Piyasa kapalı · açılışa ${sureYaz(kalan)}` };
}