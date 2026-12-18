import type { CSSProperties } from 'react';
import { investorRelationsData } from '../../data/navigationData';
import source from '../../data/disclosurePages.json';
import { KapArchiveSection } from './KapArchiveSection';
import styles from './InvestorArchive.module.css';

type ContentRow = { type: string; text: string; url?: string; file?: string };
type HeroConfig = { image: string; desktopPos?: string; mobilePos: string };
type CoverVisual = { image: string; pos: string };

const HERO_MAP: Record<string, HeroConfig> = {
  'kap-bildirimleri': { image: '/assets/heroes/kap-bildirimleri.webp', mobilePos: '70% 58%' },
  'bildirimler-ve-duyurular': { image: '/assets/heroes/bildirimler-ve-duyurular.webp', mobilePos: '78% 52%' },
  'finansal-ve-operasyonel-veriler': { image: '/assets/heroes/finansal-ve-operasyonel-veriler.webp', mobilePos: '78% 50%' },
  'halka-arz-ve-yatirim-sureci': { image: '/assets/heroes/halka-arz-ve-yatirim-sureci.webp', mobilePos: '78% 50%' },
  'kurumsal-sunum': { image: '/assets/heroes/kurumsal-sunum.webp', mobilePos: '81% 42%' },
  'bilgi-toplumu-hizmetleri': { image: '/assets/heroes/bilgi-toplumu-hizmetleri.webp', mobilePos: '75% 52%' },
  'kurumsal-yonetim': { image: '/assets/heroes/kurumsal-yonetim.webp', mobilePos: '78% 52%' },
  'genel-kurul-bilgilendirme': { image: '/assets/heroes/genel-kurul-bilgilendirme.webp', mobilePos: '81% 48%' },
  'kar-dagitim-politikasi': { image: '/assets/heroes/kar-dagitim-politikasi.webp', mobilePos: '77% 54%' },
  'kurumsal-yonetim-komitesi': { image: '/assets/heroes/kurumsal-yonetim-komitesi.webp', mobilePos: '76% 48%' },
  'denetim-komitesi': { image: '/assets/heroes/denetim-komitesi.webp', mobilePos: '78% 46%' },
  'risk-komitesi': { image: '/assets/heroes/risk-komitesi.webp', mobilePos: '72% 56%' },
  'sirket-yapisi-ve-temel-belgeler': { image: '/assets/heroes/sirket-yapisi-ve-temel-belgeler.webp', mobilePos: '83% 50%' },
  'denetim-ve-hukuki-belgeler': { image: '/assets/heroes/denetim-ve-hukuki-belgeler.webp', mobilePos: '83% 50%' },
  'politika-ve-ilkeler': { image: '/assets/heroes/politika-ve-ilkeler.webp', mobilePos: '77% 46%' },
  '30-09-2025-ve-31-13-2024-31-12-2023-31-12-2022-hesap-donemlerine-iliskin-finansal-tablolar-ve-ozel-bagimsiz-denetci-raporu': {
    image: '/assets/heroes/bagimsiz-denetci-raporu.webp',
    mobilePos: '74% 46%',
  },
  'net-kurumsal-gayrimenkul-degerleme-ve-danismanlik-a-s-tarafindan-hazirlanan-degerleme-raporlari': {
    image: '/assets/heroes/gayrimenkul-degerleme-raporlari.webp',
    mobilePos: '80% 46%',
  },
};

