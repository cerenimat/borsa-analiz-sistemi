# Ana sayfa (karşılama ekranı ve piyasa özeti)

**Sorumlu:** Elisar Dibek

Siteyi açan kullanıcının ilk gördüğü sayfa. Kullanıcı hesabı ya da oturum yoktur; "giriş ekranı"
burada *karşılama ekranı* anlamındadır. Bir hisse seçilince Sümeyye'nin hisse analiz sayfası açılır;
üst menüdeki **Ana Sayfa** düğmesi seçimi temizleyip buraya döner.

## Bölümler

| Bölüm | Ne gösterir |
|---|---|
| Gökyüzü sahnesi | İstanbul saatine göre şafak, gündüz, akşam ya da gece; finans silueti (Ataşehir ve Levent), Boğaziçi Köprüsü |
| Seans rozeti | Piyasa açık/kapalı ve açılışa ya da kapanışa kalan süre (hafta içi 10:00–18:10) |
| Hisse arama | Sembol ya da şirket adıyla arama (Türkçe harf duyarlı), klavyeyle seçim, popüler hisseler |
| Piyasa havası paneli | Son kapanış gününün yükselen/düşen oranı, haber duygusu ve son 10 işlem günü |
| Arka plan grafiği | BIST 50 hisselerinin eşit ağırlıklı ortalaması, son 60 işlem günü (mum ve kapanış çizgisi) |
| Hisse bandı | 50 hissenin son kapanışı ve günlük değişimi (kayan bant) |
| Piyasa özeti | Veri seti sayıları; en çok yükselen, düşen ve işlem gören 5'er hisse (son 20 günün mini grafiğiyle) |
| Yapay zekâ ne diyor? | Son 7 işlem gününde haberleri en olumlu, en olumsuz ve en çok konuşulan hisseler (BERTurk) |

Gökyüzündeki bulut ve yağmur da piyasa havasına göre değişir: olumlu günde açık, karışık günde
parçalı bulutlu, olumsuz günde kapalı ve yağmurlu.

## Veri: `GET /ana-sayfa`

Tek istekte bütün sayfanın verisini döner (~0,1 sn).

| Alan | İçerik |
|---|---|
| `son_islem_gunu`, `yukselen`, `dusen` | Son kapanış günü ve o gün yükselen/düşen hisse sayısı |
| `gecmis` | Son 10 işlem gününün yükselen/düşen sayıları |
| `duygu` | Son günün BERTurk haber ortalaması ve son 20 günün ortalamasına göre farkı |
| `hava` | `acik` / `parcali` / `kapali` (ekranda Olumlu / Karışık / Olumsuz) |
| `hisseler` | Her hisse: kapanış, günlük değişim (%), TL işlem hacmi, son 20 kapanış |
| `ortalama` | BIST 50 eşit ağırlıklı ortalamasının son 60 günlük mumları (% değişim) |
| `istatistik` | Hisse, içerik ve BERTurk puanı sayısı, fiyat verisinin başladığı gün |
| `haber_duygusu` | Son 7 işlem günü, hisse başına haber duygusu ve haber sayısı |

## Hesaplama kuralları

### Piyasa havası

İki sinyal birleştirilir (`web/main.py` → `piyasa_havasi()`):

- **Fiyat:** Hisselerin en az %60'ı yükseldiyse olumlu, en fazla %40'ı yükseldiyse olumsuz, arası nötr.
- **Haber duygusu:** Günün BERTurk haber ortalaması, son 20 işlem gününün ortalamasından en az 0,10
  yüksekse olumlu, en az 0,10 düşükse olumsuz, arası nötr. O gün haber yoksa yalnızca fiyata bakılır.

En az bir sinyal olumlu ve hiçbiri olumsuz değilse **Olumlu**; en az biri olumsuz ve hiçbiri olumlu
değilse **Olumsuz**; sinyaller çelişiyorsa ya da ikisi de nötrse **Karışık**.

