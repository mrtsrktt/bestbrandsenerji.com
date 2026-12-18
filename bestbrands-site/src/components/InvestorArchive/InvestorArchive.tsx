import { investorRelationsData } from '../../data/navigationData';
import documents from '../../data/investorDocuments.json';
import styles from './InvestorArchive.module.css';

type AccentVariant = 'green-arc' | 'white-arc' | 'none' | 'topo-lines';

const groups = investorRelationsData.columns;
const sortedDocuments = [...documents].sort((a, b) => (b.year - a.year) || (b.period - a.period));

const coverMediaMap: Record<string, { image: string; accent: AccentVariant }> = {
  '/belgeler/2026/best-brands-9-finansal.pdf': { image: '/assets/report-covers/2026-q3-finansal.jpg', accent: 'green-arc' },
  '/belgeler/2026/best-brands-9-faaliyet.pdf': { image: '/assets/report-covers/2026-q3-faaliyet.jpg', accent: 'white-arc' },
  '/belgeler/2026/best-brands-6-finansal.pdf': { image: '/assets/report-covers/2026-q2-finansal.jpg', accent: 'none' },
  '/belgeler/2026/best-brands-6-faaliyet.pdf': { image: '/assets/report-covers/2026-q2-faaliyet.jpg', accent: 'topo-lines' },
  '/belgeler/2026/best-brands-3-finansal.pdf': { image: '/assets/report-covers/2026-q1-finansal.jpg', accent: 'green-arc' },
  '/belgeler/2026/best-brands-3-faaliyet.pdf': { image: '/assets/report-covers/2026-q1-faaliyet.jpg', accent: 'white-arc' },
  '/belgeler/arsiv/92dcd3317e17bc93.pdf': { image: '/assets/document-covers/03.webp', accent: 'none' },
  '/belgeler/arsiv/4f525b3a5ada2275.pdf': { image: '/assets/report-covers/2025-yillik-faaliyet.jpg', accent: 'topo-lines' },
};

const responsibilityNotices = [
  { period: 9, id: 1689913 },
  { period: 6, id: 1648859 },
  { period: 3, id: 1605129 },
];

function getReportLabels(document: (typeof documents)[number]) {
  if (document.period === 12) {
    const cleanTitle = document.title.replace(/^Yıllık\s+/i, '');
    return {
      line1: 'Yıllık',
      line2: cleanTitle,
      fullTitle: document.title,
    };
  }
  return {
    line1: `${document.period} Aylık`,
    line2: document.title,
    fullTitle: `${document.period} Aylık ${document.title}`,
  };
}

function CoverGraphicAccent({ variant }: { variant: AccentVariant }) {
  if (variant === 'green-arc') {
    return (
      <svg className={styles.archiveCoverAccent} viewBox="0 0 280 360" fill="none" aria-hidden="true" preserveAspectRatio="none">
        <circle cx="292" cy="252" r="108" stroke="#62d843" strokeWidth="1.75" opacity="0.88" />
      </svg>
    );
  }
  if (variant === 'white-arc') {
    return (
      <svg className={styles.archiveCoverAccent} viewBox="0 0 280 360" fill="none" aria-hidden="true" preserveAspectRatio="none">
        <path d="M -24 274 C 14 148 118 76 288 64" stroke="rgba(255, 255, 255, 0.72)" strokeWidth="1.25" />
      </svg>
    );
  }
  if (variant === 'topo-lines') {
    return (
      <svg className={styles.archiveCoverAccent} viewBox="0 0 280 360" fill="none" aria-hidden="true" preserveAspectRatio="none">
        <path d="M -10 232 C 38 220 74 260 128 240 C 180 220 218 190 290 214" stroke="#62d843" strokeWidth="1.15" opacity="0.82" />
        <path d="M -10 258 C 44 244 82 288 136 264 C 186 242 224 218 290 242" stroke="#62d843" strokeWidth="1.15" opacity="0.72" />
        <path d="M -10 286 C 50 272 90 314 148 290 C 198 268 232 246 290 270" stroke="#62d843" strokeWidth="1.15" opacity="0.6" />
        <path d="M -10 314 C 58 302 104 338 162 316 C 210 298 242 278 290 298" stroke="#62d843" strokeWidth="1.15" opacity="0.46" />
      </svg>
    );
  }
  return null;
}