// Resmî KAP bildirimlerinden doğrulanmış yayın tarihleri (GG.AA.YYYY)
const VERIFIED_KAP_DATES: Record<string, string> = {
  '1710970': '14.12.2026',
  '1710689': '11.12.2026',
  '1710140': '10.12.2026',
  '1709516': '09.12.2026',
  '1708018': '07.12.2026',
  '1706648': '04.12.2026',
  '1706278': '03.12.2026',
  '1701472': '23.11.2026',
  '1697929': '13.11.2026',
  '1695644': '09.11.2026',
  '1695641': '09.11.2026',
  '1689913': '30.10.2026',
  '1689910': '30.10.2026',
  '1689906': '30.10.2026',
  '1686757': '23.10.2026',
  '1683800': '19.10.2026',
  '1675350': '07.10.2026',
  '1675196': '07.10.2026',
  '1664179': '16.09.2026',
  '1652708': '19.08.2026',
  '1652707': '19.08.2026',
  '1648862': '12.08.2026',
  '1616300': '11.06.2026',
  '1610706': '22.05.2026',
  '1610705': '22.05.2026',
  '1575579': '25.03.2026',
  '1575563': '25.03.2026',
  '1575558': '25.03.2026',
  '1566273': '05.03.2026',
  '1560021': '20.02.2026',
};

const docCover = (num: string): CoverVisual => ({
  image: `/assets/document-covers/${num}.webp`,
  pos: 'center',
});

