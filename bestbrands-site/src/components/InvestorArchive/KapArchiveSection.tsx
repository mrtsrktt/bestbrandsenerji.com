import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getKapPage, type KapDisclosure } from '../../data/kapDisclosures';
import styles from './InvestorArchive.module.css';

const PAGE_SIZE = 12;

function readPageFromUrl(): number {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('sayfa') ?? params.get('page');
  const parsed = Number.parseInt(raw || '1', 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

function getShortKapCoverTitle(title: string): string {
  if (/Halka Arz Fiyatının Belirlenmesinde Esas Alınan/i.test(title)) {
    return 'Halka Arz Fiyatı Değerlendirme Raporu';
  }
  if (/Sermaye Artırımından Elde Edilecek/i.test(title)) {
    return 'Fon Kullanımına İlişkin Rapor';
  }
  if (/Payların Geri Alınmasına İlişkin/i.test(title)) {
    return 'Pay Geri Alım Bildirimi';
  }
  if (/Sermaye Artırımı.*İlişkin/i.test(title)) {
    return 'Sermaye Artırımı Bildirimi';
  }
  return title;
}

function getBadgeYear(item: KapDisclosure): string | undefined {
  if (item.year) return String(item.year);
  const match = /(\d{4})$/.exec(item.publishedDate);
  return match ? match[1] : undefined;
}

function buildPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

function buildPageHref(page: number): string {
  return page <= 1 ? '/kap-bildirimleri/' : `/kap-bildirimleri/?sayfa=${page}`;
}

export function KapArchiveSection() {
  const [page, setPage] = useState<number>(() => readPageFromUrl());
  const [transitioning, setTransitioning] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onPopState = () => {
      setPage(readPageFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const { items, pagination } = useMemo(() => getKapPage(page, PAGE_SIZE), [page]);

  const navigateToPage = useCallback(
    (nextPage: number) => {
      const clamped = Math.max(1, Math.min(pagination.totalPages, nextPage));
      if (clamped === pagination.page) return;
      const nextHref = buildPageHref(clamped);
      window.history.pushState({ kapPage: clamped }, '', nextHref);
      setTransitioning(true);
      setPage(clamped);
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => setTransitioning(false), 120);
    },
    [pagination.page, pagination.totalPages],
  );

  const pageNumbers = useMemo(
    () => buildPageNumbers(pagination.page, pagination.totalPages),
    [pagination.page, pagination.totalPages],
  );

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${styles.kapArchiveSection}`}
      aria-label="KAP Bildirimleri Arşivi"
    >
      <div className={styles.kapMetaBar}>
        <p className={styles.kapMetaCount}>
          Toplam <strong>{pagination.totalItems}</strong> bildirim · Sayfa{' '}
          <strong>{pagination.page}</strong> / {pagination.totalPages}
        </p>
        <p className={styles.kapMetaUpdated}>
          Kaynak: Kamuyu Aydınlatma Platformu (KAP)
        </p>
      </div>

      <div
        className={`${styles.archiveReportGrid} ${styles.kapGridFade}${transitioning ? ` ${styles.kapGridTransitioning}` : ''}`}
      >
        {items.map((item) => {
          const coverImage = `/assets/document-covers/${item.coverKey}.webp`;
          const dateOnly = item.publishedDate;
          const eyebrow = dateOnly ? `KAP · ${dateOnly}` : 'KAP BİLDİRİMİ';
          const badge = getBadgeYear(item);
          const coverTitle = getShortKapCoverTitle(item.title);
          const titleSize = coverTitle.length > 42 ? 'long' : coverTitle.length > 26 ? 'medium' : 'short';
          const hasDistinctSummary =
            Boolean(item.summary) &&
            item.summary.toLocaleLowerCase('tr-TR') !== item.title.toLocaleLowerCase('tr-TR');

          return (
            <article key={item.id} className={styles.archiveCard}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.archiveCoverLink}
                aria-label={`${item.title} (${dateOnly}) KAP bildirimini incele`}
              >
                <img
                  src={coverImage}
                  alt=""
                  className={styles.archiveCoverPhoto}
                  style={{ objectPosition: 'center' }}
                  loading="lazy"
                />
                <div className={styles.archiveCoverScrim} aria-hidden="true" />
                <div className={styles.archiveHoverWash} aria-hidden="true" />
                <img
                  src="/assets/brand/bestbrands-logo-white.svg"
                  alt=""
                  className={styles.archiveCoverLogo}
                  aria-hidden="true"
                />
                {badge && <span className={styles.archiveCoverYear}>{badge}</span>}
                <span className={styles.archiveInspectPill} aria-hidden="true">
                  <svg viewBox="0 0 24 24" className={styles.archiveEyeIcon}>
                    <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>Belgeyi İncele</span>
                </span>
                <div className={styles.archiveCoverTextGroup} aria-hidden="true">
                  <span className={styles.coverEyebrowPhoto}>{eyebrow}</span>
                  <span
                    className={`${styles.archiveCoverTitle} ${styles.kapCoverTitleClamp}`}
                    data-title-size={titleSize}
                  >
                    {coverTitle}
                  </span>
                </div>
              </a>

              <div className={styles.archiveCardBody}>
                <h3 className={styles.archiveCardTitle}>{item.title}</h3>
                {hasDistinctSummary && <p className={styles.kapCardSummary}>{item.summary}</p>}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.archiveDownloadBtn}
                >
                  <span>KAP’ta Görüntüle</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {pagination.totalPages > 1 && (
        <nav className={styles.pagination} aria-label="KAP bildirimleri sayfalama">
          <a
            href={buildPageHref(Math.max(1, pagination.page - 1))}
            className={`${styles.pageNavBtn}${!pagination.hasPrev ? ` ${styles.pageNavBtnDisabled}` : ''}`}
            aria-disabled={!pagination.hasPrev}
            tabIndex={pagination.hasPrev ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              if (pagination.hasPrev) navigateToPage(pagination.page - 1);
            }}
          >
            <span aria-hidden="true">←</span>
            <span>Önceki</span>
          </a>

          <ol className={styles.pageNumberList}>
            {pageNumbers.map((entry, idx) =>
              entry === 'ellipsis' ? (
                <li key={`ellipsis-${idx}`} className={styles.pageEllipsis} aria-hidden="true">
                  …
                </li>
              ) : (
                <li key={entry}>
                  <a
                    href={buildPageHref(entry)}
                    className={`${styles.pageNumberBtn}${entry === pagination.page ? ` ${styles.pageNumberBtnActive}` : ''}`}
                    aria-current={entry === pagination.page ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage(entry);
                    }}
                  >
                    {entry}
                  </a>
                </li>
              ),
            )}
          </ol>

          <a
            href={buildPageHref(Math.min(pagination.totalPages, pagination.page + 1))}
            className={`${styles.pageNavBtn}${!pagination.hasNext ? ` ${styles.pageNavBtnDisabled}` : ''}`}
            aria-disabled={!pagination.hasNext}
            tabIndex={pagination.hasNext ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              if (pagination.hasNext) navigateToPage(pagination.page + 1);
            }}
          >
            <span>Sonraki</span>
            <span aria-hidden="true">→</span>
          </a>
        </nav>
      )}
    </section>
  );
}
