# Yatırımcı İlişkileri

Bölüm iletişim alanının üstündedir. Soldaki tasarım kapağı, şirketin mevcut GES fotoğrafı ve marka öğelerinden HTML/CSS ile oluşturulmuştur; bağlantısı gerçek resmî rapora gider. Kapak, PDF belgesinin özgün ilk sayfası olarak sunulmaz.

## Veri kaynağı

- KAP şirket kodu **BESTE**, üye kimliği `8acae2c49b85f8ce019c0d9c2cc26b56`.
- Sunucu yalnızca bu üyenin resmî KAP sayfasını okur. Sayfanın JSON veri blokları ayrıştırılır; uzak JavaScript çalıştırılmaz. Borsa İstanbul ve başka şirketlerin bildirimleri elenir.
- `/api/kap-disclosures`, en yeni 12 şirket bildirimini döndürür; arayüz ilk altısını gösterir. Son finansal/faaliyet raporu bu listeye sığmasa bile ayrıca korunur.
- Başarılı veri 5 dakika önbellekte tutulur. Eşzamanlı istekler tek kaynak isteğine birleştirilir. Bağlantı hatasında son başarılı kayıtlar ve **asıl kontrol zamanı** korunur, 1 dakika sonra kaynak yeniden denenir.
- Arayüz açılışta, görünür sekmede 5 dakikada bir ve sekmeye dönünce yenilenir. Son kontrol zamanı ve kesinti durumu kullanıcıya gösterilir.
- İlk kesintiye karşı doğrulanmış kaynak kaydı `src/data/kap-snapshot.json` içindedir. Kayıt zamanı gerçek kaynak kontrolünden gelir.
- Duyuru sabitlemesi: `InvestorRelations.tsx` içindeki `pinned`. Şimdiki seçim 13 Kasım 2026 olağanüstü genel kurul bildirimidir; yeni bir duyuru öne çıkarılacağında burası güncellenir.

## Çalıştırma ve yayın

Yerel geliştirme: `npm run dev`. Vite eklentisi API'yi aynı portta çalıştırır. `npm run preview` da API'yi içerir.

Üretim: `npm run build`, ardından `npm start`. Varsayılan `127.0.0.1:4173`; sunucuda `HOST=0.0.0.0` ve `PORT` ortam değişkenleriyle yapılandırılabilir. `server/`, `src/data/kap-snapshot.json`, `package.json` ve `dist/` birlikte tutulmalıdır. Video oynatma/arama için HTTP byte-range desteklenir.

**Sadece dist/ klasörünü statik barındırmaya yüklemek otomatik KAP servisini çalıştırmaz.** Böyle bir kurulumda aynı origin altında `/api/kap-disclosures` için sunucu veya sunucusuz işlev bağlanmalıdır. Arayüz bu durumda son doğrulanmış kayıtları gösterir ve kaynağa erişilemediğini belirtir. Mevcut iş yerel önizlemede tamamlanmıştır; dış ortama dağıtım yapılmamıştır.

KAP'ın web sayfası veri formatı değişirse ayrıştırıcı güncellenmelidir. Bu entegrasyon herkese açık web kaynağını okur; lisanslı KAP veri dağıtım API'si veya erişilebilirlik garantisi değildir.

## Kontroller

`node --test server/kap-service.test.mjs`: şirket filtresi, kaçış karakterleri, yinelenen kayıtlar, tarih sırası, eşzamanlı istekler, önbellek, kesinti/iyileşme ve son raporun listeden düşmemesi.

## Hisse performans şeridi

Yatırımcı İlişkileri bölümünün hemen altında içerikle hizalı, kompakt `StockTicker` kutusu bulunur. `/api/stock-quote` geliştirme, önizleme ve Node üretim sunucularına bağlıdır. Veri kaynağı Yahoo Finance `BESTE.IS` chart JSON servisidir; `query1` başarısızsa `query2` erişim noktasına otomatik geçer. Bu iki adres aynı sağlayıcıya aittir; bağımsız sağlayıcı yedekliliği olarak sunulmaz. Sayfa görünürken 60 saniyede bir yenilenir; sunucu 60 saniyelik önbellek ve eşzamanlı istek birleştirmesi uygular. Her erişim noktası isteği 4 saniyede zaman aşımına uğrar; hata alan adrese 60 saniyelik bekleme uygulanır.

Bu, sıfır gecikmeli borsa verisi değildir. Yahoo'nun Borsa İstanbul verisi **15 dakika gecikmelidir**; şeritte kaynak, gecikme ve gerçek fiyat zamanı görünür. Fiyatın zamanı, API'ye yapılan son isteğin zamanı ile değiştirilmez. Kaynak kesilirse son alınan fiyat “Son alınan veri” etiketiyle korunur; ilk istek başarısızsa fiyat uydurulmaz.

Son doğrulanmış fiyat atomik dosya yazımıyla `.runtime/stock-quote.json` içinde korunur. Sunucu yeniden başlatıldığında iki adres de erişilemezse bu kayıt özgün fiyat ve kontrol zamanlarıyla geri yüklenir. Kaynaktan gelen daha eski tarihli bir fiyat kayıtlı yeni fiyatın üzerine yazılmaz. `.runtime/` klasörüne yazma izni verilmelidir; salt okunur disk, çalışan bellek önbelleğini veya geçerli kaynağın yanıtını bozmaz. Kalıcı önbellek güncel fiyat garantisi değildir; eski verinin tarihi ve kesinti etiketi kullanıcıdan saklanmaz.