// Kanonik belge -> fotoğraf eşleştirmesi (aynı belge tüm sayfalarda aynı kapağı kullanır, aynı satırda tekrar etmez)
const PHOTO_BY_KEY: Record<string, CoverVisual> = {
  // Önceden onaylanan fotoğraflı finansal, yatırım, değerleme ve genel kurul kapakları
  '/belgeler/arsiv/763e73b630a7d1c9.pdf': { image: '/assets/heroes/halka-arz-ve-yatirim-sureci.webp', pos: '78% 50%' },
  '/belgeler/arsiv/e85d7a6a6ce3a0ca.pdf': { image: '/assets/heroes/kurumsal-sunum.webp', pos: '81% 44%' },
  '/belgeler/arsiv/6a1d18163fef18ce.pdf': { image: '/assets/heroes/finansal-ve-operasyonel-veriler.webp', pos: '78% 50%' },
  '/belgeler/arsiv/15c0bc775cd600fa.pdf': { image: '/assets/report-covers/2026-q1-finansal.jpg', pos: 'center' },
  '/belgeler/arsiv/92dcd3317e17bc93.pdf': { image: '/assets/heroes/bagimsiz-denetci-raporu.webp', pos: '74% 46%' },
  '/belgeler/arsiv/6a631e401ddc29ef.pdf': { image: '/assets/report-covers/2026-q2-finansal.jpg', pos: 'center' },
  '/belgeler/arsiv/831d2195a828e365.pdf': { image: '/assets/heroes/bagimsiz-denetci-raporu.webp', pos: '74% 46%' },
  '/belgeler/arsiv/f0ace7624766eb1e.pdf': { image: '/assets/heroes/genel-kurul-bilgilendirme.webp', pos: '81% 48%' },
  '/belgeler/arsiv/4f525b3a5ada2275.pdf': { image: '/assets/report-covers/2025-yillik-faaliyet.jpg', pos: 'center' },
  '/belgeler/arsiv/14f310c266cccf0c.pdf': { image: '/assets/report-covers/2026-q3-finansal.jpg', pos: 'center' },
  '/belgeler/arsiv/0fdbe5e298053426.pdf': { image: '/assets/report-covers/2026-q3-faaliyet.jpg', pos: 'center' },
  '/belgeler/arsiv/b88fa2e0453098f8.pdf': { image: '/assets/report-covers/2026-q2-finansal.jpg', pos: 'center' },
  '/belgeler/arsiv/87a8852792ff12a5.pdf': { image: '/assets/report-covers/2026-q2-faaliyet.jpg', pos: 'center' },
  '/belgeler/arsiv/30d551fd1e61afdb.pdf': { image: '/assets/report-covers/2026-q1-finansal.jpg', pos: 'center' },
  '/belgeler/arsiv/b419954737922b2c.pdf': { image: '/assets/report-covers/2026-q1-faaliyet.jpg', pos: 'center' },
  '/belgeler/arsiv/e4514e2479b3a120.pdf': { image: '/assets/report-covers/2025-yillik-faaliyet.jpg', pos: 'center' },
  '30-09-2025-ve-31-13-2024-31-12-2023-31-12-2022-hesap-donemlerine-iliskin-finansal-tablolar-ve-ozel-bagimsiz-denetci-raporu': {
    image: '/assets/report-covers/2026-q2-finansal.jpg',
    pos: 'center',
  },
  'net-kurumsal-gayrimenkul-degerleme-ve-danismanlik-a-s-tarafindan-hazirlanan-degerleme-raporlari': {
    image: '/assets/heroes/gayrimenkul-degerleme-raporlari.webp',
    pos: '80% 46%',
  },

  // Yeni 8 fotoğraflı kapak (public/assets/document-covers/01.webp – 08.webp)
  // Politika, temel kurumsal, hukuki ve komite belgeleri (onizleme.png ile birebir eşleşmeli)
  '/belgeler/arsiv/e75a8d0c64dbb5d6.pdf': docCover('01'), // Katılım Finans İlkeleri Bilgi Formu PDF
  'kap:1560021': docCover('02'), // Katılım Finans İlkeleri Bilgi Formu KAP
  '/belgeler/arsiv/74835a2292de5684.pdf': docCover('03'), // Kurumsal Yönetim Komitesi
  '/belgeler/arsiv/6899662be2209ef0.pdf': docCover('03'), // Kurumsal Yönetim Komitesi (arşiv kopyası)
  '/belgeler/arsiv/47ff328eb519b428.pdf': docCover('05'), // Denetim Komitesi
  '/belgeler/arsiv/90ae6e8ec9296f2f.pdf': docCover('05'), // Denetim Komitesi (arşiv kopyası)
  '/belgeler/arsiv/029281440f85f462.pdf': docCover('06'), // Esas Sözleşme
  '/belgeler/arsiv/08223c108b86fc2a.pdf': docCover('07'), // İç Yönerge
  'drive:1Kp7FrxJUtwOMoXmvda79taOkUD4naHw2': docCover('08'), // Risk Komitesi (beklenen PDF)
  '/belgeler/arsiv/best-brands-kar-payi-dagitim-politikasi.pdf': docCover('07'), // Kâr Payı Dağıtım Politikası
  '/belgeler/arsiv/951c5149b2d9135f.pdf': docCover('05'), // Bağımsız Denetim Sorumluluk Beyanı
  '/belgeler/arsiv/b33e97355df6830e.pdf': docCover('06'), // Bağımsız Hukukçu Raporu ve Beyanı
  '/belgeler/arsiv/59d6029b53bb7821.pdf': docCover('04'), // Değerleme Kuruluşu Sorumluluk Beyanı

  // KAP bildirimleri (8 görselin tamamını satır/ardışık tekrar olmadan kullanır)
  'kap:1710970': docCover('04'),
  'kap:1710689': docCover('03'),
  'kap:1710140': docCover('01'),
  'kap:1709516': docCover('02'),
  'kap:1708018': docCover('05'),
  'kap:1706648': docCover('06'),
  'kap:1706278': docCover('07'),
  'kap:1701472': docCover('08'),
  'kap:1697929': docCover('02'),
  'kap:1695644': docCover('04'),
  'kap:1695641': docCover('03'),
  'kap:1689913': docCover('01'),
  'kap:1689910': docCover('06'),
  'kap:1689906': docCover('05'),
  'kap:1686757': docCover('08'),
  'kap:1683800': docCover('07'),
  'kap:1675350': docCover('03'),
  'kap:1675196': docCover('01'),
  'kap:1664179': docCover('04'),
  'kap:1652708': docCover('02'),
  'kap:1652707': docCover('05'),
  'kap:1648862': docCover('07'),
  'kap:1616300': docCover('06'),
  'kap:1610706': docCover('07'),
  'kap:1610705': docCover('08'),
  'kap:1575579': docCover('03'),
  'kap:1575563': docCover('04'),
  'kap:1575558': docCover('08'),
  'kap:1566273': docCover('04'),
};

