import { getHomepagePressSelection, getPressDetailUrl } from '../../data/pressNews';
import styles from './PressRoom.module.css';

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export function PressRoom() {
  const { featured, recent } = getHomepagePressSelection();

  return (
    <section className={styles.section} id="basin-odasi" data-header-theme="dark" aria-labelledby="press-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}><span /> HABERLER & GÜNCEL GELİŞMELER</p>
            <h2 id="press-title">Basın <em>odası.</em></h2>
          </div>
          <div className={styles.intro}>
            <p>Yatırımlarımızdan, iş birliklerimizden<br />ve büyüme yolculuğumuzdan.</p>
            <a href="/basin-odasi/">Tüm haberleri keşfedin <Arrow /></a>
          </div>
        </header>

        <div className={styles.grid}>
          <a
            href={getPressDetailUrl(featured.slug)}
            className={styles.feature}
            aria-label={`${featured.title} — Haberi oku`}
          >
            <img
              src={featured.image}
              alt={featured.imageAlt}
              style={featured.imagePosition ? { objectPosition: featured.imagePosition } : undefined}
              loading="lazy"
            />
            <div className={styles.featureCopy}>
              <div className={styles.meta}>
                <span>ÖNE ÇIKAN HABER</span>
                {featured.publishedAt && <time>{featured.publishedAt}</time>}
              </div>
              <h3>{featured.title}</h3>
              <span className={styles.read}>Haberi okuyun <Arrow /></span>
            </div>
          </a>

          <div className={styles.side}>
            {recent.map((item) => (
              <a
                key={item.id}
                href={getPressDetailUrl(item.slug)}
                className={styles.story}
              >
                <div className={styles.thumb}>
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                </div>
                <div className={styles.storyCopy}>
                  <div className={styles.meta}>
                    <span>{item.category}</span>
                    {item.publishedAt && <time>{item.publishedAt}</time>}
                  </div>
                  <h3>{item.title}</h3>
                  <span className={styles.read}>Haberi okuyun <Arrow /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
