# Web Arayüzü ve Backend Entegrasyon Modülü

Bu modül, Yapay Zekâ Destekli Borsa ve Finansal Piyasa Analiz Sistemi'nin kullanıcı arayüzünü, REST API hizmetlerini, finansal görselleştirmelerini ve diğer proje modülleriyle entegrasyonunu kapsamaktadır.

## 1. Modülün Sorumlulukları

- React tabanlı kullanıcı arayüzünün geliştirilmesi
- FastAPI üzerinden REST API hizmetlerinin sunulması
- SQLite veritabanına salt okunur erişim
- Finansal verilerin görselleştirilmesi
- Duygu analizi sonuçlarının kullanıcıya sunulması
- Makine öğrenmesi tahminlerinin arayüze entegrasyonu
- Model performansının görselleştirilmesi
- Fonksiyonel testler ve entegrasyon testleri
- API performans ölçümleri

Veri toplama, duygu analizi modelinin geliştirilmesi ve makine öğrenmesi modellerinin eğitilmesi ilgili proje modüllerinin sorumluluğundadır.

## 2. Kullanılan Teknolojiler

| Teknoloji | Kullanım amacı |
|---|---|
| Python 3.12 | Backend geliştirme |
| FastAPI | REST API hizmetleri |
| Uvicorn | API sunucusu |
| SQLite | Kayıtlı verilere erişim |
| React | Kullanıcı arayüzü |
| Vite | Geliştirme ve derleme ortamı |
| Plotly.js | Etkileşimli grafikler |
| Git ve GitHub | Sürüm kontrolü |

## 3. Dosya Yapısı

```text
web/
├── README.md
├── main.py
├── teknik_gostergeler.py
└── frontend/
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── App.css
        ├── index.css
        └── components/
            ├── HisseSecimi.jsx
            ├── TarihFiltresi.jsx
            ├── PiyasaDuyguOzeti.jsx
            ├── FinansalOzet.jsx
            ├── FiyatGrafigi.jsx
            └── HacimGrafigi.jsx
```

## 4. Kurulum ve Çalıştırma

Python 3.12, Node.js LTS ve Git gereklidir.

Aşağıdaki komutlar Windows PowerShell ortamı için hazırlanmıştır.

### 4.1. Python ortamının hazırlanması

Projenin ana dizininde:

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 4.2. Veritabanı ve model dosyaları

Ekip tarafından sağlanan yetkili SQLite veritabanı kopyası `data/borsa.db` konumuna yerleştirilmelidir.

Gerekirse `data` klasörü oluşturulmalıdır.

Tahmin işlemleri için ilgili makine öğrenmesi modülü ve eğitilmiş model dosyaları gereklidir.

Web modülü veritabanına salt okunur olarak erişir. Veritabanı Git deposuna eklenmemelidir. Güvenilmeyen joblib dosyaları yüklenmemelidir.

Veri toplama ve duygu analizi modüllerinin kullanımı için ilgili dokümantasyonlara başvurulmalıdır:

- [Veri toplama modülü](../data_collection/README.md)
- [Duygu analizi modülü](../sentiment/README.md)

Web arayüzünün çalışması için BERTurk modelinin yeniden eğitilmesi veya mevcut duygu skorlarının yeniden hesaplanması gerekmez.

### 4.3. Backend'in başlatılması

Proje ana dizininde:

```powershell
.\.venv\Scripts\python.exe -m uvicorn web.main:app --host 127.0.0.1 --port 8000
```

API adresi: http://127.0.0.1:8000

Swagger dokümantasyonu: http://127.0.0.1:8000/docs

### 4.4. Frontend'in başlatılması

Yeni bir terminalde:

```powershell
cd web/frontend
npm.cmd ci
npm.cmd run dev
```

Arayüz adresi: http://localhost:5173

Backend çalışır durumda kalmalıdır.

### 4.5. Üretim derlemesi