export function InvestorArchive() {
  return (
    <main id="main-content" className={styles.page}>
      <header className={`${styles.photoHero} ${styles.archiveHero}`}>
        <div className={styles.heroInner}>
          <p>Yatırımcı İlişkileri</p>
          <h1>Finansal Raporlar ve Faaliyet Raporları</h1>
        </div>
      </header>
      <div className={styles.layout} data-header-theme="dark">
        <nav className={styles.navigation} aria-label="Yatırımcı ilişkileri bölümleri">
          {groups.map((group) => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}
        </nav>
        <div className={styles.content}>
          {[groups[1], groups[0], groups[2]].map((group) => (
            <section id={group.id} key={group.id} className={styles.section}>
              {group.id !== 'raporlar-ve-veriler' && <h2>{group.title}</h2>}
              {group.id === 'raporlar-ve-veriler' && (
                <div id="finansal-faaliyet-raporlari" className={styles.archive}>
                  <div className={styles.archiveHeadingBlock}>
                    <p className={styles.archiveEyebrow}>YATIRIMCI İLİŞKİLERİ</p>
                    <h2 className={styles.archiveHeading}>
                      Finansal ve Faaliyet <em>Raporları</em>
                    </h2>
                  </div>
                  <div className={styles.archiveReportGrid}>
                    {sortedDocuments.map((document) => {
                      const media = coverMediaMap[document.file] ?? {
                        image: '/assets/report-covers/2026-q3-finansal.jpg',
                        accent: 'none' as AccentVariant,
                      };
                      const labels = getReportLabels(document);
                      return (
                        <article key={document.file} className={styles.archiveCard}>
                          <a
                            href={document.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.archiveCoverLink}
                            aria-label={`${document.year} ${labels.fullTitle} PDF yeni sekmede incele`}
                          >
                            <img src={media.image} alt="" className={styles.archiveCoverPhoto} loading="lazy" />
                            <div className={styles.archiveCoverScrim} aria-hidden="true" />
                            <div className={styles.archiveHoverWash} aria-hidden="true" />
                            <CoverGraphicAccent variant={media.accent} />
                            <img
                              src="/assets/brand/bestbrands-logo-white.svg"
                              alt=""
                              className={styles.archiveCoverLogo}
                              aria-hidden="true"
                            />
                            <span className={styles.archiveCoverYear}>{document.year}</span>
                            <span className={styles.archiveInspectPill} aria-hidden="true">
                              <svg viewBox="0 0 24 24" className={styles.archiveEyeIcon}>
                                <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                              <span>Raporu İncele</span>
                            </span>
                            <span className={styles.archiveCoverTitle} aria-hidden="true">
                              <span>{labels.line1}</span>
                              <span>{labels.line2}</span>
                            </span>
                          </a>
                          <div className={styles.archiveCardBody}>
                            <h3 className={styles.archiveCardTitle}>{labels.fullTitle}</h3>
                            <a
                              href={document.file}
                              download
                              className={styles.archiveDownloadBtn}
                              aria-label={`${document.year} ${labels.fullTitle} PDF indir`}
                            >
                              <svg viewBox="0 0 24 24" className={styles.archiveDownloadIcon} aria-hidden="true">
                                <path d="M12 4v11m0 0-4-4m4 4 4-4M4.5 16.5v2a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                              <span>PDF İndir</span>
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}
              <ul className={`${styles.links} ${styles.reportGrid} ${styles.archiveLinks}`}>
                {group.links.filter((link) => link.id !== 'mali-tablolar-faaliyet-raporlari').map((link) => (
                  <li key={link.id} id={link.id}>
                    {link.url ? <a href={link.url}>{link.label} <span aria-hidden="true">↗</span></a>
                      : <span>{link.label} <small>{link.badge}</small></span>}
                  </li>
                ))}
                {group.id === 'bildirimler' && responsibilityNotices.map(({ period, id }) => (
                  <li key={id}>
                    <a href={`https://www.kap.org.tr/tr/Bildirim/${id}`}>
                      2026 {period} Aylık Sorumluluk Beyanı <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
