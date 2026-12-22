/**
 * Best Brands Enerji - Site Genel Yapılandırması
 * Video kaynağı, poster, şirket iletişim bilgileri ve temel yollar
 */

export const siteConfig = {
  companyName: 'Best Brands Enerji',
  companyLegalName: 'Best Brands Grup Enerji Yatırım A.Ş.',
  logo: {
    // Koyu zeminler için beyaz vektörel logo (varsayılan)
    white: '/assets/brand/bestbrands-logo-white.svg',
    whitePng: '/assets/brand/bestbrands-logo-white.png',
    // Açık zeminler için orijinal renkli degrade vektörel logo
    colored: '/assets/brand/bestbrands-logo-colored.svg',
    coloredPng: '/assets/brand/bestbrands-logo-colored.png',
    // İleride kullanım için sloganlı ("Yarının Enerjisi") sürümler
    whiteWithSlogan: '/assets/brand/bestbrands-logo-white-slogan.svg',
    coloredWithSlogan: '/assets/brand/bestbrands-logo-colored-slogan.svg',
    // Yalnızca B amblemi
    emblemColored: '/assets/brand/bestbrands-emblem-colored.svg',
    emblemWhite: '/assets/brand/bestbrands-emblem-white.svg',
    // Browser favicon
    favicon: '/favicon.svg',
    faviconIco: '/favicon.ico',
    // Geriye dönük uyumluluk için varsayılan src ve boyutlar
    src: '/assets/brand/bestbrands-logo-white.svg',
    alt: 'Best Brands Energy Group',
    width: 204,
    height: 82,
  },
  hero: {
    videoSrc: '/assets/bestbrands-hero-v10.mp4',
    posterSrc: '/assets/bestbrands-hero-v7-poster.webp',
    accessibleTitle: 'Best Brands Enerji - Yenilenebilir Enerji ve Geleceğin Altyapı Yatırımları',
    playbackSettings: {
      muted: true,
      playsInline: true,
      autoPlay: true,
      loop: true,
    },
  },
  contact: {
    phone: '+90 216 606 40 71',
    phoneRaw: '+902166064071',
    email: 'info@bestbrandsenerji.com',
    address: 'Rüzgarlıbahçe Mahallesi Şehit Topçu Yzb. Sinan EROĞLU Caddesi No:6 / -2, Kavacık / Beykoz / İstanbul',
    linkedin: 'https://www.linkedin.com/company/best-brands-energy-group/',
    instagram: 'https://www.instagram.com/bestbrandsenerji/',
  },
  officialSiteUrl: 'https://bestbrandsenerji.com',
};