Frontend dizininde:

```powershell
npm.cmd run build
npm.cmd run preview
```

Yerel önizleme adresi: http://localhost:4173

Vite preview yerel üretim derlemesinin kontrol edilmesi içindir. Gerçek bir üretim dağıtım sunucusu değildir.

## 5. Kullanıcı Arayüzü Özellikleri

### Ana sayfa

- BIST 50 hisse listesi ve hisse arama
- Son kayıtlı işlem gününe ait piyasa duygu özeti
- Haber ve yorum duygu skorlarının ayrı gösterimi
- Duygu verisi bulunan ve bulunmayan hisselerin gösterimi

### Genel bakış

- Tarih aralığı filtreleme
- Hazır tarih aralığı seçenekleri
- Kapanış fiyatı grafiği
- İşlem hacmi grafiği
- Ortak zaman ekseni ve senkronize yakınlaştırma
- MA20, MA50 ve RSI14 göstergeleri
- Dönemsel getiri
- En yüksek ve en düşük kapanış fiyatı
- Ortalama işlem hacmi
- Günlük volatilite
- Son kayıtlı işlem günü ve başarılı veri güncelleme zamanı

### Duygu analizi

- Günlük haber duygu skorları
- Günlük yorum duygu skorları
- Fiyat ve duygu skorlarının zaman ekseninde karşılaştırılması
- Pozitif, negatif ve nötr içerik dağılımları
- Haber ve yorum listeleri
- Kaynak ve yayın tarihi bilgileri
- Haberlerin orijinal kaynak bağlantıları

### Tahmin ve model performansı

- Lojistik Regresyon ve Random Forest yön tahminleri
- Tahmin olasılıkları
- Çoğunluk sınıfı temel modeliyle karşılaştırma
- Accuracy, Precision, Recall ve F1 skorları
- Karmaşıklık matrisi
- Gerçekleşen ve tahmin edilen yönlerin ısı haritasıyla karşılaştırılması

### Hakkında

- Projenin amacı
- Veri kaynakları
- Analiz yöntemleri
- Kullanılan modeller
- Sistem sınırlılıkları
- Yatırım tavsiyesi uyarısı

## 6. API Uç Noktaları

| Metot | Endpoint | Açıklama |
|---|---|---|
| GET | /hisseler | Hisse listesi |
| GET | /piyasa-duygu-ozeti | Piyasa duygu özeti |
| GET | /fiyat/{sembol} | Fiyat, hacim ve teknik göstergeler |
| GET | /veri-durumu/{sembol} | Veri güncelliği |
| GET | /duygu/{sembol} | Günlük duygu skorları |
| GET | /icerikler/{sembol} | Haber ve yorum içerikleri |
| GET | /duygu-dagilimi/{sembol} | Duygu sınıfı dağılımları |
| GET | /tahmin/{sembol} | Model tahminleri |
| GET | /model-performansi/{sembol} | Model değerlendirme sonuçları |
| GET | /test-tahminleri/{sembol} | Test dönemindeki tahminler |

Fiyat sorgularında `start/end`, duygu analizi ve içerik sorgularında `baslangic/bitis` tarih parametreleri kullanılır.

Tarihler YYYY-MM-DD biçimindedir. Hisse sembolleri THYAO, ASELS gibi uzantısız biçimde kullanılır.

Tahmin işlemleri arayüzde seçilen geçmiş tarih aralığından bağımsızdır.

## 7. Finansal Hesaplamalar ve Veri Gösterimi

Finansal grafiklerde kapanış fiyatı kullanılır.

Dönemsel getiri, seçilen dönemin ilk ve son kapanış fiyatları üzerinden hesaplanır. En yüksek ve en düşük fiyat göstergeleri kapanış fiyatlarını ifade eder.

Günlük volatilite, günlük getirilerin örneklem standart sapması üzerinden hesaplanır ve yıllıklandırılmaz.

