import type { CSSProperties } from 'react';
import {
  LEGAL_NAV_LINKS,
  LEGAL_PAGES,
  type LegalInlinePart,
  type LegalPageEntry,
} from '../../data/legalPages';
import styles from './LegalPage.module.css';

function renderInline(parts: LegalInlinePart[]) {
  return parts.map((part, idx) => {
    if (typeof part === 'string') return part;
    if ('strong' in part) return <strong key={idx}>{part.strong}</strong>;
    if ('em' in part) return <em key={idx}>{part.em}</em>;
    const { text, href, external } = part.link;
    return (
      <a
        key={idx}
        href={href}
        className={styles.inlineLink}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {text}
      </a>
    );
  });
}

export function LegalPage({ slug }: { slug: LegalPageEntry['slug'] }) {
  const entry = LEGAL_PAGES[slug];
  const heroStyle = {
    '--hero-image': `url("${entry.heroImage}")`,
    '--hero-pos-desktop': entry.heroDesktopPos,
    '--hero-pos-mobile': entry.heroMobilePos,
  } as CSSProperties;

  return (
    <main id="main-content" className={styles.page}>
      <header className={styles.photoHero} style={heroStyle}>
        <div className={styles.heroInner}>
          <p>{entry.eyebrow}</p>
          <h1>{entry.heroTitle}</h1>
        </div>
      </header>

      <div className={styles.layout} data-header-theme="dark">
        <nav className={styles.navigation} aria-label="Kurumsal politikalar ve yasal metinler">
          {LEGAL_NAV_LINKS.map((item) => {
            const active = item.slug === slug;
            return (
              <a
                key={item.slug}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <article className={styles.article}>
          {entry.documentTitle && (
            <header className={styles.docHeader}>
              <h2 className={styles.docTitle}>{entry.documentTitle}</h2>
            </header>
          )}

          {entry.blocks.map((block, index) => {
            if (block.type === 'h2') {
              return (
                <h2 key={index} className={styles.heading2}>
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'p') {
              return (
                <p key={index} className={styles.paragraph}>
                  {renderInline(block.content)}
                </p>
              );
            }
            if (block.type === 'ul') {
              return (
                <ul key={index} className={styles.list}>
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx} className={styles.listItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'kvList') {
              return (
                <div key={index} className={styles.kvCard}>
                  {block.rows.map((row) => (
                    <div key={row.label} className={styles.kvRow}>
                      <span className={styles.kvLabel}>{row.label}:</span>
                      <span className={styles.kvValue}>{row.value}</span>
                    </div>
                  ))}
                </div>
              );
            }
            if (block.type === 'table') {
              return (
                <div key={index} className={styles.tableWrap}>
                  <table className={styles.table}>
                    {block.headers && (
                      <thead>
                        <tr>
                          {block.headers.map((header) => (
                            <th key={header} scope="col">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody>
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{renderInline(cell)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            return (
              <p key={index} className={styles.updated}>
                {block.text}
              </p>
            );
          })}
        </article>
      </div>
    </main>
  );
}