Duygu, mutlak değeriyle değil son 20 günle kıyaslanarak kullanılır: günlük haber ortalamaları çoğu gün
pozitif tarafta kaldığı için sabit bir eşik neredeyse her günü "olumlu" gösterirdi.

Panelde fark sözle de yazılır: ±0,05'ten küçükse "normal düzeyde", ±0,05–0,10 arası "normalin biraz
üstünde/altında", ±0,10 ve üstü "normalden belirgin olumlu/olumsuz".

### BIST 50 ortalaması (arka plan grafiği)

Her hissenin açılış, en yüksek, en düşük ve kapanış fiyatı, 60 günlük dönemin ilk günündeki kapanışına
bölünür ve 50 hissenin ortalaması alınır (eşit ağırlık). `adj_close / close` çarpanı bölünme ve
temettü düzeltmesini hesaba katar; böylece bölünme günlerinde sahte düşüş görünmez. Gerçek XU050
endeksi piyasa değeriyle ağırlıklıdır; bu grafik onun yerine geçmez, piyasanın genel yönünü gösterir.

### Yapay zekâ ne diyor?

Haberlerin olduğu son günden geriye 7 işlem günü alınır. Her hisse için haber ve şirket KAP
bildirimlerinin BERTurk puanları, haber sayısıyla ağırlıklı ortalanır (`daily_sentiment` görünümü;
yorumlar ve borsa duyuruları dahil değildir). "En olumlu" ve "en olumsuz" listelerine en az 3 haberi
olan hisseler girer. Bu bir **tahmin değil**, haberlerin tonunun ölçümüdür. Model tahminleri ana
sayfada gösterilmez; hisse analiz sayfasındaki "Yapay Zekâ Tahminleri" sekmesindedir (ekip kararı).

## Koyu tema

`koyu-tema.css` bütün sitenin renklerini değiştirir; Sümeyye'nin `App.css` ve `App.jsx` dosyalarına
dokunmaz, aynı sınıfları `.uygulama` ön ekiyle üstten ezer. Kaldırmak için `GirisEkrani.jsx`'teki
import satırını silmek yeter. Palet dosyanın başında yazılıdır.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `GirisEkrani.jsx` | Karşılama ekranı: veriyi çeker, saati takip eder, bölümleri birleştirir |
| `Gokyuzu.jsx`, `temalar.js`, `gokyuzu.css` | Gökyüzü sahnesi, saate göre renkler, bulut ve yağmur |
| `IstanbulSiluet.jsx` | Şehir silueti (üretilmiş SVG) |
| `OrtalamaGrafigi.jsx` | Arka plandaki BIST 50 ortalama mumları |
| `seans.js` | İstanbul saati ve seans durumu |
| `HisseArama.jsx`, `HisseBandi.jsx`, `PiyasaHavasi.jsx` | Arama, kayan bant, piyasa havası paneli |
| `PiyasaOzeti.jsx`, `YapayZekaOzeti.jsx`, `ozet.css` | Piyasa özeti ve BERTurk kartları |
| `giris.css` | Karşılama ekranı yerleşimi |
| `koyu-tema.css` | Site geneli koyu tema |

## Testler

- `python tests\test_ana_sayfa.py`: piyasa havası kuralı (10 durum, eşik sınırları dahil), BIST 50
  ortalaması (bölünme ve eksik gün dahil) ve 7 günlük haber duygusu (pencere, yorum ve borsa duyurusu
  hariç tutma). Gerçek veritabanına dokunmaz.
- Ekran uyumu: 9 ekran boyutu (360 px telefondan 1920 px masaüstüne) × 4 saat durumu tarayıcıda
  denendi; yana kayma, taşma ya da üst üste binme yok.

## Bilinen sınırlılıklar

- Resmî tatiller ve yarım günler seans rozetinde ayrıca gösterilmez.
- Veriler canlı değildir; her iş günü 19:00'daki otomatik güncellemeyle yenilenir.
- Hafta sonu yayımlanan haberler pazartesi kapanışından sonra işlem gününe atanır.
