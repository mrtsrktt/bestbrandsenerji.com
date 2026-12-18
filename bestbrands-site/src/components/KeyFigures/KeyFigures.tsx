import { useLayoutEffect, useRef, useState } from 'react';
import styles from './KeyFigures.module.css';

// 2025 yılı gerçekleşen yıllık elektrik üretimi (2025 Yıllık Faaliyet Raporu, s. 27):
// 81.821.799 kWh = 81.821,799 MWh.
// 1. Hane eşdeğeri (yıllık 2.400 kWh tüketim varsayımıyla):
//    81.821.799 / 2.400 = 34.092,42 -> yuvarlanmış: 34.100 hane.
// 2. Tahmini yıllık şebeke emisyonu karşılığı (ETKB 2024 güneş ve rüzgâr birleşik marj faktörü: 0,6422 ton CO₂/MWh):
//    81.821,799 MWh × 0,6422 ton CO₂/MWh = 52.545,96 ton CO₂ -> yuvarlanmış: 52.500 ton CO₂.
//    Değerler tahminidir ve doğrulanmış emisyon azaltımını ifade etmez.
// Kaynaklar:
// - 2025 Yıllık Faaliyet Raporu (yerel PDF): /belgeler/arsiv/4f525b3a5ada2275.pdf
// - ETKB Emisyon Faktörü: https://www.enerji.gov.tr/evced-cevre-ve-iklim-turkiye-ulusal-elektrik-sebekesi-emisyon-faktoru
// - Hane tüketimi referansı: https://enerji.gov.tr/haber-detay?id=31679
const figures = [
  { value: '6', unit: ' ilde', label: 'Güneş enerjisi üretimi' },
  { value: '14', label: 'Araç muayene istasyonu', detail: 'Hedeflenen başlangıç: Ağustos 2027' },
  { value: '34.100', label: 'Hanenin yıllık elektrik tüketimine eşdeğer üretim' },
  { value: '52.500', unit: ' ton CO₂', label: 'Tahmini yıllık şebeke emisyonu karşılığı' },
];

export function KeyFigures() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isBlue, setIsBlue] = useState(false);

  useLayoutEffect(() => {
    let frame: number | null = null;
    const update = () => {
      frame = null;
      const section = sectionRef.current;
      if (!section) return;
      const { top, bottom } = section.getBoundingClientRect();
      // Stellar's theme trigger: start "top 25%", end "bottom top".
      setIsBlue(top <= window.innerHeight * 0.25 && bottom > 0);
    };
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('scrollend', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('scrollend', schedule);
      window.removeEventListener('resize', schedule);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="rakamlarla-best-brands"
      ref={sectionRef}
      className={`${styles.section} ${isBlue ? styles.blue : ''}`}
      aria-labelledby="key-figures-title"
      data-theme={isBlue ? 'blue' : 'light'}
      data-header-theme={!isBlue ? 'dark' : undefined}
    >
      <div className={styles.heading}>
        <p className={styles.topic}>Rakamlarla Best Brands</p>
        <h2 id="key-figures-title" className={styles.title}>
          Geleceğe güç veren yatırımlar,<br />
          değer yaratan rakamlar
        </h2>
      </div>
      <dl className={styles.grid}>
        {figures.map(({ value, unit, label, detail }) => (
          <div className={styles.item} key={label}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value}{unit && <span>{unit}</span>}</dd>
            {detail && <dd className={styles.detail}>{detail}</dd>}
          </div>
        ))}
      </dl>
      <p className={styles.note}>
        *{' '}
        <a
          href="/belgeler/arsiv/4f525b3a5ada2275.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          2025 yılı gerçekleşen elektrik üretimi
        </a>{' '}
        esas alınmıştır. Hane eşdeğeri yıllık 2.400 kWh tüketim varsayımıyla, emisyon karşılığı ise{' '}
        <a
          href="https://www.enerji.gov.tr/evced-cevre-ve-iklim-turkiye-ulusal-elektrik-sebekesi-emisyon-faktoru"
          target="_blank"
          rel="noopener noreferrer"
        >
          ETKB’nin 2024 yılı birleşik marj emisyon faktörüyle
        </a>{' '}
        hesaplanmıştır. Değerler tahminidir ve doğrulanmış emisyon azaltımını ifade etmez.
      </p>
    </section>
  );
}
