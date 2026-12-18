# Best Brands Enerji (BESTE) — Manuel KAP Bildirim Yönetimi

Best Brands Grup Enerji Yatırım A.Ş. (`BESTE`) web sitesindeki tüm KAP bildirimleri tek bir merkezi, statik JSON dosyasından yönetilir. Harici veritabanı, cron görevi, sunucu API’si veya sayfa açılışında otomatik veri çekme isteği bulunmaz.

---

## 1. Merkezi Veri Dosyası

- **Veri kaynağı:** `src/data/kapDisclosures.json`
- **Okuma ve sayfalama katmanı:** `src/data/kapDisclosures.ts`
- **Build doğrulama betiği:** `scripts/validate-kap.mjs`

Aynı dosya hem **Ana Sayfa → Yatırımcı İlişkileri** bölümünü (en güncel 6 bildirim + son dönem finansal/faaliyet raporu bağlantıları) hem de **`/kap-bildirimleri/`** arşiv sayfasını (12 kartlık sayfalama, 4 sütun × 3 satır) besler. Dosya Vite build çıktısına doğrudan dahil edilir ve Git tarafından takip edilir.

---

## 2. Yeni KAP Bildirimi Nasıl Eklenir?

Yeni bir bildirim yayımlandığında yalnızca `src/data/kapDisclosures.json` dosyasındaki `items` dizisine yeni bir kayıt eklemeniz yeterlidir. Sıralama (tarih ve saat bazında yeniden eskiye) ve sayfalama otomatik düzenlenir.

### Örnek Yeni Kayıt

```json
{
  "id": 1715000,
  "title": "Özel Durum Açıklaması (Genel)",
  "summary": "Yeni Güneş Enerjisi Santrali Yatırımına İlişkin Açıklama",
  "publishedDate": "20.12.2026",
  "publishedTime": "18:05:12",
  "publishedAt": "20.12.2026 18:05:12",
  "url": "https://kap.org.tr/tr/Bildirim/1715000",
  "category": "Özel Durum Açıklaması",
  "disclosureClass": "ODA",
  "year": null,
  "period": null,
  "periodLabel": null
}
```

### Alan Açıklamaları

- **`id`** *(zorunlu, benzersiz)*: Resmî KAP bildirim numarası (pozitif tam sayı).
- **`title`** *(zorunlu)*: Resmî KAP bildirim başlığı.
- **`summary`** *(isteğe bağlı metin)*: Resmî KAP özet metni (yoksa `""`).
- **`publishedAt`** *(zorunlu)*: `"GG.AA.YYYY SS:DD:SS"` formatında gerçek yayın tarihi ve saati.
- **`publishedDate` / `publishedTime`** *(isteğe bağlı)*: Yazılırsa `publishedAt` ile birebir uyumlu olmalıdır.
- **`url`** *(zorunlu)*: `https://kap.org.tr/tr/Bildirim/<id>` biçiminde bildirim numarasıyla eşleşen resmî KAP bağlantısı.
- **`year` / `period` / `periodLabel`** *(isteğe bağlı)*: Finansal ve faaliyet raporları için yıl (`2026`), dönem (`1`–`4`) ve dönem etiketi (`"3 Aylık"`, `"6 Aylık"`, `"9 Aylık"`, `"Yıllık"`), diğer bildirimlerde `null`.
- **`coverKey`** *(isteğe bağlı)*: `"01"`–`"08"` aralığında (`public/assets/document-covers/01.webp`–`08.webp`). Boş bırakıldığında mevcut kartların kapaklarını değiştirmeden ardışık/satır içi tekrar oluşturmayan deterministik bir kapak otomatik seçilir. İstenirse sabit bir kapak numarası da yazılabilir.

---

## 3. Build Aşamasında Otomatik Doğrulama

`npm run build` komutu, TypeScript ve Vite derlemesinden önce `scripts/validate-kap.mjs` doğrulamasını otomatik çalıştırır (ayrıca tek başına `npm run validate:kap` ile de çalıştırılabilir):

- Geçersiz JSON yapısını,
- Eksik zorunlu alanları (`id`, `title`, `publishedAt`, `url`),
- Mükerrer KAP bildirim numaralarını,
- Geçersiz takvim tarihi veya saat formatını,
- `id` ile uyuşmayan KAP URL’lerini,
- Geçersiz `coverKey` / `year` / `period` değerlerini

derleme aşamasında tespit ederek hatalı yayını engeller.
