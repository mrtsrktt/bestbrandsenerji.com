import React, { useEffect } from 'react';
import styles from './NotFoundPage.module.css';

const PAGE_TITLE = 'Sayfa Bulunamadı (404) | Best Brands Enerji';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;

    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const createdMeta = !robotsMeta;
    const previousRobotsContent = robotsMeta?.getAttribute('content') ?? null;

    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = previousTitle;
      if (createdMeta) {
        robotsMeta?.remove();
      } else if (previousRobotsContent !== null) {
        robotsMeta?.setAttribute('content', previousRobotsContent);
      }
    };
  }, []);

  const handleGoBack = () => {
    if (window.history.length > 1 && document.referrer) {
      try {
        const referrerUrl = new URL(document.referrer);
        if (
          referrerUrl.origin === window.location.origin &&
          referrerUrl.pathname !== window.location.pathname
        ) {
          window.history.back();
          return;
        }
      } catch {
        // Geçersiz referrer URL durumunda güvenli ana sayfa yönlendirmesine geç
      }
    }
    window.location.assign('/');
  };

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.mediaWrap} aria-hidden="true">
        <img
          src="/assets/heroes/404.webp"
          alt=""
          className={styles.bgImage}
          width={1672}
          height={941}
          fetchPriority="high"
        />
        <div className={styles.mobileScrim} />
      </div>

      <div className={styles.content}>
        <div className={`${styles.eyebrow} ${styles.stagger1}`}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span className={styles.eyebrowCode}>404</span>
        </div>

        <h1 className={`${styles.title} ${styles.stagger2}`}>
          <span className={styles.titleSans}>Sayfa</span>
          <span className={styles.titleSerif}>bulunamadı.</span>
        </h1>

        <p className={`${styles.description} ${styles.stagger3}`}>
          Aradığınız sayfa taşınmış veya
          <br className={styles.desktopBreak} /> kaldırılmış olabilir.
        </p>

        <div className={`${styles.actions} ${styles.stagger4}`}>
          <a href="/" className={styles.primaryBtn}>
            <span>Ana sayfaya dön</span>
            <svg
              className={styles.primaryArrow}
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 10H16M16 10L11 5M16 10L11 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button type="button" onClick={handleGoBack} className={styles.secondaryBtn}>
            <svg
              className={styles.secondaryArrow}
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 10H4M4 10L9 5M4 10L9 15"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Geri git</span>
          </button>
        </div>
      </div>
    </main>
  );
};
