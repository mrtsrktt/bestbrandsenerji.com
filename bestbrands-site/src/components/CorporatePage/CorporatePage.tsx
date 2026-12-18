import { useEffect, useRef } from 'react';
import styles from './CorporatePage.module.css';

const sections = [
  { id: 'hakkimizda', label: 'Hakkımızda' },
  { id: 'vizyon', label: 'Vizyon' },
  { id: 'yonetim', label: 'Yönetim' },
  { id: 'degerlerimiz', label: 'Değerlerimiz' },
  { id: 'surdurulebilirlik', label: 'Sürdürülebilirlik' },
];

const values = [
  { number: '01', title: 'Kararlılık', text: 'Hedeflerimize azimle ve kararlılıkla ilerleriz.' },
  { number: '02', title: 'Coşku', text: 'Yaptığımız her işe enerji ve tutkuyla yaklaşırız.' },
  { number: '03', title: 'Ortak akıl', text: 'Paydaşlarımızı dinler, kararlarımızı birlikte geliştiririz.' },
  { number: '04', title: 'Hayat boyu öğrenme', text: 'Gelişimi ve öğrenmeyi kurum kültürümüzün parçası sayarız.' },
  { number: '05', title: 'Sürdürülebilir büyüme', text: 'Uzun vadeli değer üretirken paydaşlarımızın çıkarlarını gözetiriz.' },
];

