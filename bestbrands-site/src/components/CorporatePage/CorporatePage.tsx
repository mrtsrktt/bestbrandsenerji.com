import { useEffect, useRef, useState } from 'react';
import styles from './CorporatePage.module.css';

interface LeaderMember {
  name: string;
  role: string;
  photo: string;
  photoPosition?: string;
}

const sections = [
  { id: 'hakkimizda', label: 'Hakkımızda' },
  { id: 'vizyon', label: 'Vizyon' },
  { id: 'yonetim', label: 'Yönetim' },
];

const boardMembers: LeaderMember[] = [
  {
    name: 'Mehmet Sürkit',
    role: 'Yönetim Kurulu Başkanı',
    photo: '/assets/corporate/team/mehmet-surkit.webp',
    photoPosition: '57% 22%',
  },
  {
    name: 'Yağmur Ülkem Sürkit',
    role: 'Yönetim Kurulu Başkan Vekili',
    photo: '/assets/corporate/team/yagmur-ulkem-surkit.webp',
    photoPosition: '50% 18%',
  },
  {
    name: 'Aziz Hasan Sürkit',
    role: 'Yönetim Kurulu Üyesi',
    photo: '/assets/corporate/team/aziz-hasan-surkit.webp',
    photoPosition: '50% 14%',
  },
  {
    name: 'İbrahim Onur Sürkit',
    role: 'Yönetim Kurulu Üyesi',
    photo: '/assets/corporate/team/ibrahim-onur-surkit.webp',
    photoPosition: '50% 12%',
  },
  {
    name: 'Dr. Mine Berra Doğaner',
    role: 'Bağımsız Yönetim Kurulu Üyesi',
    photo: '/assets/corporate/team/mine-berra-doganer.webp',
    photoPosition: '50% 18%',
  },
  {
    name: 'Özgür Maraş',
    role: 'Bağımsız Yönetim Kurulu Üyesi',
    photo: '/assets/corporate/team/ozgur-maras.webp',
    photoPosition: '50% 18%',
  },
];

const executiveMembers: LeaderMember[] = [
  {
    name: 'Artun Oral',
    role: 'Genel Müdür',
    photo: '/assets/corporate/team/artun-oral.webp',
    photoPosition: '50% 20%',
  },
  {
    name: 'Ahmet Ağın',
    role: 'Finans Müdürü',
    photo: '/assets/corporate/team/ahmet-agin.webp',
    photoPosition: '50% 18%',
  },
  {
    name: 'Elif Kefeli',
    role: 'Mali İşler Müdürü',
    photo: '/assets/corporate/team/elif-kefeli.webp',
    photoPosition: '50% 20%',
  },
  {
    name: 'Hüseyin Biçer',
    role: 'Tesisler Operasyon Sorumlusu',
    photo: '/assets/corporate/team/huseyin-bicer.webp',
    photoPosition: '50% 18%',
  },
  {
    name: 'Maşallah Kaya',
    role: 'Bölge Müdürü',
    photo: '/assets/corporate/team/masallah-kaya.webp',
    photoPosition: '50% 18%',
  },
];

const corePillars = [
  {
    title: 'Sürdürülebilirlik',
    text: 'Bugünü değil, geleceği de gözeterek kalıcı değer üretiyoruz.',
  },
  {
    title: 'Şeffaflık',
    text: 'Açık, anlaşılır ve dürüst bir iletişimi esas alıyoruz.',
  },
  {
    title: 'Birliktelik Ruhu',
    text: 'Toplumla birlikte büyümeyi hedefliyoruz.',
  },
];

function ZoomBadgeIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M10.5 7.5v6M7.5 10.5h6M20 20l-4.6-4.6" strokeLinecap="round" />
    </svg>
  );
}