Günlük değişim önceki işlem günü kapanışına göredir. Chart API'sinin çok günlük aralık başlangıcını gösteren `chartPreviousClose` değeri bu hesap için kullanılmaz. Kaynak kimliği BESTE.IS/IST/TRY olarak doğrulanır. Kaynak herkese açık, garantisiz bir JSON uç noktasıdır; sıfır gecikmeli veri istendiğinde yetkilendirilmiş bir piyasa veri sağlayıcısı aynı sunucu adaptörüne bağlanmalıdır.

`node --test server/stock-service.test.mjs`: doğru kapanış bazının seçimi, artış/düşüş/sabit yön, kimlik/sayı kontrolü, önbellek, kesinti ve iyileşme.

Kaynak gecikme bilgisi: https://help.yahoo.com/kb/finance/article-exchanges-data-delays-sln2310.html

Resmî kaynaklar:

- https://kap.org.tr/tr/bildirim-sorgu-sonuc?member=8acae2c49b85f8ce019c0d9c2cc26b56
- https://bestbrandsenerji.com/mali-tablolar-faaliyet-raporlari/
- https://kap.org.tr/tr/Bildirim/1689906 — 2026 / 9 aylık finansal rapor
- https://kap.org.tr/tr/Bildirim/1689910 — aynı dönemin faaliyet raporu
- https://kap.org.tr/tr/Bildirim/1683800 — sabit genel kurul duyurusu

## Site tamamlandığında müşteriden istenecek belgeler

- [ ] Kurumsal Sunum PDF’si (`/kurumsal-sunum/`)
- [ ] Riskin Erken Saptanması Komitesi Çalışma Esasları PDF’si (`/risk-komitesi/`)

Dosyalar geldiğinde içeriklerini doğrula, yerel arşive ekle ve ilgili sayfalardan indirilebildiklerini kontrol et.
- [ ] Bağımsız denetim kuruluşunun KGK sicil numarasını müşteriden teyit et.

## Yayın öncesi hatırlatma

Site çalışmaları bitmeye yaklaşınca, son kontrolde ve deploy öncesinde Murat’a aşağıdaki konuları hatırlat. Şimdilik metinleri değiştirme.

- [ ] Gizlilik ve Güvenlik — Şirket adı, alan adı, tarih ve köşeli parantez içindeki taslak ifadeleri müşteriyle doğrula.
- [ ] Çerez Politikası — Tabloları sitede fiilen kullanılan çerezlerle karşılaştır. Şablon notunu ve nihai metni müşteriyle netleştir.
- [ ] KVKK Aydınlatma Metni — Başvurular için açık adresi ve e-posta adresini müşteriden teyit et.

## Son aşama — İletişim formu

- [ ] Yayın öncesinde Murat’a hatırlat. Gerçek e-posta gönderimini müşterinin Web3Forms hesabıyla kur. Mevcut Netlify Forms bağlantısını bu aşamada değiştir, iki servise birden gönderimi önle.
- [ ] Alıcı adresini müşteriyle teyit et. İzinli test gönderimiyle mesajın gelen kutusuna ulaştığını doğrula. Hata durumunda başarı mesajı gösterilmediğini kontrol et.

## GES – Müşteri teknik teyidi beklenen bilgiler

Aşağıdaki başlıklarda resmî raporlar ile eski şirket portföyü arasında kapsam veya değer farkları bulunduğu için mevcut bilgiler keyfî olarak değiştirilmeden korunmuştur; müşteri teknik teyidi sonrasında netleştirilmelidir:

- [ ] **Arazi alanlarındaki parsel kapsamı farklılıkları:** Pazaryeri (`175` vs. Değerleme `164,64` / İzahname `165,64 dönüm`), Yahyalı (`160` vs. Değerleme `189` / İzahname `212,67 dönüm`), Yalvaç (`90` vs. Değerleme `93,05` / İzahname `103,21 dönüm`) ve Tercan (`60` vs. Değerleme 4 parsel `49,08` / İzahname 8 parsel `60,04 dönüm`).
- [ ] **Çelişkili kurulu güç değerleri (DC / AC):** Toplam portföy ve Tercan için Faaliyet Raporu (`50,35 MWp` / Tercan `3,83 MWp`), SPK İzahname (`50,42 MWp / 44,98 MWe`) ve 7 Değerleme Raporu toplamı (`50,58 MWp / 45,00 MWe` / Tercan `4,05 MWp / 3,57 MWe`) arasındaki farklar ile `MWe` bilgisinin gösterimi.
- [ ] **Erzurum ve Erzincan tesislerinin ayrı üretimleri:** Faaliyet raporlarında yalnızca birleşik `ERZ GES` grubu (`2025: 28,86 milyon kWh`) raporlandığından Erzurum (Ocak, Sırlı, Demirkıran) ve Erzincan (Tercan) sahalarının ayrı yıllık gerçekleşen üretimleri.
- [ ] **Çelişkili panel ve inverter sayıları:** Erzurum GES (`49.588` panel / `240` inverter vs. Değerleme 172+173 toplamı `53.812` panel / `265` inverter) ve Tercan GES (`18.370` panel / `92` inverter vs. Değerleme 171 `15.004` panel / `72` inverter).
- [ ] **Doğrulanamayan teknik ekipman bilgileri:** Panel sehpası sayıları (`269`, `1.056`, `814`, `263`, `1.132`, `106`), inşaat başlangıç yılları (`2015`, `2017`, `2018`), Pazaryeri ve Yalvaç’taki "motorlu güneş takip sistemi" ifadeleri ile panel/inverter marka adları (`Trina`, `GTC`, `KACO BLUEPLANET`).
- [ ] **Günlük ve aylık üretim kapasitesi bilgileri:** Pazaryeri, Yahyalı, Yalvaç, Erzurum ve Tatvan detay sayfalarındaki günlük/aylık kWh kapasite değerlerinin teknik teyidi.