export function CorporatePage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal-media]'));
    if (targets.length === 0) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.setAttribute('data-revealed', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef} className={styles.page} id="main-content">
      <section className={styles.hero} aria-labelledby="corporate-title">
        <div className={styles.heroMedia} aria-hidden="true">
          <img
            src="/assets/corporate/hero.webp"
            alt=""
            width={1729}
            height={910}
            fetchPriority="high"
            className={styles.heroImage}
          />
          <div className={styles.heroMobileScrim} />
        </div>

        <div className={styles.heroInner}>
          <p className={`${styles.eyebrow} ${styles.heroReveal1}`}>BEST BRANDS ENERJİ · KURUMSAL</p>
          <h1 id="corporate-title" className={styles.heroReveal2}>
            Geleceğe değer katan<br />
            <em>birlikte üretim.</em>
          </h1>
          <p className={`${styles.heroText} ${styles.heroReveal3}`}>
            Yenilenebilir enerji yatırımlarımızla bugünün ihtiyaçlarına yanıt verirken daha yaşanabilir bir gelecek için çalışıyoruz.
          </p>
          <a href="#hakkimizda" className={`${styles.heroLink} ${styles.heroReveal4}`}>
            Kurumsal yolculuğumuzu keşfedin <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className={styles.heroIndex} aria-hidden="true">01 / 05</div>
      </section>

      <nav className={styles.sectionNav} aria-label="Kurumsal sayfa bölümleri" data-header-theme="dark">
        <div className={styles.sectionNavInner}>
          {sections.map((section, index) => (
            <a key={section.id} href={`#${section.id}`}>
              <span>0{index + 1}</span>
              {section.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="hakkimizda" className={`${styles.section} ${styles.about}`} data-header-theme="dark">
        <div className={styles.aboutTextGrid}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>01 — HAKKIMIZDA</p>
            <h2>
              Enerjinin geleceğini<br />
              <em>birlikte şekillendiriyoruz.</em>
            </h2>
          </div>
          <div className={styles.aboutCopy}>
            <p>Best Brands Enerji, yenilenebilir enerji kaynaklarının etkin ve yaygın kullanımını destekleme hedefiyle çalışmalarını sürdürüyor.</p>
            <p>Enerji ihtiyacını çevreye duyarlı ve sürdürülebilir yöntemlerle karşılamanın önemine inanıyor; yatırım ve üretim yaklaşımımızda uzun vadeli değer yaratmayı esas alıyoruz.</p>
            <p>Türkiye’nin farklı bölgelerindeki güneş enerjisi yatırımlarımızla temiz enerji üretimine ve ülkemizin enerji dönüşümüne katkı sağlıyoruz.</p>
          </div>
        </div>

        <figure className={styles.aboutMedia} data-reveal-media="">
          <img
            src="/assets/corporate/hakkimizda.webp"
            alt="Tarım arazisi ve güneş panellerinin birlikte yer aldığı güneş enerjisi santrali hava görünümü"
            width={1922}
            height={818}
            loading="lazy"
            decoding="async"
            className={styles.sectionPhoto}
          />
        </figure>
      </section>

      <section id="vizyon" className={styles.vision} data-header-theme="dark">
        <figure className={styles.visionMedia} data-reveal-media="">
          <img
            src="/assets/corporate/vizyon.webp"
            alt="Güneş paneli hücreleri üzerinde gün ışığı yansıması"
            width={1345}
            height={1169}
            loading="lazy"
            decoding="async"
            className={styles.visionPhoto}
          />
        </figure>
        <div className={styles.visionContent}>
          <p className={styles.eyebrow}>02 — VİZYON</p>
          <h2>
            Doğanın gücüyle<br />
            <em>yenilenebilir yarınlar.</em>
          </h2>
          <p>Yenilikçi yatırımlar ve sorumlu enerji üretimiyle Türkiye’nin sürdürülebilir geleceğine değer katmayı amaçlıyoruz.</p>
        </div>
      </section>

      <section id="yonetim" className={`${styles.section} ${styles.management}`} data-header-theme="dark">
        <div className={styles.managementIntro}>
          <div>
            <p className={styles.eyebrow}>03 — YÖNETİM</p>
            <h2>
              Güven veren bir yapı,<br />
              <em>ortak bir yön.</em>
            </h2>
          </div>
          <p>Şirketimizin hedeflerini, kurumsal sorumluluk ve uzun vadeli bakış açısıyla hayata geçiren deneyimli yönetim yapımız.</p>
        </div>

        <figure className={styles.managementMedia} data-reveal-media="">
          <img
            src="/assets/corporate/yonetim.webp"
            alt="İstanbul Boğazı manzaralı toplantı salonu temsili görseli"
            width={1838}
            height={856}
            loading="lazy"
            decoding="async"
            className={styles.sectionPhoto}
          />
        </figure>
      </section>

      <section id="degerlerimiz" className={`${styles.section} ${styles.values}`} data-header-theme="dark">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>04 — DEĞERLERİMİZ</p>
          <h2>
            Her adımda<br />
            <em>rehberimiz olan ilkeler.</em>
          </h2>
        </div>
        <div className={styles.valueGrid}>
          {values.map((value) => (
            <article key={value.number} className={styles.valueCard}>
              <span>{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="surdurulebilirlik" className={styles.sustainability}>
        <div className={styles.sustainabilityMedia} aria-hidden="true" data-reveal-media="">
          <img
            src="/assets/corporate/surdurulebilirlik.webp"
            alt=""
            width={2073}
            height={759}
            loading="lazy"
            decoding="async"
            className={styles.sustainabilityImage}
          />
          <div className={styles.sustainabilityMobileScrim} />
        </div>

        <div className={styles.sustainabilityContent}>
          <p className={styles.eyebrow}>05 — SÜRDÜRÜLEBİLİRLİK</p>
          <h2>
            Bugünün ötesini<br />
            <em>düşünerek üretiyoruz.</em>
          </h2>
          <p className={styles.sustainabilityText}>
            Kaynakları sorumlu kullanıyor, temiz enerji yatırımlarımızla çevresel ve toplumsal faydayı uzun vadeli değer anlayışımızın parçası olarak görüyoruz.
          </p>
          <a className={styles.contactLink} href="/iletisim/">
            <span>Bizimle iletişime geçin</span>
            <span className={styles.contactArrow} aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
