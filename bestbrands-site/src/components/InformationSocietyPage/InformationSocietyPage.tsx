import { useEffect, useId, useMemo, useState, type CSSProperties } from 'react';
import source from '../../data/disclosurePages.json';
import styles from './InformationSocietyPage.module.css';

type RawRow = { type: string; text: string; url?: string; file?: string };
type InfoField = { key: string; label: string; value: string };
type BoardMember = { id: string; name: string; role: string; paragraphs: string[] };

const PRIMARY_COMPANY_KEYS: { sourceKey: string; label: string }[] = [
  { sourceKey: 'Ticaret Ünvanı', label: 'Ticaret unvanı' },
  { sourceKey: 'Şirket Türü', label: 'Şirket türü' },
  { sourceKey: 'MERSİS No', label: 'MERSİS No' },
  { sourceKey: 'Ticaret Sicil Numarası', label: 'Ticaret sicil no' },
  { sourceKey: 'Şirket Tescil Tarihi', label: 'Tescil tarihi' },
  { sourceKey: 'Ödenen Sermaye Miktarı', label: 'Ödenmiş sermaye' },
  { sourceKey: 'Kayıtlı Sermaye Tavanı', label: 'Kayıtlı sermaye tavanı' },
  { sourceKey: 'Sektör', label: 'Sektör' },
];

const EXTRA_COMPANY_KEYS: { sourceKey: string; label: string }[] = [
  { sourceKey: 'Ticaret Sicil Memurluğu', label: 'Ticaret sicil memurluğu' },
  { sourceKey: 'Vergi Dairesi', label: 'Vergi dairesi' },
  { sourceKey: 'Vergi Numarası', label: 'Vergi numarası' },
  { sourceKey: 'Adres', label: 'Şirket adresi' },
  { sourceKey: 'Telefon', label: 'Telefon' },
  { sourceKey: 'İnternet Adresi', label: 'İnternet adresi' },
];

const AUDITOR_KEYS: { sourceKey: string; label: string }[] = [
  { sourceKey: 'İsim Soyisim / Ticaret Unvanı', label: 'Denetim kuruluşu' },
  { sourceKey: 'Dönem', label: 'Dönem' },
  { sourceKey: 'Bağımsız Denetim Resmi Sicili', label: 'Resmî sicil bilgisi' },
  { sourceKey: 'Adres', label: 'Adres' },
];

const SECTION_NAV = [
  { id: 'sirket-kunyesi', label: 'Şirket Künyesi' },
  { id: 'yonetim-kurulu', label: 'Yönetim Kurulu' },
  { id: 'bagimsiz-denetim', label: 'Bağımsız Denetim' },
] as const;

function PrinterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  );
}

type SectionId = (typeof SECTION_NAV)[number]['id'];

function splitKeyValue(text: string): { key: string; value: string } | null {
  const idx = text.indexOf(':');
  if (idx === -1) return null;
  const key = text.slice(0, idx).trim();
  const value = text.slice(idx + 1).trim();
  if (!key || !value) return null;
  return { key, value };
}

function formatBoardName(rawName: string): string {
  return rawName
    .split(/\s+/)
    .map((word) => {
      const upper = word.toLocaleUpperCase('tr-TR');
      const lower = word.toLocaleLowerCase('tr-TR');
      if (word === upper && upper !== lower) {
        return word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1).toLocaleLowerCase('tr-TR');
      }
      return word;
    })
    .join(' ');
}