MA20 ve MA50 basit hareketli ortalamalardır. RSI14 hesaplamasında Wilder yöntemi kullanılır.

Teknik göstergeler hesaplanırken seçilen tarih aralığından önceki mevcut fiyat geçmişi de değerlendirilir. Böylece tarih filtresinin değiştirilmesi aynı işlem gününe ait gösterge değerlerini değiştirmez.

Yetersiz veri durumunda hesaplanamayan göstergeler için kullanıcı bilgilendirilir.

Duygu analizi sonuçlarında NULL değer içerik bulunmadığını, sıfır ise ölçülmüş sıfır duygu skorunu ifade eder. Eksik duygu verileri nötr skor olarak gösterilmez.

Duygu skorları ile fiyat hareketlerinin birlikte gösterilmesi nedensellik kanıtı değildir.

## 8. Hata Yönetimi

- Geçersiz tarih aralıkları kontrol edilir.
- Veri bulunmayan dönemlerde kullanıcı bilgilendirilir.
- Uygun durumlarda son kayıtlı verileri görüntüleme seçeneği sunulur.
- API hataları ve yüklenme durumları arayüzde gösterilir.
- Son kayıtlı işlem günü ile veri güncelleme zamanı ayrı bilgiler olarak sunulur.
- Kayıtlı veriler canlı piyasa verisi olarak gösterilmez.

## 9. Test Sonuçları

### 9.1. Fonksiyonel testler

4 Aralık 2026 tarihinde final düzenlemeleri sonrasında gerçekleştirilen manuel kontroller:

| Test grubu | Başarılı / Toplam |
|---|---:|
| Fiyat ve hacim grafiği senkronizasyonu | 7/7 |
| Veri bulunamadığında son kayıtlı verilere erişim | 4/4 |
| Veri güncelliği bilgisi | 3/3 |
| Ana sayfa ve filtreler | 7/7 |
| Genel bakış | 5/5 |
| Duygu analizi | 8/8 |
| Tahmin ve model performansı | 8/8 |
| Genel kontroller | 2/2 |
| Toplam | 44/44 |

Başarısız veya doğrulanmamış manuel test senaryosu bulunmamaktadır. Bu sonuç, belirtilen 44 senaryonun kapsamıyla sınırlıdır.

Final düzenlemeleri öncesindeki 4fbcb07 kontrol noktasında ayrıca 98/98 fonksiyonel kontrol başarılı olmuştur.

### 9.2. Tek kullanıcı API performansı

Yerel ortamda sıralı olarak gerçekleştirilen final ölçümleri:

| API uç noktası | HTTP | Süre (ms) |
|---|---:|---:|
| /hisseler | 200 | 17 |
| /piyasa-duygu-ozeti | 200 | 150 |
| /fiyat/THYAO | 200 | 110 |
| /duygu/THYAO | 200 | 133 |
| /icerikler/THYAO | 200 | 253 |
| /duygu-dagilimi/THYAO | 200 | 31 |
| /tahmin/THYAO | 200 | 479 |
| /model-performansi/THYAO | 200 | 13 |
| /test-tahminleri/THYAO | 200 | 15 |

- Başarılı HTTP yanıtı: 9/9
- İki saniyelik hedefi karşılayan istek: 9/9
- Ortalama yanıt süresi: 133,4 ms
- Maksimum yanıt süresi: 479 ms

### 9.3. Eş zamanlı kullanıcı simülasyonu

Beş simüle kullanıcı için THYAO, ASELS, AKBNK, BIMAS ve SISE hisselerine yönelik yedişer API isteği paralel olarak gönderilmiştir.

| Ölçüm | Sonuç |
|---|---:|
| Simüle edilen kullanıcı | 5 |
| Toplam istek | 35 |
| Başarılı HTTP yanıtı | 35/35 |
| İki saniyelik hedefi karşılayan | 30/35 |
| Ortalama yanıt süresi | 1086,6 ms |
| Maksimum yanıt süresi | 2680,4 ms |

