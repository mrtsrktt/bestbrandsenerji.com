import {
  getPressDetailUrl,
  getPressNewsBySlug,
  getRelatedPressNews,
} from '../../data/pressNews';
import styles from './PressPage.module.css';

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 19 19 5M6 5h13v13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function PressDetailPage({ slug }: { slug: string }) {
  const article = getPressNewsBySlug(slug);

  if (!article) {
    return (
      <main id="main-content" className={styles.page}>
        <header className={`${styles.photoHero} ${styles.detailHero}`}>
          <div className={styles.heroInner}>
            <a href="/basin-odasi/" className={styles.backLink}>
              <ArrowLeft />
              <span>Basın Odasına Dön</span>
            </a>
            <h1 className={styles.detailTitle}>Haber bulunamadı</h1>
          </div>
        </header>
        <div className={styles.detailLayout} data-header-theme="dark">
          <div className={styles.notFoundBox}>
            <h2>Aradığınız habere ulaşılamadı.</h2>
            <p>Güncel basın bültenlerimize ve kurumsal duyurularımıza Basın Odası sayfasından ulaşabilirsiniz.</p>
            <a href="/basin-odasi/" className={styles.inspectLink}>
              <span>Basın Odasına Dön</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </main>
    );
  }

  const related = getRelatedPressNews(article.slug, 3);
  const isContain = article.imageFit === 'contain';

  return (
    <main id="main-content" className={styles.page}>
      <header className={`${styles.photoHero} ${styles.detailHero}`}>
        <div className={styles.heroInner}>
          <a href="/basin-odasi/" className={styles.backLink}>
            <ArrowLeft />
            <span>Basın Odasına Dön</span>
          </a>

          <div className={styles.detailMeta}>
            <span>{article.category}</span>
            {article.publishedAt && (
              <>
                <span className={styles.detailMetaSep} aria-hidden="true">·</span>
                <time className={styles.detailMetaDate}>{article.publishedAt}</time>
              </>
            )}
          </div>

          <h1 className={styles.detailTitle}>{article.title}</h1>
        </div>
      </header>

      <div className={styles.detailLayout} data-header-theme="dark">
        <article>
          <figure className={styles.detailFigure}>
            <div className={styles.detailMediaFrame}>
              <img
                src={article.image}
                alt={article.imageAlt}
                className={`${styles.detailImage} ${isContain ? styles.detailImageContain : ''}`}
                style={!isContain && article.imagePosition ? { objectPosition: article.imagePosition } : undefined}
                decoding="async"
              />
            </div>
            {article.imageCaption && (
              <figcaption className={styles.detailCaption}>{article.imageCaption}</figcaption>
            )}
          </figure>

          <div className={styles.detailBody}>
            {article.content.map((paragraph, index) => (
              <p key={index} className={styles.detailParagraph}>
                {paragraph}
              </p>
            ))}

            {article.sourceUrl && (
              <div className={styles.sourceBox}>
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.sourceLink}
                >
                  <span>{article.sourceLabel ?? 'Resmî Kaynağı Görüntüle'}</span>
                  <ArrowUpRight />
                </a>
              </div>
            )}
          </div>
        </article>

        {related.length > 0 && (
          <section className={styles.relatedSection} aria-labelledby="related-news-title">
            <div className={styles.relatedHeader}>
              <h2 id="related-news-title" className={styles.relatedTitle}>
                Diğer <em>haberler.</em>
              </h2>
              <a href="/basin-odasi/" className={styles.allNewsLink}>
                <span>Tüm haberleri görüntüle</span>
                <ArrowUpRight />
              </a>
            </div>

            <div className={styles.relatedGrid}>
              {related.map((item) => {
                const itemContain = item.imageFit === 'contain';
                return (
                  <a
                    key={item.id}
                    href={getPressDetailUrl(item.slug)}
                    className={styles.relatedItem}
                  >
                    <div className={styles.relatedThumb}>
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className={itemContain ? styles.mediaImageContain : undefined}
                        style={!itemContain && item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className={styles.metaRow}>
                      <span className={styles.metaDot} aria-hidden="true" />
                      <span className={styles.metaCategory}>{item.category}</span>
                      {item.publishedAt && (
                        <>
                          <span className={styles.metaSep} aria-hidden="true">·</span>
                          <time className={styles.metaDate}>{item.publishedAt}</time>
                        </>
                      )}
                    </div>
                    <h3 className={styles.relatedItemTitle}>{item.title}</h3>
                    <span className={styles.relatedRead}>
                      <span>Haberi İncele</span>
                      <ArrowUpRight />
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