export function CorporatePage() {
  const pageRef = useRef<HTMLElement>(null);
  const [selectedLeader, setSelectedLeader] = useState<LeaderMember | null>(null);

  useEffect(() => {
    if (!selectedLeader) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLeader(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedLeader]);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const targets = page.querySelectorAll<HTMLElement>('[data-reveal-media]');
    if (!targets.length) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      targets.forEach((el) => el.setAttribute('data-visible', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const renderLeaderRow = (member: LeaderMember) => (
    <button
      key={`${member.name}-${member.role}`}
      type="button"
      className={styles.leaderRow}
      onClick={() => setSelectedLeader(member)}
      aria-label={`${member.name}, ${member.role} — fotoğrafı büyüt`}
    >
      <div className={styles.leaderAvatarWrap}>
        <div className={styles.leaderAvatarFrame}>
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            decoding="async"
            className={styles.leaderAvatarImg}
            style={member.photoPosition ? { objectPosition: member.photoPosition } : undefined}
          />
        </div>
        <span className={styles.leaderZoomBadge} aria-hidden="true">
          <ZoomBadgeIcon />
        </span>
      </div>
      <div className={styles.leaderInfo}>
        <span className={styles.leaderName}>{member.name}</span>
        <span className={styles.leaderRole}>{member.role}</span>
      </div>
    </button>
  );

  return (
    <main ref={pageRef} className={styles.page} id="main-content">
      <section className={styles.hero} aria-labelledby="corporate-title">
        <div className={styles.heroMedia} aria-hidden="true">
          <img
            src="/assets/corporate/hero-gong.webp"
            alt=""
            width={2048}
            height={1366}
            fetchPriority="high"
            className={styles.heroImage}
          />
          <div className={styles.heroScrim} />
        </div>

        <div className={styles.heroInner}>
          <h1 id="corporate-title" className={styles.heroReveal1}>
            Geleceğe değer katan<br />
            <em>birlikte üretim.</em>
          </h1>
        </div>
      </section>

      <div data-header-theme="dark">
        <nav className={styles.sectionNav} aria-label="Kurumsal sayfa bölümleri">
          <div className={styles.sectionNavInner}>
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.label}
              </a>
            ))}
          </div>
        </nav>

        <section id="hakkimizda" className={styles.aboutSection}>
          <div className={styles.aboutContainer}>
            <div className={styles.aboutTopGrid}>
              <div className={styles.aboutHeadingCol}>
                <h2 className={styles.aboutHeading}>
                  Enerjinin geleceğini<br />
                  birlikte şekillendiriyoruz.
                </h2>
              </div>
              <div className={styles.aboutCopy}>
                <p>Best Brands Enerji, yenilenebilir enerji kaynaklarının etkin ve yaygın kullanımını destekleme hedefiyle çalışmalarını sürdürüyor.</p>
                <p>Enerji ihtiyacını çevreye duyarlı ve sürdürülebilir yöntemlerle karşılamanın önemine inanıyor; yatırım ve üretim yaklaşımımızda uzun vadeli değer yaratmayı esas alıyoruz.</p>
                <p>Türkiye’nin farklı bölgelerindeki güneş enerjisi yatırımlarımızla temiz enerji üretimine ve ülkemizin enerji dönüşümüne katkı sağlıyoruz.</p>
              </div>
            </div>

            <div className={styles.aboutPillars}>
              {corePillars.map((pillar) => (
                <div key={pillar.title} className={styles.aboutPillar}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="vizyon" className={styles.vision}>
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
            <p className={styles.eyebrow}>VİZYON</p>
            <h2>
              Doğanın gücüyle<br />
              <em>yenilenebilir yarınlar.</em>
            </h2>
            <p>Yenilikçi yatırımlar ve sorumlu enerji üretimiyle Türkiye’nin sürdürülebilir geleceğine değer katmayı amaçlıyoruz.</p>
          </div>
        </section>
        <section id="yonetim" className={styles.leadershipSection} aria-labelledby="board-title">
          <div className={styles.leadershipContainer}>
            <div className={styles.leadershipGroup}>
              <h2 id="board-title" className={styles.leadershipHeading}>
                Yönetim Kurulumuz
              </h2>
              <div className={styles.leaderList}>
                {boardMembers.map(renderLeaderRow)}
              </div>
            </div>

            <div className={styles.leadershipGroupExecutive}>
              <h3 className={styles.leadershipSubHeading}>
                İcra Kurulumuz
              </h3>
              <div className={styles.leaderList}>
                {executiveMembers.map(renderLeaderRow)}
              </div>
            </div>
          </div>
        </section>
      </div>

      {selectedLeader && (
        <div
          className={styles.leaderModalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={selectedLeader.name}
          onClick={() => setSelectedLeader(null)}
        >
          <button
            type="button"
            className={styles.leaderModalClose}
            onClick={() => setSelectedLeader(null)}
            aria-label="Kapat"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
          <figure className={styles.leaderModalFigure} onClick={(e) => e.stopPropagation()}>
            <div className={styles.leaderModalImageFrame}>
              <img
                src={selectedLeader.photo}
                alt={selectedLeader.name}
                className={styles.leaderModalImg}
              />
            </div>
            <figcaption className={styles.leaderModalCaption}>
              <strong>{selectedLeader.name}</strong>
              <span>{selectedLeader.role}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </main>
  );
}