İki saniyelik hedefi aşan istekler:

| Hisse | Tahmin API süresi (ms) |
|---|---:|
| THYAO | 2184,7 |
| ASELS | 2150,0 |
| AKBNK | 2650,1 |
| BIMAS | 2180,1 |
| SISE | 2680,4 |

Eş zamanlı yük altında bütün API istekleri başarıyla yanıtlanmıştır. Ancak beş tahmin isteği performans hedefini aşmıştır.

Bu test gerçek tarayıcı kullanıcıları yerine paralel HTTP istekleriyle gerçekleştirilmiştir. Performans kaybı olmadan eş zamanlı çalışma gereksinimi tamamen doğrulanmamıştır.

Tek seferlik ölçümler kesin performans optimizasyonu kanıtı olarak değerlendirilmemelidir.

### 9.4. API içerik ve gizlilik kontrolleri

THYAO için döndürülen 50 içerik üzerinde yapılan örneklem kontrolü:

| Kontrol | Sonuç |
|---|---:|
| HTTP durumu | 200 |
| Toplam içerik | 50 |
| Haber sayısı | 20 |
| Yorum sayısı | 30 |
| Maksimum metin uzunluğu | 300 karakter |
| Karakter sınırını aşan metin | 0 |
| Bağlantısı bulunan yorum | 0 |
| Bağlantısı bulunmayan haber | 0 |

API yanıtında kullanıcı adı ve profil bilgisi için ayrı alanlar bulunmamaktadır.

UTF-8 ile okunan örnek Türkçe haber başlığı doğru görüntülenmiştir.

Bu kontrol, haberlerin tamamında tam metin paylaşımının engellendiğini, serbest metinlerde kişisel veri bulunmadığını veya veri toplama aşamasındaki bütün gizlilik koşullarının karşılandığını kanıtlamaz.

### 9.5. Tarayıcı ve üretim derlemesi

Final düzenlemelerinden önce Chrome ve Edge tarayıcılarında yapılan yedişer kontrol başarılı olmuştur. Firefox uyumluluğu doğrulanmamıştır.

4 Aralık 2026 tarihinde final üretim derlemesi başarıyla tamamlanmıştır.

| Ölçüm | Sonuç |
|---|---|
| Vite sürümü | 8.3.8 |
| Derleme süresi | 2,46 saniye |
| İşlenen modül sayısı | 27 |
| HTML boyutu | 0,45 kB |
| CSS boyutu | 11,74 kB |
| JavaScript boyutu | 4964,96 kB |
| JavaScript gzip boyutu | 1513,58 kB |
| Derleme sonucu | Başarılı |
| Üretim önizleme testleri | 7/7 başarılı |

Üretim önizlemesinde ana sayfa, hisse seçimi, fiyat ve hacim grafikleri, tarih filtresi, duygu analizi, tahmin ve model performansı ile Hakkında sayfası başarıyla kontrol edilmiştir.

JavaScript paketinin 500 kB uyarı sınırını aşması nedeniyle Vite paket boyutu uyarısı vermiştir. Bu uyarı derlemeyi engellememektedir. Paket boyutunun azaltılması gelecekteki performans iyileştirmeleri kapsamında değerlendirilebilir.

Üç saniyelik ekran hazır olma hedefi kesin olarak doğrulanmamıştır.

## 10. Açık Kaynak Bağımlılıkları ve Lisanslar

Aşağıdaki sürüm ve lisans bilgileri yerel geliştirme ortamındaki kurulu paketlerin metadata bilgilerinden alınmıştır.

### Backend ve ilgili Python bağımlılıkları