const DOC_COVERS_FALLBACK: CoverVisual[] = ['01', '02', '03', '04', '05', '06', '07', '08'].map(docCover);

const pages: Record<string, ContentRow[]> = source;
const groups = investorRelationsData.columns;
const links = groups.flatMap((group) => group.links);

export function isDisclosurePage(slug: string) {
  return Object.hasOwn(pages, slug) || links.some((link) => link.id === slug);
}

function getKapId(url?: string): string | undefined {
  return url?.match(/kap\.org\.tr\/tr\/Bildirim\/(\d+)/i)?.[1];
}

function getCanonicalKey(row: ContentRow): string {
  if (row.file) return row.file;
  const kapId = getKapId(row.url);
  if (kapId) return `kap:${kapId}`;
  const driveId = row.url?.match(/drive\.google\.com\/file\/d\/([^/]+)/i)?.[1];
  if (driveId) return `drive:${driveId}`;
  if (row.url) {
    try {
      const parsed = new URL(row.url, 'https://bestbrandsenerji.com/');
      if (parsed.hostname.replace(/^www\./, '') === 'bestbrandsenerji.com') {
        return parsed.pathname.replace(/^\/+|\/+$/g, '');
      }
    } catch {
      // fallback
    }
    return row.url;
  }
  return row.text.normalize('NFC');
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function getCoverEyebrow(row: ContentRow): string | undefined {
  const kapId = getKapId(row.url);
  if (kapId) {
    return VERIFIED_KAP_DATES[kapId] ? `KAP · ${VERIFIED_KAP_DATES[kapId]}` : 'KAP BİLDİRİMİ';
  }
  const normalized = row.text.normalize('NFC').toLocaleLowerCase('tr-TR');
  if (/komitesi\s+çalışma\s+esasları/.test(normalized)) return 'KOMİTE';
  if (/politikası|katılım finans/.test(normalized)) return 'POLİTİKA VE İLKELER';
  if (/esas sözleşme|iç yönerge/.test(normalized)) return 'TEMEL KURUMSAL BELGE';
  if (/hukukçu|sorumluluk beyanı/.test(normalized)) return 'HUKUKİ VE DENETİM BELGESİ';
  return undefined;
}

function getCleanCardTitle(rawTitle: string): string {
  const cleaned = rawTitle
    .normalize('NFC')
    .replace(/\.pdf$/i, '')
    .replace(/^Best Brands Grup Enerji Yatırım A\.Ş\.?\s*[-–]?\s*/i, '')
    .replace(/^Best Brands\s*[-–]\s*/i, '')
    .trim();

  const gesMatch = cleaned.match(/^(Özel\s+\d{4}-\d+)[-\s]+Best Brands\s+(.+?)\s+Ges$/i);
  if (gesMatch) {
    return `${gesMatch[1]} — ${gesMatch[2].trim()} GES Değerleme Raporu`;
  }
  if (/^31\.12\.2025\s*[-–]\s*BDR Görüşlü$/i.test(cleaned)) {
    return '31.12.2025 Bağımsız Denetim Raporu (BDR Görüşlü)';
  }
  return cleaned;
}

function getShortCoverTitle(cleanTitle: string): string {
  const gesMatch = cleanTitle.match(/^Özel\s+\d{4}-\d+\s*—\s*(.+)$/i);
  if (gesMatch) return gesMatch[1];

  if (/30\.09\.2025 ve 31\.1[23]\.2024/i.test(cleanTitle)) {
    return 'Finansal Tablolar ve Özel Denetçi Raporu';
  }
  if (/Net Kurumsal Gayrimenkul Değerleme/i.test(cleanTitle)) {
    return 'Gayrimenkul Değerleme Raporları';
  }
  if (/Halka Arz Fiyatının Belirlenmesinde Esas Alınan/i.test(cleanTitle)) {
    return 'Halka Arz Fiyatı Değerlendirme Raporu';
  }
  if (/Sermaye Artırımından Elde Edilecek/i.test(cleanTitle)) {
    return 'Fon Kullanım Yeri Raporu';
  }
  if (/Halka Arz Fiyatı Değerlendirme Raporu/i.test(cleanTitle)) {
    const period = cleanTitle.match(/\((\d{2}\.\d{2}\.\d{4})[^)]*\)/);
    return period ? `Halka Arz Fiyatı Değerlendirme (${period[1]})` : 'Halka Arz Fiyatı Değerlendirme';
  }
  if (/Sermaye Artırımı Fon Kullanım Raporu/i.test(cleanTitle)) {
    const period = cleanTitle.match(/\((\d{2}\.\d{2}\.\d{4})[^)]*\)/);
    return period ? `Fon Kullanım Raporu (${period[1]})` : 'Fon Kullanım Raporu';
  }
  if (/Gayrimenkul Değerleme Kuruluşu’ndan Alınan Sorumluluk Beyanı/i.test(cleanTitle)) {
    return 'Değerleme Kuruluşu Sorumluluk Beyanı';
  }
  if (/Bağımsız Hukukçu Raporu ve Bağımsız Hukukçu Beyanı/i.test(cleanTitle)) {
    return 'Bağımsız Hukukçu Raporu ve Beyanı';
  }
  if (/Bağımsız Denetim Kuruluşu Sorumluluk Beyanı/i.test(cleanTitle)) {
    return 'Bağımsız Denetim Sorumluluk Beyanı';
  }
  if (/25 Mart 2026 Genel Kurulu Kâr Payı Dağıtım Bildirimi/i.test(cleanTitle)) {
    return 'Kâr Payı Dağıtım Bildirimi';
  }
  if (/^31\.12\.2025 Bağımsız Denetim Raporu/i.test(cleanTitle)) {
    return '31.12.2025 Bağımsız Denetim Raporu';
  }
  if (/^2024\s*[-–]\s*2023\s*[-–]\s*2022\s*BDR$/i.test(cleanTitle)) {
    return '2022–2024 Bağımsız Denetim Raporu';
  }
  if (/^30\.09\.2025\s*BDR$/i.test(cleanTitle)) {
    return '30.09.2025 Bağımsız Denetim Raporu';
  }
  return cleanTitle;
}

