import type {
  HeaderNavItem,
  CorporatePanelData,
  InvestmentsPanelData,
  InvestorRelationsPanelData,
} from '../types/navigation';
import { siteConfig } from '../config/siteConfig';
import { findSolarPlantBySlug } from './solarPlants';
import { getPressNewsBySlug } from './pressNews';

export const headerNavItems: HeaderNavItem[] = [
  {
    id: 'kurumsal',
    label: 'Kurumsal',
    hasDropdown: true,
    panelId: 'kurumsal',
  },
  {
    id: 'yatirimlarimiz',
    label: 'Yatırımlarımız',
    hasDropdown: true,
    panelId: 'yatirimlarimiz',
  },
  {
    id: 'yatirimci-iliskileri',
    label: 'Yatırımcı İlişkileri',
    hasDropdown: true,
    panelId: 'yatirimci-iliskileri',
  },
  {
    id: 'kurumsal-yonetim',
    label: 'Kurumsal Yönetim',
    hasDropdown: true,
    panelId: 'kurumsal-yonetim',
  },
  {
    id: 'basin-odasi',
    label: 'Basın Odası',
    hasDropdown: false,
    url: '/basin-odasi/',
    isExternal: false,
  },
  {
    id: 'iletisim',
    label: 'İletişim',
    hasDropdown: false,
    url: '/iletisim/',
    isExternal: false,
  },
];

export const corporateData: CorporatePanelData = {
  links: [
    {
      id: 'hakkimizda',
      label: 'Hakkımızda',
      url: '/kurumsal/#hakkimizda',
      description: 'Geleceğe değer katan sürdürülebilir enerji vizyonumuz',
      isExternal: false,
    },
    {
      id: 'vizyon',
      label: 'Vizyon',
      url: '/kurumsal/#vizyon',
      description: 'Doğanın gücüyle yenilenebilir yarınlar',
      isExternal: false,
    },
    {
      id: 'yonetim',
      label: 'Yönetim',
      url: '/kurumsal/#yonetim',
      description: 'Deneyimli ve yetkin kurumsal yönetim kadromuz',
      isExternal: false,
    },
    {
      id: 'degerlerimiz',
      label: 'Değerlerimiz',
      url: '/kurumsal/#degerlerimiz',
      description: 'Şeffaflık, çevreye saygı ve kurumsal ilkelerimiz',
      isExternal: false,
    },
    {
      id: 'surdurulebilirlik',
      label: 'Sürdürülebilirlik',
      url: '/kurumsal/#surdurulebilirlik',
      description: 'Geleceğe saygılı ve çevreye duyarlı temiz enerji üretimi',
      isExternal: false,
    },
  ],
  featureCard: {
    tag: 'Kurumsal Vizyon',
    title: 'Doğanın Gücüyle Yenilenebilir Yarınlar',
    description: 'Yenilikçi teknolojiler ve sürdürülebilir yatırımlarla Türkiye’nin enerji dönüşümüne değer katıyoruz.',
    imageSrc: '/assets/corporate-overview.jpg',
    imageAlt: 'Best Brands Enerji Tesisleri Genel Bakış',
    url: '/kurumsal/#vizyon',
  },
};

export const investmentsData: InvestmentsPanelData = {
  cards: [
    {
      id: 'ges',
      title: 'Güneş Enerjisi Santralleri',
      subtitle: 'Güneş Enerjisi Yatırımları',
      description: 'Yenilenebilir enerji üretimine yönelik güneş enerjisi santrali yatırımları.',
      imageSrc: '/assets/investments-solar-erzurum.jpg',
      imageAlt: 'Best Brands Enerji Güneş Enerjisi Santrali Sahası',
      url: '/yatirimlarimiz/gunes-enerjisi-santralleri/',
      isExternal: false,
    },
    {
      id: 'arac-muayene',
      title: 'Araç Muayene İstasyonları',
      subtitle: 'Muayene İstasyonu Yatırımları',
      description: 'Beste & Esbi araç muayene istasyonu yatırımları.',
      imageSrc: '/assets/investments-vehicle-inspection.webp',
      imageAlt: 'Beste & Esbi araç muayene istasyonu görseli',
      url: '/yatirimlarimiz/arac-muayene-istasyonlari/',
      isExternal: false,
    },
  ],
  allInvestmentsLink: {
    id: 'tum-yatirimlarimiz',
    label: 'Tüm Yatırımlarımız',
    url: '/yatirimlarimiz/',
    description: 'Yatırım portföyünü bu sayfada görüntüleyin',
    isExternal: false,
  },
};

