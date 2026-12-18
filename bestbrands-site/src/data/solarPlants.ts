import type { LocationItem } from '../components/NetworkMap/NetworkMap';

export interface SolarPlant extends LocationItem {
  type: 'solar';
  mediaBase: string;
  legacyIds?: string[];
  location: string;
  productionLabel: string;
  productionValue: string;
  productionNote?: string;
  overviewSummary: string;
  metaDescription: string;
  specs: {
    daily?: string;
    monthly?: string;
    racks: string;
    panels: string;
    inverters: string;
    construction: string;
    commissioned: string;
    commissionedLabel?: string;
    technology?: string;
  };
}

// Merkezi GES veri kaynağı:
// - Kurulu güçler: 2026 9 Aylık Faaliyet Raporu (s. 11)
// - 2025 gerçekleşen üretimler: 2025 Yıllık Faaliyet Raporu (s. 27)
// - Koordinatlar ve doğrulanmış panel verileri: Net Kurumsal Değerleme Raporları (Özel 2025-167..173)
// - Müşteri teknik teyidi bekleyen alanlar (parsel kapsamı, grup dışı çelişkili ekipman/kapasite verileri) korunmuştur.
export const solarPlants: SolarPlant[] = [
  {
    id: 'pazaryeri-ges',
    mediaBase: 'pazaryeri-ges',
    name: 'Pazaryeri GES',
    lat: 40.0004,
    lon: 29.9635,
    type: 'solar',
    dx: 34,
    dy: -20,
    province: 'Bilecik',
    location: 'Fıranlar ve Ahmetler köyleri, Pazaryeri / Bilecik',
    areaDönüm: 175,
    rawCapacityMWp: 10.10631,
    productionLabel: '2025 yılı elektrik üretimi',
    productionValue: '14,87 milyon kWh',
    overviewSummary:
      'Fıranlar ve Ahmetler köyleri, Pazaryeri / Bilecik bölgesindeki Pazaryeri GES, 175 dönümlük bir sahaya kuruludur. 2025 yılı gerçekleşen elektrik üretimi 14,87 milyon kWh’dir.',
    metaDescription:
      'Bilecik Pazaryeri GES: 10,11 MWp kurulu güç, 175 dönüm saha ve 2025 yılı 14,87 milyon kWh elektrik üretimi.',
    specs: {
      daily: '70.000',
      monthly: '1.800.000',
      racks: '269',
      panels: '38.137',
      inverters: '225',
      construction: '2017',
      commissioned: '2018',
      technology:
        'Tesisteki motorlu güneş takip sistemi, panelleri güneşe doğru yönlendirir. Panel açısı yaz ve kış koşullarına göre ayarlanabilir.',
    },
  },
  {
    id: 'yahyali-ges',
    mediaBase: 'yahyali-ges',
    name: 'Yahyalı GES',
    lat: 38.0161,
    lon: 35.5439,
    type: 'solar',
    province: 'Kayseri',
    location: 'Dikme ve Karaköy, Yahyalı / Kayseri',
    areaDönüm: 160,
    rawCapacityMWp: 8.78592,
    productionLabel: '2025 yılı elektrik üretimi',
    productionValue: '15,06 milyon kWh',
    overviewSummary:
      'Dikme ve Karaköy, Yahyalı / Kayseri bölgesindeki Yahyalı GES, 160 dönümlük bir sahaya kuruludur. 2025 yılı gerçekleşen elektrik üretimi 15,06 milyon kWh’dir.',
    metaDescription:
      'Kayseri Yahyalı GES (Dikme ve Karaköy): 8,79 MWp kurulu güç, 160 dönüm saha ve 2025 yılı 15,06 milyon kWh elektrik üretimi.',
    specs: {
      daily: '58.000',
      monthly: '1.740.000',
      racks: '1.056',
      panels: '33.792',
      inverters: '528',
      construction: '2015',
      commissioned: '10 Ağustos 2016',
      commissionedLabel: 'Geçici kabul tarihi',
      technology: 'Sahada 260 W gücünde Trina güneş panelleri kullanılıyor.',
    },
  },
  {
    id: 'yalvac-ges',
    mediaBase: 'yalvac-ges',
    name: 'Yalvaç GES',
    lat: 38.2068,
    lon: 31.2111,
    type: 'solar',
    province: 'Isparta',
    location: 'Çetince Köyü karşısı, Yalvaç / Isparta',
    areaDönüm: 90,
    rawCapacityMWp: 6.9596,
    productionLabel: '2025 yılı elektrik üretimi',
    productionValue: '12,88 milyon kWh',
    overviewSummary:
      'Çetince Köyü karşısı, Yalvaç / Isparta bölgesindeki Yalvaç GES, 90 dönümlük bir sahaya kuruludur. 2025 yılı gerçekleşen elektrik üretimi 12,88 milyon kWh’dir.',
    metaDescription:
      'Isparta Yalvaç GES: 6,96 MWp kurulu güç, 24.770 güneş paneli ve 2025 yılı 12,88 milyon kWh elektrik üretimi.',
    specs: {
      daily: '55.000',
      monthly: '1.450.000',
      racks: '814',
      panels: '24.770',
      inverters: '221',
      construction: '2017',
      commissioned: '2018',
      technology:
        'Motorlu güneş takip sistemi panelleri güneşe doğru çevirir. Panellerin açısı mevsime göre ayarlanabilir.',
    },
  },
  {
    id: 'aziziye-ges',
    mediaBase: 'aziziye-ges',
    legacyIds: ['erzurum-ges'],
    name: 'Erzurum GES',
    lat: 40.0341,
    lon: 41.0307,
    type: 'solar',
    province: 'Erzurum',
    location: 'Aziziye ve Aşkale / Erzurum',
    areaDönüm: 222,
    rawCapacityMWp: 14.52888,
    isGroupTotal: true,
    groupName: 'Erzurum tesisleri toplamı',
    scopeNote: 'Erzurum tesisleri toplamıdır (Ocak, Sırlı ve Demirkıran sahaları).',
    productionLabel: '2025 yılı ERZ GES grup üretimi',
    productionValue: '28,86 milyon kWh',
    productionNote: 'Erzurum ve Erzincan tesislerinin toplamıdır.',
    overviewSummary:
      'Aziziye ve Aşkale / Erzurum bölgesindeki Erzurum GES; Ocak, Sırlı ve Demirkıran sahalarını kapsamakta olup 222 dönümlük bir alana kuruludur. Elektrik üretimi, Erzincan’daki Tercan GES ile birlikte ERZ GES grubu kapsamında raporlanmakta olup 2025 yılı grup toplamı 28,86 milyon kWh’dir.',
    metaDescription:
      'Erzurum GES (Aziziye ve Aşkale — Ocak, Sırlı, Demirkıran sahaları): 14,53 MWp Erzurum tesisleri toplam kurulu gücü.',
    specs: {
      daily: '83.162',
      racks: '263',
      panels: '49.588',
      inverters: '240',
      construction: '2017',
      commissioned: '2018',
    },
  },
  {
    id: 'tatvan-ges',
    mediaBase: 'tatvan-ges',
    name: 'Tatvan GES',
    lat: 38.5873,
    lon: 42.3244,
    type: 'solar',
    label: 'left',
    dx: -32,
    dy: -16,
    province: 'Bitlis',
    location: 'Kıyıdüzü mevkii, Tatvan / Bitlis',
    areaDönüm: 84,
    rawCapacityMWp: 6.144,
    productionLabel: '2025 yılı elektrik üretimi',
    productionValue: '10,15 milyon kWh',
    overviewSummary:
      'Kıyıdüzü mevkii, Tatvan / Bitlis bölgesindeki Tatvan GES, 84 dönümlük bir sahaya kuruludur. 2025 yılı gerçekleşen elektrik üretimi 10,15 milyon kWh’dir.',
    metaDescription:
      'Bitlis Tatvan GES: 6,14 MWp kurulu güç, 20.480 adet 300 Wp güneş paneli ve 2025 yılı 10,15 milyon kWh elektrik üretimi.',
    specs: {
      daily: '40.000',
      monthly: '1.200.000',
      racks: '1.132',
      panels: '20.480',
      inverters: '40',
      construction: '2018',
      commissioned: '2019',
      technology:
        'Kışın kar yansıması dikkate alınarak sahada 300 Wp gücünde GTC paneller ve KACO BLUEPLANET inverterler kullanıldı.',
    },
  },
  {
    id: 'tercan-ges',
    mediaBase: 'calkisla-ispir-ges',
    legacyIds: ['calkisla-ispir-ges'],
    name: 'Tercan GES',
    lat: 39.7665,
    lon: 40.4595,
    type: 'solar',
    label: 'left',
    dx: -42,
    dy: 22,
    province: 'Erzincan',
    location: 'Çalkışla Köyü, Tercan / Erzincan',
    areaDönüm: 60,
    rawCapacityMWp: 3.82536,
    productionLabel: '2025 yılı ERZ GES grup üretimi',
    productionValue: '28,86 milyon kWh',
    productionNote: 'Erzurum ve Erzincan tesislerinin toplamıdır.',
    overviewSummary:
      'Çalkışla Köyü, Tercan / Erzincan bölgesindeki Tercan GES, 60 dönümlük bir sahaya kuruludur. Elektrik üretimi, Erzurum’daki tesislerle birlikte ERZ GES grubu kapsamında raporlanmakta olup 2025 yılı grup toplamı 28,86 milyon kWh’dir.',
    metaDescription:
      'Erzincan Tercan GES (Çalkışla Köyü): 3,83 MWp kurulu güç ve 60 dönüm saha.',
    specs: {
      racks: '106',
      panels: '18.370',
      inverters: '92',
      construction: '2017',
      commissioned: '2018',
    },
  },
];

export function findSolarPlantBySlug(slug?: string): { plant: SolarPlant; isLegacy: boolean } | undefined {
  if (!slug) return undefined;
  const direct = solarPlants.find((item) => item.id === slug);
  if (direct) return { plant: direct, isLegacy: false };
  const legacy = solarPlants.find((item) => item.legacyIds?.includes(slug));
  if (legacy) return { plant: legacy, isLegacy: true };
  return undefined;
}