| Kütüphane | Sürüm | Lisans |
|---|---|---|
| FastAPI | 0.165.0 | MIT |
| Uvicorn | 0.54.0 | Yerel metadata bilgisi bulunamadı; kurulu sürümün lisansı ayrıca doğrulanmalıdır. |
| pandas | 3.1.1 | BSD-3-Clause |
| NumPy | 2.5.4 | BSD-3-Clause AND 0BSD AND MIT AND Zlib AND CC0-1.0 |
| scikit-learn | 1.9.1 | BSD-3-Clause |
| joblib | 1.6.0 | BSD-3-Clause |

### Frontend bağımlılıkları

| Kütüphane | Sürüm | Lisans |
|---|---|---|
| plotly.js | 4.3.0 | MIT |
| react | 19.3.1 | MIT |
| react-dom | 19.3.1 | MIT |
| react-plotly.js | 4.1.0 | MIT |
| @eslint/js | 10.0.1 | MIT |
| @types/react | 19.3.0 | MIT |
| @types/react-dom | 19.3.0 | MIT |
| @vitejs/plugin-react | 6.3.0 | MIT |
| eslint | 10.15.0 | MIT |
| eslint-plugin-react-hooks | 7.1.1 | MIT |
| eslint-plugin-react-refresh | 0.5.8 | MIT |
| globals | 17.14.0 | MIT |
| vite | 8.3.8 | MIT |

Python, Python Software Foundation lisansı kapsamında sunulur. SQLite kamu malı olarak dağıtılır.

Bu liste web modülünün başlıca bağımlılıklarını kapsar. Tüm geçişli bağımlılıkları, veri toplama modülünün bağımlılıklarını ve duygu analizi modelinin lisans koşullarını kapsamaz.

Kütüphane lisansları veri kaynaklarının yeniden dağıtım izni yerine geçmez. Projenin kendi kaynak kodu lisansı ekip tarafından ayrıca belirlenmelidir.

## 11. Veri Kullanımı ve Gizlilik

Web modülü diğer proje modülleri tarafından hazırlanmış kayıtlı verileri kullanır.

Haber içerikleri sınırlı metin, başlık, kaynak ve bağlantı bilgileriyle gösterilir. Yorumların bağlantıları API yanıtında paylaşılmaz.

Veri kaynaklarının kullanım şartları, telif hakları ve kişisel veri yükümlülükleri ayrıca geçerlidir.

Veri toplama aşamasındaki gizlilik koşulları ve kaynakların kullanım izinleri ilgili modüller kapsamında ekip tarafından değerlendirilmelidir.

## 12. Bilinen Sınırlılıklar

- Sistem canlı piyasa verisi sunmaz.
- Analizler kayıtlı verilerle sınırlıdır.
- Haber ve yorum yoğunluğu hisseye ve tarihe göre değişebilir.
- Duygu analizi ve makine öğrenmesi modelleri hatalı sonuçlar üretebilir.
- Eş zamanlı yük altında tahmin yanıt süreleri artabilir.
- Firefox uyumluluğu henüz doğrulanmamıştır.
- Geçmiş performans gelecekteki performansı garanti etmez.

## 13. Kod İncelemesi Sonrası Düzenlemeler

### 13.1. Veritabanı Bağlantı Yönetimi

Ekip içi kod incelemesi sonucunda SQLite bağlantı yönetimi iyileştirilmiştir.

- Veritabanı bağlantıları `veritabani_baglantisi()` isimli ortak yardımcı fonksiyonda birleştirilmiştir.
- Veritabanı URI oluşturma yöntemi standartlaştırılmıştır.
- Salt okunur bağlantı özelliği korunmuştur.
- Bağlantıların normal işlem ve hata durumlarında kapatılması `contextmanager` ve `try/finally` yapılarıyla güvence altına alınmıştır.
- SQLite kullanan yedi API endpoint'i ortak bağlantı yapısına geçirilmiştir.

SQL sorgularında, finansal hesaplamalarda, tahmin algoritmalarında ve API yanıt yapılarında değişiklik yapılmamıştır.

