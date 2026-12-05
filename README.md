Yapay Zekâ Destekli Borsa ve Finansal Piyasa Analiz Sistemi
BIST 50 hisseleri için fiyat verisini, Türkçe haber ve yatırımcı yorumlarından üretilen duygu skorlarını ve makine öğrenmesi tahminlerini tek bir web arayüzünde bir araya getiren sistem.
Doğuş Üniversitesi Yazılım Mühendisliği bitirme projesi · Danışman: Dr. Öğr. Üyesi Büşra Can
> Bu sistem deneysel bir akademik çalışmadır. Sunulan bilgiler yatırım tavsiyesi değildir. Veriler kayıtlı veri setinden gelir, canlı piyasa akışı değildir.
Ne yapar?
Veri toplama: BIST 50 hisselerinin 01.01.2023'ten bugüne günlük fiyatlarını yfinance'ten çeker, temizler ve ortak bir SQLite veritabanına yazar.
Duygu analizi: KAP bildirimleri, Google Haberler başlıkları, YouTube yorumları ve Hisse.net forum gönderilerini toplar. Görüş taşımayan metinleri ayıklar, kalanları kendi verimizle ince ayarlanan BERTurk modeliyle −1 ile +1 arasında puanlar.
Tahmin: Fiyat ve duygu özelliklerinden ertesi işlem gününün yönünü (yükseliş / düşüş) Lojistik Regresyon ve Random Forest ile tahmin eder, çoğunluk sınıfı modeliyle karşılaştırır.
Web arayüzü: FastAPI servisi ve React arayüzü; fiyat, teknik gösterge, duygu ve tahmin sonuçlarını hisse bazında gösterir.
Ekip
Modül	Sorumlu	Klasör	Belge
Veri toplama ve hazırlama	Elisar Dibek	`data_collection/`	README
Haber ve duygu analizi	Ceren İmat	`sentiment/`	README
Makine öğrenmesi ve tahmin	Nazlıcan Doğan	`forecasting/`	README
Web arayüzü ve entegrasyon	Sümeyye Cömert	`web/`	README
Klasör yapısı
```
borsa-analiz-sistemi/
├── config/             BIST 50 hisse listesi (sembol, şirket adı, KAP kimliği)
├── data_collection/    Fiyat toplama, temizleme, ortak veritabanı şeması
├── sentiment/          Haber/yorum toplayıcıları, filtreleme, BERTurk modeli, puanlama
├── forecasting/        Özellik çıkarma, modeller, eğitim, tahmin
├── web/                FastAPI backend (main.py) ve React arayüzü (frontend/)
├── tests/              Birim testleri
├── data/               Veritabanı ve model dosyaları (Git'e girmez)
└── models/             Eğitilmiş tahmin modelleri (Git'e girmez)
```
Ortak veritabanı `data/borsa.db` dosyasıdır. Tüm modüller bu dosyayı okur ve yazar. Veritabanı, duygu modeli (~440 MB) ve eğitilmiş modeller Git'e eklenmez; ekip içinde ayrıca paylaşılır.
Kurulum
Gerekenler: Python 3.12, Node.js LTS, Git.
macOS / Linux
```bash
git clone https://github.com/cerenimat/borsa-analiz-sistemi.git
cd borsa-analiz-sistemi
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```
Windows (PowerShell)
```powershell
git clone https://github.com/cerenimat/borsa-analiz-sistemi.git
cd borsa-analiz-sistemi
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```
Veritabanı
Ekipte paylaşılan güncel `borsa.db` dosyasını `data/` klasörüne koyun (klasör yoksa oluşturun). Veritabanını sıfırdan kurmak için data_collection/README.md dosyasına bakın.
Çalıştırma
Komutlar proje kökünden ve sanal ortam etkinken çalıştırılır.
Web arayüzü
İki ayrı terminal açın.
```bash
# 1. terminal: backend
python -m uvicorn web.main:app --host 127.0.0.1 --port 8000
```
```bash
# 2. terminal: frontend
cd web/frontend
npm ci
npm run dev
```
Arayüz: http://localhost:5173 · API belgeleri: http://127.0.0.1:8000/docs
Windows'ta PowerShell betik kısıtlaması varsa `npm` yerine `npm.cmd` kullanın.
Verileri güncelleme
Adım	Komut	Not
Fiyatlar	`python data_collection/update.py`	Son 7 günü yeniden çeker; temettüde hisseyi baştan çeker
Haber ve yorumlar	`python sentiment/update_sentiment.py`	Duygu modelinin kurulu olduğu makinede çalışır (~20 dk)
Puanları aktarma	`python sentiment/merge_sources.py data/updates/<dosya>.db --target data/borsa.db`	Önceki adımın çıktısı
Tahmin modelleri	`python -m forecasting.train --all`	50 hisse için yeniden eğitir
Duygu modelinin paketleri ayrıca kurulur: `pip install -r sentiment/requirements-model.txt`. Ayrıntılar için sentiment/README.md.
Testler
```bash
python -m unittest tests/test_forecasting.py -v
python tests/test_update.py
python tests/test_trading_dates.py
```
Kullanılan teknolojiler
Alan	Teknoloji

Veri	Python, pandas, yfinance, SQLite
Toplama	requests, BeautifulSoup, YouTube Data API v3
Duygu analizi	PyTorch, Transformers, BERTurk (`dbmdz/bert-base-turkish-cased`)
Tahmin	scikit-learn (Lojistik Regresyon, Random Forest)
Web	FastAPI, Uvicorn, React, Vite, Plotly.js
Veri ve gizlilik
Haberlerden yalnızca başlık, kaynak, tarih ve bağlantı saklanır; haber metinleri indirilmez.
Yorum ve forum gönderilerinde kullanıcı adı, kanal, imza ve profil bilgisi saklanmaz.
Tüm toplayıcılar istekler arasında bekler; Hisse.net'te robots.txt kurallarına uyulur.
API anahtarları `.env` dosyasında tutulur ve Git'e eklenmez (bkz. `.env.example`).