export const investorRelationsData: InvestorRelationsPanelData = {
  columns: [
    { id: 'bildirimler', title: 'Bildirimler', links: [
      { id: 'kap-bildirimleri', label: 'KAP Bildirimleri', url: '/kap-bildirimleri/' },
      { id: 'bildirimler-ve-duyurular', label: 'Bildirimler ve Duyurular', url: '/bildirimler-ve-duyurular/' },
    ] },
    { id: 'raporlar-ve-veriler', title: 'Raporlar ve Veriler', links: [
      { id: 'finansal-ve-operasyonel-veriler', label: 'Finansal ve Operasyonel Veriler', url: '/finansal-ve-operasyonel-veriler/' },
      { id: 'mali-tablolar-faaliyet-raporlari', label: 'Mali Tablolar ve Faaliyet Raporları', url: '/yatirimci-iliskileri/' },
      { id: 'halka-arz-ve-yatirim-sureci', label: 'Halka Arz ve Yatırım Süreci', url: '/halka-arz-ve-yatirim-sureci/' },
      { id: 'kurumsal-sunum', label: 'Kurumsal Sunum', url: '/kurumsal-sunum/' },
      { id: 'bilgi-toplumu-hizmetleri', label: 'Bilgi Toplumu Hizmetleri', url: '/bilgi-toplumu-hizmetleri/' },
    ] },
    { id: 'kurumsal-yonetim', title: 'Kurumsal Yönetim', links: [
      { id: 'genel-kurul-bilgilendirme', label: 'Genel Kurul Bilgilendirme', url: '/genel-kurul-bilgilendirme/' },
      { id: 'kar-dagitim-politikasi', label: 'Kâr Dağıtım Politikası', url: '/kar-dagitim-politikasi/' },
      { id: 'kurumsal-yonetim-komitesi', label: 'Kurumsal Yönetim Komitesi Çalışma Esasları', url: '/kurumsal-yonetim-komitesi/' },
      { id: 'denetim-komitesi', label: 'Denetim Komitesi Çalışma Esasları', url: '/denetim-komitesi/' },
      { id: 'risk-komitesi', label: 'Riskin Erken Saptanması Komitesi Çalışma Esasları', url: '/risk-komitesi/' },
      { id: 'sirket-yapisi-ve-temel-belgeler', label: 'Şirket Yapısı ve Temel Belgeler', url: '/sirket-yapisi-ve-temel-belgeler/' },
      { id: 'denetim-ve-hukuki-belgeler', label: 'Denetim ve Hukuki Belgeler', url: '/denetim-ve-hukuki-belgeler/' },
      { id: 'politika-ve-ilkeler', label: 'Politika ve İlkeler', url: '/politika-ve-ilkeler/' },
    ] },
  ],
  footerContact: {
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    linkedinUrl: siteConfig.contact.linkedin,
    instagramUrl: siteConfig.contact.instagram,
  },
};

export type NavSectionId =
  | 'kurumsal'
  | 'yatirimlarimiz'
  | 'yatirimci-iliskileri'
  | 'kurumsal-yonetim'
  | 'basin-odasi'
  | 'iletisim';

const normalizeRoutePath = (url: string): string => {
  const clean = url.split('#')[0].split('?')[0].replace(/\/+$/, '');
  return clean || '/';
};

const corporateGovernancePaths = new Set<string>([
  '/kurumsal-yonetim',
  ...(investorRelationsData.columns
    .find((col) => col.id === 'kurumsal-yonetim')
    ?.links.map((link) => (link.url ? normalizeRoutePath(link.url) : ''))
    .filter(Boolean) ?? []),
]);

const investorRelationsPaths = new Set<string>([
  '/yatirimci-iliskileri',
  '/mali-tablolar-faaliyet-raporlari',
  '/30-09-2025-ve-31-13-2024-31-12-2023-31-12-2022-hesap-donemlerine-iliskin-finansal-tablolar-ve-ozel-bagimsiz-denetci-raporu',
  '/net-kurumsal-gayrimenkul-degerleme-ve-danismanlik-a-s-tarafindan-hazirlanan-degerleme-raporlari',
  ...investorRelationsData.columns
    .filter((col) => col.id !== 'kurumsal-yonetim')
    .flatMap((col) =>
      col.links
        .map((link) => (link.url ? normalizeRoutePath(link.url) : ''))
        .filter(Boolean),
    ),
]);

const safeDecodeSegment = (segment: string): string => {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
};

/** Mevcut sayfa yolunu ilgili üst menü ve footer bölüm kimliğiyle eşleştirir. */
export function getActiveNavSection(pathname: string): NavSectionId | null {
  const path = normalizeRoutePath(pathname);
  const segments = path === '/' ? [] : path.slice(1).split('/');

  if (segments.length === 1 && segments[0] === 'kurumsal') return 'kurumsal';
  if (
    segments[0] === 'yatirimlarimiz' &&
    (segments.length === 1 ||
      (segments.length === 2 &&
        (segments[1] === 'gunes-enerjisi-santralleri' ||
          segments[1] === 'arac-muayene-istasyonlari' ||
          Boolean(findSolarPlantBySlug(segments[1])))))
  ) {
    return 'yatirimlarimiz';
  }
  if (
    segments[0] === 'basin-odasi' &&
    (segments.length === 1 ||
      (segments.length === 2 && Boolean(getPressNewsBySlug(safeDecodeSegment(segments[1])))))
  ) {
    return 'basin-odasi';
  }
  if (segments.length === 1 && segments[0] === 'iletisim') return 'iletisim';
  if (segments.length === 1 && corporateGovernancePaths.has(path)) return 'kurumsal-yonetim';
  if (segments.length === 1 && investorRelationsPaths.has(path)) return 'yatirimci-iliskileri';

  return null;
}
