import { siteConfig } from '../../config/siteConfig';
import { getActiveNavSection, type NavSectionId } from '../../data/navigationData';
import styles from './Footer.module.css';

const footerNavigation: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'kurumsal', label: 'Kurumsal', href: '/kurumsal/' },
  { id: 'yatirimlarimiz', label: 'Yatırımlarımız', href: '/yatirimlarimiz/' },
  { id: 'yatirimci-iliskileri', label: 'Yatırımcı İlişkileri', href: '/yatirimci-iliskileri/' },
  { id: 'kurumsal-yonetim', label: 'Kurumsal Yönetim', href: '/kurumsal-yonetim/' },
  { id: 'basin-odasi', label: 'Basın Odası', href: '/basin-odasi/' },
  { id: 'iletisim', label: 'İletişim', href: '/iletisim/' },
];

const legalLinks = [
  { label: 'Gizlilik ve Güvenlik', path: '/gizlilik-ve-guvenlik-politikasi/' },
  { label: 'Çerez Politikası', path: '/cerez-politikasi/' },
  { label: 'Bilgi Toplumu Hizmetleri', path: '/bilgi-toplumu-hizmetleri/' },
  { label: 'Kişisel Verilerin Korunması', path: '/kvkk-aydinlatma-metni/' },
];

interface FooterProps {
  compact?: boolean;
}

export function Footer({ compact = false }: FooterProps) {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const activeSection = getActiveNavSection(currentPath);

  return (
    <footer className={`${styles.footer}${compact ? ` ${styles.compact}` : ''}`} id="footer" data-header-theme="dark">
      <div className={styles.shell}>
        <div className={styles.panel}>
          <div className={styles.topRow}>
            <a href="/" className={styles.logoLink} aria-label="Best Brands Enerji ana sayfa">
              <img
                src={siteConfig.logo.colored}
                alt={siteConfig.logo.alt}
                className={styles.logo}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                loading="lazy"
              />
            </a>

            <nav className={styles.footerNav} aria-label="Alt menü">
              <ul className={styles.footerNavList}>
                {footerNavigation.map(link => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        className={`${styles.footerNavLink}${isActive ? ` ${styles.footerNavLinkActive}` : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {!compact && (
            <div className={styles.contactRow}>
              <div className={`${styles.contactBlock} ${styles.emailBlock}`}>
                <p className={styles.contactLabel}>İLETİŞİM</p>
                <a className={styles.email} href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className={`${styles.contactBlock} ${styles.infoBlock}`}>
                <a
                  className={styles.address}
                  href="https://maps.google.com/?q=Kavac%C4%B1k%2C+Beykoz%2C+%C4%B0stanbul"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kavacık, Beykoz, İstanbul konumunu haritada aç"
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 15 15 5M6 5h9v9" />
                  </svg>
                  <span>Kavacık / Beykoz / İstanbul</span>
                </a>
                <a className={styles.phone} href={`tel:${siteConfig.contact.phoneRaw}`}>
                  {siteConfig.contact.phone}
                </a>
              </div>

              <nav className={styles.socialLinks} aria-label="Sosyal medya">
                <a href={siteConfig.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Best Brands Enerji LinkedIn (yeni sekmede açılır)">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 110-4.13 2.07 2.07 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                  </svg>
                </a>
                <a href={siteConfig.contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Best Brands Enerji Instagram (yeni sekmede açılır)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </nav>
            </div>
          )}

          <div className={styles.legalRow}>
            <nav aria-label="Yasal bilgiler">
              <ul className={styles.legalLinks}>
                {legalLinks.map(link => (
                  <li key={link.path}>
                    <a href={link.path}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className={styles.copyright}>© {new Date().getFullYear()} {siteConfig.companyLegalName} Tüm hakları saklıdır.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