### 13.2. Regresyon ve Güvenlik Testleri

Test tarihi: 04.12.2026

| Test paketi | Başarılı | Toplam |
|---|---:|---:|
| API regresyon testi | 10 | 10 |
| Bağlantı kapatma testi | 3 | 3 |
| Salt okunur bağlantı testi | 3 | 3 |
| Veri doğruluğu ve hata senaryoları | 7 | 7 |
| Arayüz regresyon testi | 7 | 7 |
| **Toplam** | **30** | **30** |

Salt okunur bağlantı testi geçici bir SQLite veritabanı üzerinde gerçekleştirilmiştir. Gerçek proje veritabanında yazma işlemi yapılmamıştır.

Sıralı API testlerinde ortalama yanıt süresi 208,5 ms, maksimum yanıt süresi 567 ms olarak ölçülmüştür. On isteğin tamamı 2000 ms hedefini karşılamıştır.

### 13.3. Eş Zamanlı Performans Testleri

Beş kullanıcıyı temsil eden THYAO, ASELS, AKBNK, BIMAS ve SISE hisseleri için kullanıcı başına yedi API isteği olmak üzere toplam 35 istek gönderilmiştir.

| Ölçüm | Düzenleme öncesi | Bariyerli test | Son test |
|---|---:|---:|---:|
| HTTP 200 başarısı | 35/35 | 35/35 | 35/35 |
| 2000 ms hedefi | 30/35 | 25/35 | 34/35 |
| Ortalama süre (ms) | 1086,6 | 1522,6 | 664,4 |
| Maksimum süre (ms) | 2680,4 | 2986,8 | 2097,3 |

Bariyerli testte 35 isteğin aynı anda başlatılması hedeflenmiştir. Son testte ise beş kullanıcı grubu ve kullanıcı başına yedi paralel istek kullanılmıştır.

Bariyerli testte beş tahmin ve beş içerik isteği 2000 ms hedefini aşmıştır. Son testte yalnızca AKBNK tahmin isteği 2097,3 ms ile hedefi aşmıştır.

Test yöntemleri ve çalışma koşulları tamamen aynı olmadığından ölçülen performans farkları doğrudan bağlantı yönetimi değişikliğine bağlanamaz. Testler gerçek tarayıcı kullanıcıları yerine eş zamanlı API isteklerini simüle etmektedir.

### 13.4. Gelecekteki Performans İyileştirmeleri

- Eğitilmiş modellerin bellekte önbelleğe alınmasının değerlendirilmesi.
- Model yükleme ve tahmin sürelerinin ayrı ayrı ölçülmesi.
- İçerik sorgularının ve veritabanı indekslerinin performans açısından incelenmesi.
- Kontrollü ve tekrarlanabilir yük testlerinin gerçekleştirilmesi.

Bu iyileştirmeler ilgili modül sorumlularıyla birlikte değerlendirilecektir. Mevcut düzenleme kapsamında model önbelleklemesi veya SQL sorgu optimizasyonu yapılmamıştır.

## 14. Teslim Öncesi Arayüz Geliştirmeleri ve Son Doğrulamalar (20.12.2026)

### 14.1. Koyu Tema Entegrasyonu

Ana sayfa ile hisse analiz ekranları arasında görsel bütünlük sağlamak amacıyla analiz ekranları koyu temaya uyarlanmıştır.

- Plotly grafikleri için ortak tema yapılandırması oluşturulmuştur.
- Grafik arka planları, eksenler, açıklamalar ve hover bileşenleri koyu temaya uyarlanmıştır.
- Finansal özet, duygu analizi, tahmin ve model performansı bileşenlerinin renkleri güncellenmiştir.
- Mevcut finansal hesaplamalar ve model algoritmaları değiştirilmemiştir.

### 14.2. Mum Grafiği

Fiyat grafiğine çizgi ve mum grafiği arasında geçiş yapma özelliği eklenmiştir.

