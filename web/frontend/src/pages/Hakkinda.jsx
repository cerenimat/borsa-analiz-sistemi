function Hakkinda() {
  return (
    <section className="hakkinda-sayfasi">
      <h2>Hakkında ve Sınırlılıklar</h2>

      <section className="hakkinda-bolumu">
        <h3>Projenin Amacı</h3>
        <p>
          Yapay Zekâ Destekli Borsa ve Finansal Piyasa Analiz
          Sistemi, finansal piyasa verilerini, haber ve yatırımcı
          yorumlarını ve makine öğrenmesi modellerini bir araya
          getiren akademik bir analiz sistemidir.
        </p>
        <p>
          Sistem, kullanıcıların geçmiş fiyat hareketlerini
          incelemesini, piyasa duyarlılığını değerlendirmesini
          ve model tahminlerini karşılaştırmasını amaçlamaktadır.
        </p>
      </section>

      <section className="hakkinda-bolumu">
        <h3>Veri Kaynakları</h3>
        <p>
          Sistem, BIST 50 hisselerine ait günlük finansal verileri,
          finansal haberleri, KAP bildirimlerini ve yatırımcı
          yorumlarını kullanmaktadır.
        </p>
        <p>
          Veriler yerel SQLite veritabanında saklanmakta ve
          belirli aralıklarla güncellenmektedir.
          Sistem gerçek zamanlı veri akışı sunmamaktadır.
        </p>
      </section>

      <section className="hakkinda-bolumu">
        <h3>Finansal Analiz Yöntemleri</h3>
        <p>
          Geçmiş kapanış fiyatları ve işlem hacimleri
          etkileşimli grafiklerle sunulmaktadır.
        </p>
        <p>
          Seçilen tarih aralığı için dönem getirisi,
          en yüksek ve en düşük kapanış fiyatı,
          ortalama işlem hacmi ve günlük getiri
          volatilitesi hesaplanmaktadır.
        </p>
      </section>

      <section className="hakkinda-bolumu">
        <h3>Duygu Analizi Yöntemi</h3>
        <p>
          Türkçe finansal haberlerin ve yatırımcı yorumlarının
          duygu analizinde BERTurk modeli kullanılmaktadır.
          İçerikler olumlu, olumsuz veya nötr olarak
          sınıflandırılmaktadır.
        </p>
        <p>
          Duygu skorları -1 ile +1 arasında değişmektedir.
          Haberler ve yatırımcı yorumları için günlük
          ortalama skorlar ayrı ayrı gösterilmektedir.
        </p>
        <p>
          İçerik bulunmayan günler nötr olarak
          değerlendirilmemektedir.
        </p>
      </section>

      <section className="hakkinda-bolumu">
        <h3>Makine Öğrenmesi Modelleri</h3>
        <p>
          Bir sonraki işlem günündeki fiyat yönünü tahmin etmek
          için finansal göstergeler ve duygu skorları
          kullanılmaktadır.
        </p>

        <ul>
          <li>
            <strong>Lojistik Regresyon:</strong> Girdi
            özelliklerinden hareketle fiyatın yükselme
            olasılığını tahmin eden sınıflandırma modelidir.
          </li>
          <li>
            <strong>Random Forest:</strong> Birden fazla karar
            ağacının sonuçlarını birleştirerek sınıflandırma
            yapan makine öğrenmesi modelidir.
          </li>
          <li>
            <strong>Çoğunluk Sınıfı:</strong> Eğitim verisinde
            en sık görülen sınıfı tahmin eden ve diğer
            modellerin başarısını değerlendirmek için
            kullanılan temel karşılaştırma yöntemidir.
          </li>
        </ul>

        <p>
          Modeller fiyatın kesin değerini değil, bir sonraki
          işlem gününde yükseliş olup olmayacağını tahmin eder.
        </p>
      </section>

      <section className="hakkinda-bolumu">
        <h3>Model Değerlendirmesi</h3>
        <p>
          Modellerin performansı doğruluk, kesinlik,
          duyarlılık, F1 skoru ve karışıklık matrisi
          kullanılarak değerlendirilmektedir.
        </p>
        <p>
          Model sonuçları çoğunluk sınıfı temel yöntemiyle
          karşılaştırılmaktadır. Geçmiş test performansı,
          gelecekte aynı başarının elde edileceğini
          garanti etmez.
        </p>
      </section>

      <section className="hakkinda-bolumu">
        <h3>Sistem Sınırlılıkları</h3>

        <ul>
          <li>
            Sistem yalnızca veritabanında bulunan
            hisseleri ve tarih aralıklarını kapsamaktadır.
          </li>
          <li>
            Finansal veriler gerçek zamanlı değildir.
          </li>
          <li>
            Bazı hisseler ve tarihler için yeterli haber
            veya yatırımcı yorumu bulunmayabilir.
          </li>
          <li>
            Duygu analizi modeli ironi, alay, finansal
            jargon ve bağlama bağlı ifadeleri yanlış
            değerlendirebilir.
          </li>
          <li>
            Duygu skorları ile fiyat hareketleri arasındaki
            ilişki tek başına neden-sonuç ilişkisi göstermez.
          </li>
          <li>
            Ekonomik gelişmeler, siyasi olaylar ve beklenmedik
            piyasa koşulları tahmin performansını etkileyebilir.
          </li>
          <li>
            Model tahminleri hatalı olabilir ve çoğunluk
            sınıfı yönteminden daha düşük performans gösterebilir.
          </li>
          <li>
            Sistem portföy yönetimi veya alım satım emri
            iletimi hizmeti sunmamaktadır.
          </li>
        </ul>
      </section>

      <section className="hakkinda-bolumu">
        <h3>Yatırım Uyarısı</h3>
        <p>
          Bu sistem akademik araştırma ve eğitim amacıyla
          geliştirilmiştir. Sunulan analizler, duygu skorları
          ve model tahminleri yatırım tavsiyesi niteliğinde
          değildir. Yatırım kararları yalnızca bu sistemin
          sonuçlarına dayanılarak verilmemelidir.
        </p>
      </section>
    </section>
  );
}

export default Hakkinda;