function extractPeriodBadge(cleanTitle: string, kapId?: string): string | undefined {
  if (kapId && VERIFIED_KAP_DATES[kapId]) {
    return VERIFIED_KAP_DATES[kapId].slice(-4);
  }
  const matches = cleanTitle.match(/\b(202[0-9])\b/g);
  if (!matches || matches.length === 0) return undefined;
  const uniqueYears = [...new Set(matches)].sort((a, b) => Number(a) - Number(b));
  if (uniqueYears.length === 1) return uniqueYears[0];
  return `${uniqueYears[0]}–${uniqueYears[uniqueYears.length - 1]}`;
}

function parseTrDate(dateStr?: string): number {
  if (!dateStr) return 0;
  const [dd, mm, yyyy] = dateStr.split('.').map(Number);
  return yyyy * 10000 + mm * 100 + dd;
}

function sortRowsIfKap(rows: ContentRow[]): ContentRow[] {
  const hasKap = rows.some((r) => Boolean(getKapId(r.url)));
  if (!hasKap) return rows;
  const nonKap = rows.filter((r) => !getKapId(r.url));
  const kapRows = rows
    .filter((r) => Boolean(getKapId(r.url)))
    .sort((a, b) => {
      const idA = getKapId(a.url) ?? '';
      const idB = getKapId(b.url) ?? '';
      const dateDiff = parseTrDate(VERIFIED_KAP_DATES[idB]) - parseTrDate(VERIFIED_KAP_DATES[idA]);
      if (dateDiff !== 0) return dateDiff;
      return Number(idB) - Number(idA);
    });
  return [...nonKap, ...kapRows];
}

