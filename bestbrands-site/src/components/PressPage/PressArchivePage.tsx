import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { getPressDetailUrl, getPublishedPressNews } from '../../data/pressNews';
import styles from './PressPage.module.css';

gsap.registerPlugin(ScrollTrigger, CustomEase);
if (!CustomEase.get('pressEase')) {
  CustomEase.create('pressEase', '0.28, 0.11, 0.32, 1');
}

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 19 19 5M6 5h13v13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function PressArchivePage() {
  const feedRef = useRef<HTMLDivElement>(null);
  const items = getPublishedPressNews();

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const container = feedRef.current;
      if (!container) return;

      const rows = container.querySelectorAll<HTMLElement>('[data-press-row]');
      rows.forEach((row) => {
        const mediaEl = row.querySelector<HTMLElement>('[data-press-media]');
        const copyItems = row.querySelectorAll<HTMLElement>('[data-press-copy]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            once: true,
          },
        });

        if (mediaEl) {
          tl.fromTo(
            mediaEl,
            { autoAlpha: 0, clipPath: 'inset(5% 0% 5% 0%)', scale: 1.03 },
            {
              autoAlpha: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 0.82,
              ease: 'pressEase',
              clearProps: 'clipPath,transform',
            },
            0,
          );
        }

        if (copyItems.length > 0) {
          tl.fromTo(
            copyItems,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.065,
              ease: 'pressEase',
              clearProps: 'transform',
            },
            0.08,
          );
        }
      });

      ScrollTrigger.refresh();
    }, feedRef);

    return () => media.revert();
  }, []);

  return (
    <main id="main-content" className={styles.page}>
      <header className={styles.photoHero}>
        <div className={styles.heroInner}>
          <p className={styles.heroEyebrow}>BASIN ODASI</p>
          <h1 className={styles.heroTitle}>
            Best Brands’ten <em>haberler.</em>
          </h1>
        </div>
      </header>

      <div className={styles.layout} data-header-theme="dark">
        <div ref={feedRef} className={styles.feed}>
          {items.map((item, index) => {
            const isReversed = index % 2 === 1;
            const detailUrl = getPressDetailUrl(item.slug);
            const isContain = item.imageFit === 'contain';

            return (
              <article
                key={item.id}
                data-press-row
                className={`${styles.storyRow} ${isReversed ? styles.storyRowReversed : ''}`}
              >
                <div className={styles.storyCopy}>
                  <div className={styles.metaRow} data-press-copy>
                    <span className={styles.metaDot} aria-hidden="true" />
                    <span className={styles.metaCategory}>{item.category}</span>
                    {item.publishedAt && (
                      <>
                        <span className={styles.metaSep} aria-hidden="true">·</span>
                        <time className={styles.metaDate}>{item.publishedAt}</time>
                      </>
                    )}
                  </div>

                  <a href={detailUrl} className={styles.storyTitleLink} data-press-copy>
                    <h2 className={styles.storyTitle}>{item.title}</h2>
                  </a>

                  <p className={styles.storySummary} data-press-copy>
                    {item.summary}
                  </p>

                  <a
                    href={detailUrl}
                    className={styles.inspectLink}
                    data-press-copy
                    aria-label={`${item.title} — Haberi İncele`}
                  >
                    <span>Haberi İncele</span>
                    <ArrowUpRight />
                  </a>
                </div>

                <div className={styles.storyMedia} data-press-media>
                  <a
                    href={detailUrl}
                    className={styles.mediaLink}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className={`${styles.mediaImage} ${isContain ? styles.mediaImageContain : ''}`}
                      style={!isContain && item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