`GET /fiyat/{sembol}` endpoint'inin fiyat kayıtlarına aşağıdaki alanlar eklenmiştir:

- `open`: Açılış fiyatı
- `high`: En yüksek fiyat
- `low`: En düşük fiyat

Mevcut `close`, `volume`, `date` ve teknik gösterge alanları korunmuştur.

Mum grafiği mevcut Plotly kütüphanesi kullanılarak geliştirilmiştir. Tarih filtreleme, yakınlaştırma, işlem hacmi grafiği ile zaman ekseni senkronizasyonu ve teknik göstergeler korunmuştur.

### 14.3. Mobil Hisse Seçim Menüsü

800 piksel ve altındaki ekran genişliklerinde hisse seçim paneline hamburger menü üzerinden erişim sağlanmıştır.

- Hisse seçiminde menü otomatik olarak kapanmaktadır.
- Menü, kapatma düğmesi veya arka plan üzerinden kapatılabilmektedir.
- Masaüstü görünümündeki mevcut hisse seçim paneli korunmuştur.

Bu geliştirme, küçük ekranlarda hisse seçimini kolaylaştırmaktadır. Tüm cihazlarda kapsamlı mobil uyumluluk doğrulaması yapılmamıştır.

### 14.4. Güncel Veritabanı Entegrasyonu

20.12.2026 tarihinde güncellenen SQLite veritabanı ile entegrasyon kontrolleri gerçekleştirilmiştir.

| Kontrol | Sonuç |
|---|---|
| Hisse sayısı | 50 |
| Son fiyat tarihi | 18.12.2026 |
| Son içerik tarihi | 20.12.2026, 16:54 (UTC+3) |
| Son BERTurk haber duygu tarihi | 18.12.2026 |
| Veritabanı şeması | Uyumlu |

Veritabanına salt okunur bağlantı yaklaşımı korunmuştur. Veritabanı dosyası Git deposuna eklenmemiştir.

### 14.5. Test Sonuçları

| Test kapsamı | Sonuç |
|---|---|
| Koyu tema kontrolleri | 17/17 başarılı |
| Mum grafiği kontrolleri | 10/10 başarılı |
| Hamburger menü kontrolleri | Başarılı |
| Güncel veritabanı ile manuel entegrasyon testleri | 12/12 başarılı |
| API erişim kontrolleri | 11/11 HTTP 200 |
| Python sözdizimi kontrolü | Başarılı |
| Flake8 kontrolü | 0 hata |
| Git diff kontrolü | Başarılı |
| Production build | Başarılı |

Ana sayfadaki SQL sorgusunun biçimlendirilmesi sırasında oluşan hata giderilmiş ve endpoint'in HTTP 200 döndürdüğü doğrulanmıştır.

### 14.6. Bilinen Sınırlılıklar ve Teknik Borçlar

- ESLint kontrolünde App.jsx dosyasında 8, TarihFiltresi.jsx dosyasında 2 olmak üzere toplam 10 mevcut hata bulunmaktadır. Ana dal ile yapılan karşılaştırmada bu hataların son geliştirmelerden önce de bulunduğu belirlenmiştir.
- ESLint kuralları devre dışı bırakılmamıştır.
- Production build başarılıdır. JavaScript paket boyutu nedeniyle Vite tarafından paket boyutu uyarısı verilmektedir.
- Son sürüm için Firefox ve Edge tarayıcılarında kapsamlı uyumluluk testleri gerçekleştirilmemiştir.
- Son arayüz geliştirmeleri kapsamında makine öğrenmesi modelleri yeniden eğitilmemiş ve model algoritmaları değiştirilmemiştir.

Bu sınırlılıklar gelecekteki bakım ve iyileştirme çalışmaları kapsamında değerlendirilebilir.

**Bu proje akademik amaçlarla geliştirilmiştir. Sunulan analiz ve tahminler yatırım tavsiyesi değildir.**