function DocumentCard({ row }: { row: ContentRow }) {
  const url = row.url ? new URL(row.url, 'https://bestbrandsenerji.com/') : undefined;
  const host = url?.hostname.replace(/^www\./, '');
  const local = host === 'bestbrandsenerji.com';
  const disclosure = host === 'kap.org.tr';
  const kapId = getKapId(row.url);
  const href = row.file ?? (local ? url?.pathname : disclosure ? row.url : undefined);
  const openInNewTab = Boolean(row.file) || disclosure;

  const key = getCanonicalKey(row);
  const visual = PHOTO_BY_KEY[key] ?? DOC_COVERS_FALLBACK[hashString(key) % DOC_COVERS_FALLBACK.length];
  const eyebrow = getCoverEyebrow(row);
  const cleanTitle = getCleanCardTitle(row.text);
  const coverTitle = getShortCoverTitle(cleanTitle);
  const badge = extractPeriodBadge(cleanTitle, kapId);
  const titleSize = coverTitle.length > 42 ? 'long' : coverTitle.length > 26 ? 'medium' : 'short';

  const coverInner = (
    <>
      <img
        src={visual.image}
        alt=""
        className={styles.archiveCoverPhoto}
        style={{ objectPosition: visual.pos }}
        loading="lazy"
      />
      <div className={styles.archiveCoverScrim} aria-hidden="true" />
      {href && <div className={styles.archiveHoverWash} aria-hidden="true" />}
      <img
        src="/assets/brand/bestbrands-logo-white.svg"
        alt=""
        className={styles.archiveCoverLogo}
        aria-hidden="true"
      />
      {badge && <span className={styles.archiveCoverYear}>{badge}</span>}
      {href && (
        <span className={styles.archiveInspectPill} aria-hidden="true">
          <svg viewBox="0 0 24 24" className={styles.archiveEyeIcon}>
            <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>Belgeyi İncele</span>
        </span>
      )}
      <div className={styles.archiveCoverTextGroup} aria-hidden="true">
        {eyebrow && <span className={styles.coverEyebrowPhoto}>{eyebrow}</span>}
        <span className={styles.archiveCoverTitle} data-title-size={titleSize}>
          {coverTitle}
        </span>
      </div>
    </>
  );

  return (
    <article className={`${styles.archiveCard} ${!href ? styles.archiveCardStatic : ''}`}>
      {href ? (
        <a
          href={href}
          target={openInNewTab ? '_blank' : undefined}
          rel={openInNewTab ? 'noopener noreferrer' : undefined}
          className={styles.archiveCoverLink}
          aria-label={`${cleanTitle} belgesini incele`}
        >
          {coverInner}
        </a>
      ) : (
        <div className={styles.archiveCoverLink}>{coverInner}</div>
      )}

      <div className={styles.archiveCardBody}>
        <h3 className={styles.archiveCardTitle}>{cleanTitle}</h3>
        {row.file ? (
          <a
            href={row.file}
            download
            className={styles.archiveDownloadBtn}
            aria-label={`${cleanTitle} PDF indir`}
          >
            <svg viewBox="0 0 24 24" className={styles.archiveDownloadIcon} aria-hidden="true">
              <path d="M12 4v11m0 0-4-4m4 4 4-4M4.5 16.5v2a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>PDF İndir</span>
          </a>
        ) : disclosure && href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.archiveDownloadBtn}
          >
            <span>KAP’ta Görüntüle</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : local && href ? (
          <a href={href} className={styles.archiveDownloadBtn}>
            <span>Belgeleri İncele</span>
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <p className={styles.pendingNotice}>Belge PDF dosyası temin edildiğinde yayımlanacaktır.</p>
        )}
      </div>
    </article>
  );
}