function slugifyId(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseInformationSocietyData(rows: RawRow[]) {
  const companyMap = new Map<string, string>();
  const companyOrder: string[] = [];
  const members: BoardMember[] = [];
  const auditorMap = new Map<string, string>();
  const auditorOrder: string[] = [];

  let mode: 'company' | 'member' | 'auditor' | 'stop' = 'company';

  for (const row of rows) {
    if (row.type === 'heading') {
      const headingText = row.text.trim();
      if (/^DENETÇİ$/i.test(headingText)) {
        mode = 'auditor';
        continue;
      }
      if (/^İletişim/i.test(headingText) || /^Bizimle iletişime/i.test(headingText)) {
        mode = 'stop';
        continue;
      }

      mode = 'member';
      const parts = headingText.split(/\s+[–—-]\s+/);
      const rawName = parts[0]?.trim() ?? headingText;
      const role = parts.slice(1).join(' – ').trim();
      const name = formatBoardName(rawName);
      members.push({
        id: `uye-${slugifyId(name)}`,
        name,
        role,
        paragraphs: [],
      });
      continue;
    }

    if (mode === 'stop') continue;

    if (mode === 'company') {
      const kv = splitKeyValue(row.text);
      if (kv) {
        companyMap.set(kv.key, kv.value);
        companyOrder.push(kv.key);
      }
    } else if (mode === 'member') {
      const current = members[members.length - 1];
      if (current && row.text.trim()) {
        current.paragraphs.push(row.text.trim());
      }
    } else if (mode === 'auditor') {
      const kv = splitKeyValue(row.text);
      if (kv) {
        auditorMap.set(kv.key, kv.value);
        auditorOrder.push(kv.key);
      }
    }
  }

  const usedCompanyKeys = new Set<string>();
  const primaryCompanyFields: InfoField[] = [];
  for (const item of PRIMARY_COMPANY_KEYS) {
    const value = companyMap.get(item.sourceKey);
    if (value) {
      primaryCompanyFields.push({ key: item.sourceKey, label: item.label, value });
      usedCompanyKeys.add(item.sourceKey);
    }
  }

  const extraCompanyFields: InfoField[] = [];
  for (const item of EXTRA_COMPANY_KEYS) {
    const value = companyMap.get(item.sourceKey);
    if (value) {
      extraCompanyFields.push({ key: item.sourceKey, label: item.label, value });
      usedCompanyKeys.add(item.sourceKey);
    }
  }
  for (const key of companyOrder) {
    if (!usedCompanyKeys.has(key)) {
      const value = companyMap.get(key);
      if (value) {
        extraCompanyFields.push({ key, label: key, value });
      }
    }
  }

  const usedAuditorKeys = new Set<string>();
  const auditorFields: InfoField[] = [];
  for (const item of AUDITOR_KEYS) {
    const value = auditorMap.get(item.sourceKey);
    if (value) {
      auditorFields.push({ key: item.sourceKey, label: item.label, value });
      usedAuditorKeys.add(item.sourceKey);
    }
  }
  for (const key of auditorOrder) {
    if (!usedAuditorKeys.has(key)) {
      const value = auditorMap.get(key);
      if (value) {
        auditorFields.push({ key, label: key, value });
      }
    }
  }

  return { primaryCompanyFields, extraCompanyFields, members, auditorFields };
}

export function InformationSocietyPage() {
  const extraPanelId = useId();
  const [showExtraInfo, setShowExtraInfo] = useState(false);
  const [openMemberIndex, setOpenMemberIndex] = useState<number | null>(0);
  const [activeSection, setActiveSection] = useState<SectionId>('sirket-kunyesi');

  const { primaryCompanyFields, extraCompanyFields, members, auditorFields } = useMemo(() => {
    const pages = source as Record<string, RawRow[]>;
    return parseInformationSocietyData(pages['bilgi-toplumu-hizmetleri'] ?? []);
  }, []);

  useEffect(() => {
    document.title = 'Bilgi Toplumu Hizmetleri | Best Brands Enerji';
  }, []);

  useEffect(() => {
    let frame: number | null = null;
    const updateActiveSection = () => {
      frame = null;
      const offset = 180;
      let current: SectionId = SECTION_NAV[0].id;
      for (const item of SECTION_NAV) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleSectionLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const handleToggleMember = (index: number) => {
    setOpenMemberIndex((prev) => (prev === index ? null : index));
  };

  const heroStyle = {
    '--hero-image': 'url("/assets/heroes/bilgi-toplumu-hizmetleri.webp")',
    '--hero-pos-desktop': '60% center',
    '--hero-pos-mobile': '75% 52%',
  } as CSSProperties;

  return (
    <main id="main-content" className={styles.page}>
      <header className={styles.photoHero} style={heroStyle}>
        <div className={styles.heroInner}>
          <p>Yatırımcı İlişkileri</p>
          <h1>Bilgi Toplumu Hizmetleri</h1>
        </div>
      </header>

      <div className={styles.printDocHeader}>
        <p className={styles.printBrand}>BEST BRANDS GRUP ENERJİ YATIRIM A.Ş.</p>
        <h2 className={styles.printTitle}>Bilgi Toplumu Hizmetleri</h2>
      </div>

      <div className={styles.subNavBar} data-header-theme="dark">
        <div className={styles.subNavInner}>
          <nav className={styles.subNavLinks} aria-label="Bilgi toplumu bölümleri">
            {SECTION_NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleSectionLinkClick(e, item.id)}
                  className={`${styles.subNavLink}${isActive ? ` ${styles.subNavLinkActive}` : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className={styles.printButton}
            onClick={() => window.print()}
          >
            <PrinterIcon />
            <span>Yazdır</span>
          </button>
        </div>
      </div>

      {/* BÖLÜM 01 — ŞİRKET KÜNYESİ */}
      <section
        id="sirket-kunyesi"
        className={`${styles.section} ${styles.companySection}`}
        data-header-theme="dark"
        aria-labelledby="heading-sirket-kunyesi"
      >
        <div className={styles.sectionGrid}>
          <div className={styles.headingCol}>
            <div className={styles.eyebrowHeader}>
              <div className={styles.eyebrowRow}>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                <span className={styles.eyebrowNum}>01</span>
              </div>
              <button
                type="button"
                className={styles.mobilePrintBtn}
                aria-label="Yazdır"
                title="Yazdır"
                onClick={() => window.print()}
              >
                <PrinterIcon />
              </button>
            </div>
            <h2 id="heading-sirket-kunyesi" className={styles.sectionTitle}>
              <span className={styles.titleBold}>Şirket</span>
              <em className={styles.titleItalic}>Künyesi</em>
            </h2>
          </div>

          <div className={styles.contentCol}>
            <dl className={styles.infoList}>
              {primaryCompanyFields.map((field) => (
                <div key={field.key} className={styles.infoRow}>
                  <dt className={styles.infoLabel}>{field.label}</dt>
                  <dd className={styles.infoValue}>{field.value}</dd>
                </div>
              ))}
            </dl>

            {extraCompanyFields.length > 0 && (
              <>
                <div
                  id={extraPanelId}
                  className={`${styles.extraCollapse}${showExtraInfo ? ` ${styles.extraCollapseOpen}` : ''}`}
                  aria-hidden={!showExtraInfo}
                >
                  <div className={styles.extraCollapseInner}>
                    <dl className={styles.infoList}>
                      {extraCompanyFields.map((field) => (
                        <div key={field.key} className={styles.infoRow}>
                          <dt className={styles.infoLabel}>{field.label}</dt>
                          <dd className={styles.infoValue}>{field.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.toggleExtraBtn}
                  aria-expanded={showExtraInfo}
                  aria-controls={extraPanelId}
                  onClick={() => setShowExtraInfo((prev) => !prev)}
                >
                  <span className={styles.toggleExtraSymbol} aria-hidden="true">
                    {showExtraInfo ? '−' : '+'}
                  </span>
                  <span>{showExtraInfo ? 'Diğer bilgileri gizle' : 'Diğer bilgileri göster'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* BÖLÜM 02 — YÖNETİM KURULU */}
      <section
        id="yonetim-kurulu"
        className={`${styles.section} ${styles.boardSection}`}
        data-header-theme="dark"
        aria-labelledby="heading-yonetim-kurulu"
      >
        <div className={styles.sectionGrid}>
          <div className={styles.headingCol}>
            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span className={styles.eyebrowNum}>02</span>
            </div>
            <h2 id="heading-yonetim-kurulu" className={styles.sectionTitle}>
              <span className={styles.titleBold}>Yönetim</span>
              <em className={styles.titleItalic}>Kurulu</em>
            </h2>
          </div>

          <div className={styles.contentCol}>
            <div className={styles.accordionList}>
              {members.map((member, index) => {
                const isOpen = openMemberIndex === index;
                const panelId = `${member.id}-panel`;
                const buttonId = `${member.id}-trigger`;

                return (
                  <article
                    key={member.id}
                    className={`${styles.accordionItem}${isOpen ? ` ${styles.accordionItemOpen}` : ''}`}
                  >
                    <h3 className={styles.accordionHeading}>
                      <button
                        id={buttonId}
                        type="button"
                        className={styles.accordionTrigger}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggleMember(index)}
                      >
                        <span className={styles.memberMeta}>
                          <span className={styles.memberName}>{member.name}</span>
                          {member.role && <span className={styles.memberRole}>{member.role}</span>}
                        </span>
                        <span
                          className={`${styles.accordionIcon}${isOpen ? ` ${styles.accordionIconOpen}` : ''}`}
                          aria-hidden="true"
                        >
                          <span className={styles.iconBarHorizontal} />
                          <span className={styles.iconBarVertical} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`${styles.accordionPanel}${isOpen ? ` ${styles.accordionPanelOpen}` : ''}`}
                    >
                      <div className={styles.accordionPanelInner}>
                        <div className={styles.bioBody}>
                          {member.paragraphs.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 03 — BAĞIMSIZ DENETİM */}
      <section
        id="bagimsiz-denetim"
        className={`${styles.section} ${styles.auditSection}`}
        aria-labelledby="heading-bagimsiz-denetim"
      >
        <div className={styles.sectionGrid}>
          <div className={styles.headingCol}>
            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span className={styles.eyebrowNum}>03</span>
            </div>
            <h2 id="heading-bagimsiz-denetim" className={styles.sectionTitle}>
              <span className={styles.titleBold}>Bağımsız</span>
              <em className={styles.titleItalic}>Denetim</em>
            </h2>
          </div>

          <div className={styles.contentCol}>
            <dl className={styles.infoList}>
              {auditorFields.map((field) => (
                <div key={field.key} className={styles.infoRow}>
                  <dt className={styles.infoLabel}>{field.label}</dt>
                  <dd className={styles.infoValue}>{field.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
