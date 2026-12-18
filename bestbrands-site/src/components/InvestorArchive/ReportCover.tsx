import styles from './InvestorArchive.module.css';
import type { CSSProperties } from 'react';

export function ReportCover({ title, period }: { title: string; period?: string }) {
  const normalized = title.normalize('NFC').toLocaleLowerCase('tr-TR');
  const theme = normalized.includes('faaliyet raporu') ? styles.activityCover
    : /finansal|mali tablo|denetçi|denetim raporu/.test(normalized) ? styles.financialCover
    : styles.policyCover;
  const photos = ['pazaryeri-ges', 'yahyali-ges', 'yalvac-ges', 'aziziye-ges', 'tatvan-ges', 'calkisla-ispir-ges'];
  const photoIndex = Array.from(title + (period ?? '')).reduce((sum, char) => sum + char.charCodeAt(0), 0) % photos.length;
  const artwork = { '--report-artwork': `url('/assets/ges/${photos[photoIndex]}.webp')` } as CSSProperties;
  const year = period?.match(/^\d{4}/)?.[0];
  const titleLength = title.length > 62 ? 'long' : title.length > 36 ? 'medium' : 'short';

  return (
    <div className={styles.designedCover} aria-hidden="true">
      <div className={`${styles.coverSheet} ${theme}`} style={artwork}>
        {year && <span className={styles.coverYear}>{year}</span>}
        <span className={styles.coverTitle} data-title-length={titleLength}>{title}</span>
        {period && <span className={styles.coverPeriod}>{year ? period.slice(year.length).replace(/^\s*·\s*/, '') : period}</span>}
      </div>
    </div>
  );
}
