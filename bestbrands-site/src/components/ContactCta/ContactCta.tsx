import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';
import styles from './ContactCta.module.css';

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
CustomEase.create('contactEase', '.28,.11,.32,1');

export function ContactCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    let disposed = false;
    let refreshRaf = 0;

    const scheduleRefresh = () => {
      if (disposed || refreshRaf) return;
      refreshRaf = requestAnimationFrame(() => {
        refreshRaf = 0;
        if (!disposed) ScrollTrigger.refresh();
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleRefresh) : null;
    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    document.fonts.ready.then(() => {
      if (disposed) return;

      media.add('(min-width: 968px) and (prefers-reduced-motion: no-preference)', () => {
        const section = sectionRef.current;
        if (!section) return;

        const img = section.querySelector<HTMLImageElement>('img');
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -14, willChange: 'transform', force3D: true },
            {
              yPercent: 14,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        const title = section.querySelector('h2');
        if (!title) {
          scheduleRefresh();
          return;
        }

        const titleSplit = SplitText.create(title, {
          type: 'lines,chars',
          mask: 'lines',
          autoSplit: true,
          linesClass: styles.titleLine,
          onSplit(split) {
            const timeline = gsap.timeline({
              scrollTrigger: { trigger: title, start: 'top 75%', end: 'bottom 87%' },
            });
            timeline.from(split.lines, {
              yPercent: 100,
              autoAlpha: 0,
              duration: 1.2,
              stagger: .1,
              ease: 'contactEase',
            });
            timeline.from(split.chars.filter(char => char.closest('em')), {
              yPercent: 40,
              autoAlpha: 0,
              filter: 'blur(2px)',
              duration: 1.2,
              stagger: .1,
              ease: 'contactEase',
            }, 0);
            return timeline;
          },
        });

        scheduleRefresh();
        return () => titleSplit.revert();
      }, sectionRef);
    });

    return () => {
      disposed = true;
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      resizeObserver?.disconnect();
      media.revert();
    };
  }, []);

  return (
    <section id="iletisim" ref={sectionRef} className={styles.section} data-header-theme="dark" aria-labelledby="contact-title">
      <div className={styles.imageLayer} aria-hidden="true">
        <img
          className={styles.image}
          src="/assets/bestbrands-contact-solar-canopy.webp"
          alt=""
          width="1672"
          height="941"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.content}>
        <h2 id="contact-title" className={styles.title}>
          Geleceği birlikte<br />{' '}<em>şekillendirelim.</em>
        </h2>
        <a className={styles.button} href="/iletisim/">
          İletişime Geçin
        </a>
      </div>
    </section>
  );
}
