export interface PressNewsItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAt?: string;
  summary: string;
  content: string[];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  imageCaption?: string;
  featured: boolean;
  published: boolean;
  sourceUrl?: string;
  sourceLabel?: string;
}

/**
 * Merkezi Basın Odası veri kaynağı.
 * Ana sayfa Basın Odası vitrini, /basin-odasi/ arşivi ve /basin-odasi/:slug/
 * haber detay sayfaları yalnızca bu listeden beslenir.
 * Liste kronolojik olarak yeniden eskiye sıralıdır.
 */
export const PRESS_NEWS: PressNewsItem[] = [
  {
    id: 'gurcistan-50-mw-ges-yatirimi',
    slug: 'gurcistandaki-50-mwlik-ges-yatirimi-bunyemize-katildi',
    title: 'Gürcistan’daki 50 MW’lık GES yatırımı bünyemize katıldı',
    category: 'Best Brands Enerji Haberleri',
    summary:
      'Best Brands Enerji olarak yenilenebilir enerji alanındaki yatırımlarımızı uluslararası ölçekte büyütmeye devam ediyoruz. Gürcistan’daki 50 MW’lık güneş enerjisi santrali yatırımı bünyemize katıldı.',
    content: [
      'Best Brands Enerji olarak sürdürülebilir büyüme stratejimiz doğrultusunda, yenilenebilir enerji alanındaki yatırımlarımızı uluslararası pazarlara taşıyoruz.',
      'Gürcistan’daki 50 MW’lık güneş enerjisi santrali yatırımının bünyemize katılmasıyla birlikte enerji yatırımlarımızın coğrafi çeşitliliğini artırıyor, uluslararası büyüme yolculuğumuzda önemli bir adım daha atıyoruz.',
      'Temiz enerji üretimine katkı sağlama ve sürdürülebilir bir gelecek oluşturma hedefimiz doğrultusunda, yenilenebilir enerji alanındaki yatırım fırsatlarını değerlendirmeye devam ediyoruz.',
    ],
    image: '/press/gurcistan-ges.webp',
    imageAlt: 'Gürcistan’daki güneş enerjisi yatırımını temsil eden görsel',
    imageFit: 'cover',
    imagePosition: '38% 35%',
    imageCaption: 'Temsili görsel',
    featured: true,
    published: true,
  },
  {
    id: 'surkit-holding-kayitli-sermaye-basvurusu',
    slug: 'surkit-holding-kayitli-sermaye-sistemine-gecis-basvurusu',
    title: 'Sürkit Holding A.Ş. Kayıtlı Sermaye Sistemine Geçiş Başvurusu Hakkında',
    category: 'Sürkit Holding Haberleri',
    publishedAt: 'Eylül 2026',
    summary:
      'Best Brands Enerji’nin %71 ortağı Sürkit Holding A.Ş., 16 Eylül 2026 tarihli yönetim kurulu kararı doğrultusunda halka arz amaçlı kayıtlı sermaye sistemine geçiş ve esas sözleşme değişiklikleri için Sermaye Piyasası Kurulu’na başvuruda bulundu.',
    content: [
      'Şirketimizin %71 ortağı konumunda bulunan Sürkit Holding A.Ş. Yönetim Kurulu tarafından alınan 16.09.2026 tarihli karar doğrultusunda halka arz amaçlı olarak Kayıtlı Sermaye Sistemine geçilmesi ve Şirketin Esas Sözleşmesi’nin ilgili maddelerinin tadil edilmesine ilişkin gerekli izin ve onayların alınması amacıyla 16.09.2026 tarihinde Sermaye Piyasası Kurulu nezdinde başvuruda bulunulmuştur.',
      'Söz konusu başvuruya ilişkin önemli nitelikteki gelişmeler kamuoyu ile ayrıca paylaşılacaktır.',
      'Kamuoyuna saygıyla duyurulur.',
    ],
    image: '/press/surkit-holding.svg',
    imageAlt: 'Sürkit Holding logosu',
    imageFit: 'contain',
    featured: false,
    published: true,
    sourceUrl: 'https://www.kap.org.tr/tr/Bildirim/1664179',
    sourceLabel: 'Resmî KAP Bildirimi (16.09.2026)',
  },
  {
    id: 'np-petrol-baku-halka-arz-sureci',
    slug: 'np-petrolun-bakude-halka-arzi-icin-ilk-imza-atildi',
    title: 'NP Petrol’ün Bakü’de halka arzı için ilk imza atıldı',
    category: 'Grup Şirketlerinden',
    publishedAt: 'Temmuz 2026',
    summary:
      'NP Petrol’ün Bakü Menkul Kıymetler Borsası’nda halka arzı için BSE ile Listing Advisory Program danışmanlık anlaşması imzalandı. Bu gelişme, Sürkit Holding’in İstanbul ve Bakü sermaye piyasalarındaki büyüme vizyonunun bir parçası.',
    content: [
      'NP Petrol’ün Bakü Menkul Kıymetler Borsası’nda (BSE) halka arzı için ilk adım atıldı; BSE ile NP Petrol arasında “Listing Advisory Program (LAP)” danışmanlık anlaşması imzalandı.',
      'Best Brands Enerji’nin Borsa İstanbul halka arzının ardından bu gelişme, Sürkit Holding’i hem İstanbul hem Bakü sermaye piyasalarına taşıyan stratejik vizyonun bir parçası oldu.',
    ],
    image: '/press/2026/07/nppetrol-haber.webp',
    imageAlt: 'NP Petrol ve Bakü Menkul Kıymetler Borsası danışmanlık anlaşması toplantısı',
    imageFit: 'cover',
    featured: false,
    published: true,
  },
  {
    id: 'arac-muayene-hizmetlerinde-yeni-is-birligi',
    slug: 'arac-muayene-hizmetlerinde-yeni-is-birligi',
    title: 'Best Brands Enerji’den Araç Muayene Hizmetlerinde Yeni İş Birliği',
    category: 'Best Brands Enerji Haberleri',
    publishedAt: 'Haziran 2026',
    summary:
      'BESTE ve ESBİ Araç Muayene İstasyonları, TURKA ile gerçekleştirilen iş birliği kapsamında 9 ilde toplam 14 araç muayene istasyonunun alt işletmeciliğini üstlenecek.',
    content: [
      'Best Brands Enerji bünyesinde yer alan BESTE Araç Muayene İstasyonları ve ESBİ Araç Muayene İstasyonları, TURKA Araç Muayene İstasyonları ile gerçekleştirilen iş birliği kapsamında 9 ilde toplam 14 araç muayene istasyonunun alt işletmeciliğini üstlenecek.',
      'Şirket, faaliyet göstereceği noktalarda araç muayene süreçlerinin düzenli, güvenilir ve özenli bir hizmet anlayışıyla yürütülmesine katkı sağlamayı hedeflemektedir.',
    ],
    image: '/press/2026/06/BestEsbi-Arac-Muayene-Istasyonlari.webp',
    imageAlt: 'BESTE ve ESBİ Araç Muayene İstasyonları görseli',
    imageFit: 'cover',
    featured: false,
    published: true,
  },
  {
    id: 'ilk-genel-kurul-toplantisi',
    slug: 'ilk-genel-kurul-toplantisi-gerceklestirildi',
    title: 'Best Brands Enerji İlk Genel Kurul Toplantısını Gerçekleştirdi',
    category: 'Best Brands Enerji Haberleri',
    publishedAt: 'Mart 2026',
    summary:
      'Best Brands Enerji, şirketin gelecek dönem hedeflerinin ve büyüme stratejilerinin değerlendirildiği ilk Genel Kurul Toplantısı’nı şirket yönetimi ve paydaşların katılımıyla gerçekleştirdi.',
    content: [
      'Best Brands Enerji, şirketin gelecek dönem hedeflerinin ve büyüme stratejilerinin değerlendirildiği ilk Genel Kurul Toplantısı’nı Limak Eurasia Luxury Hotel’de gerçekleştirdi.',
      'Şirket yönetimi ve paydaşların katılımıyla düzenlenen toplantıda Best Brands Enerji’nin kuruluşundan bugüne kadar gerçekleştirdiği çalışmalar ele alınırken, gelecek döneme ilişkin yatırım planları ve kurumsal hedefler paylaşıldı.',
    ],
    image: '/press/2026/07/54c0e3b3-0bb6-4f6a-b0d7-59c1d4b650ff-1280x1152.jpg',
    imageAlt: 'Best Brands Enerji İlk Genel Kurul Toplantısı katılımcıları',
    imageFit: 'cover',
    featured: false,
    published: true,
    sourceUrl: 'https://www.kap.org.tr/tr/Bildirim/1575558',
    sourceLabel: 'Resmî KAP Genel Kurul Bildirimi',
  },
  {
    id: 'borsa-istanbul-gong-toreni',
    slug: 'borsa-istanbulda-gong-best-brands-enerji-icin-caldi',
    title: 'Borsa İstanbul’da gong Best Brands Grup Enerji Yatırım A.Ş. için çaldı!',
    category: 'Best Brands Enerji Haberleri',
    publishedAt: 'Şubat 2026',
    summary:
      'Best Brands Grup Enerji, halka arz sürecini başarıyla tamamlayarak 11 Şubat 2026 itibarıyla BESTE koduyla Borsa İstanbul Ana Pazar’da işlem görmeye başladı.',
    content: [
      'Şirketimiz Best Brands Grup Enerji, halka arz sürecini başarıyla tamamlayarak 11 Şubat 2026 itibarıyla BESTE koduyla Borsa İstanbul Ana Pazar’da işlem görmeye başlamıştır.',
      'Bu önemli adım ile birlikte; şeffaflık, sürdürülebilirlik ve kurumsal büyüme hedeflerimiz doğrultusunda yatırımlarımıza hız kesmeden devam edeceğiz. Temiz ve çevre dostu enerji üretimiyle ülkemize ve geleceğe değer katmayı sürdüreceğiz.',
    ],
    image: '/press/2026/02/daa59344-9472-4e23-877b-ffab361aa58e-1280x854.jpg',
    imageAlt: 'Best Brands Enerji Borsa İstanbul gong töreni',
    imageFit: 'cover',
    featured: false,
    published: true,
  },
];

export function getPublishedPressNews(): PressNewsItem[] {
  return PRESS_NEWS.filter((item) => item.published);
}

export function getPressNewsBySlug(slug: string): PressNewsItem | undefined {
  return getPublishedPressNews().find((item) => item.slug === slug);
}

export function getPressDetailUrl(slug: string): string {
  return `/basin-odasi/${slug}/`;
}

export function getHomepagePressSelection(): {
  featured: PressNewsItem;
  recent: PressNewsItem[];
} {
  const published = getPublishedPressNews();
  const featured = published.find((item) => item.featured) ?? published[0];
  const recent = published.filter((item) => item.id !== featured.id).slice(0, 3);
  return { featured, recent };
}

export function getRelatedPressNews(currentSlug: string, limit = 3): PressNewsItem[] {
  return getPublishedPressNews()
    .filter((item) => item.slug !== currentSlug)
    .slice(0, limit);
}