export function DisclosurePage({ slug }: { slug: string }) {
  const group = groups.find((item) => item.links.some((link) => link.id === slug));
  const rows = pages[slug] ?? [];
  const governance = slug === 'kurumsal-yonetim' || group?.id === 'kurumsal-yonetim';
  const title = links.find((link) => link.id === slug)?.label
    ?? (governance ? 'Kurumsal Yönetim' : rows.find((row) => row.type === 'heading')?.text)
    ?? 'Yatırımcı Belgeleri';
  const hero = HERO_MAP[slug];
  const fallbackVisual = governance ? '/assets/corporate-overview.jpg' : group?.id === 'bildirimler' ? '/assets/ges/yahyali-ges.webp' : '/assets/investments-solar-erzurum.jpg';
  const heroStyle = {
    '--hero-image': `url("${hero?.image ?? fallbackVisual}")`,
    '--hero-pos-desktop': hero?.desktopPos ?? '60% center',
    '--hero-pos-mobile': hero?.mobilePos ?? '78% center',
  } as CSSProperties;

  const governanceNavLinks = slug === 'kurumsal-yonetim'
    ? (groups.find((item) => item.id === 'kurumsal-yonetim')?.links ?? [])
    : [];

  const sections: { title?: string; rows: ContentRow[] }[] = [{ rows: [] }];
  for (const row of rows) {
    if (row.type === 'heading' && row.text === title) continue;
    if (row.type === 'heading') {
      sections.push({ title: row.text, rows: [] });
    } else {
      if (row.url && !row.file) {
        const parsed = new URL(row.url);
        const target = parsed.pathname.replace(/^\/+|\/+$/g, '');
        if (parsed.hostname.replace(/^www\./, '') === 'bestbrandsenerji.com' && (target === slug || !isDisclosurePage(target))) continue;
      }
      sections[sections.length - 1].rows.push(row);
    }
  }

  return (
    <main id="main-content" className={styles.page}>
      <header className={`${styles.photoHero} ${styles.disclosureHero}`} style={heroStyle}>
        <div className={styles.heroInner}>
          {title !== 'Kurumsal Yönetim' && <p>{governance ? 'Kurumsal Yönetim' : 'Yatırımcı İlişkileri'}</p>}
          <h1>{title}</h1>
        </div>
      </header>
      <div className={styles.layout} data-header-theme="dark">
        <nav className={styles.navigation} aria-label="Yatırımcı sayfaları">
          <a href="/yatirimci-iliskileri/">Rapor arşivi</a>
          <a href="/kurumsal-yonetim/">Kurumsal Yönetim</a>
        </nav>

        {governanceNavLinks.length > 0 && (
          <section className={styles.section} aria-label="Kurumsal yönetim alt sayfaları">
            <ul className={`${styles.links} ${styles.reportGrid} ${styles.archiveLinks}`}>
              {governanceNavLinks.map((link) => (
                <li key={link.id}>
                  {link.url ? (
                    <a href={link.url}>
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span>{link.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {slug === 'kap-bildirimleri' ? (
          <KapArchiveSection />
        ) : (
          sections.filter((section) => section.rows.length).map((section, sectionIndex) => {
            const orderedRows = sortRowsIfKap(section.rows);
            const hasOnlyText = orderedRows.every((r) => !r.url && !r.file);
            return (
              <section className={styles.section} key={sectionIndex}>
                {section.title && <h2>{section.title}</h2>}
                <div className={hasOnlyText ? styles.reportGrid : styles.archiveReportGrid}>
                  {orderedRows.map((row, rowIndex) =>
                    row.url || row.file ? (
                      <DocumentCard key={`${getCanonicalKey(row)}-${rowIndex}`} row={row} />
                    ) : (
                      <p className={styles.informationCard} key={rowIndex}>
                        {row.text}
                      </p>
                    ),
                  )}
                </div>
              </section>
            );
          })
        )}
      </div>
    </main>
  );
}
