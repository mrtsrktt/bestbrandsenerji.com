import {
  formatSignedStockAmount,
  formatStockAmount,
  useStockQuote,
} from '../../hooks/useStockQuote';
import styles from './StockTicker.module.css';

export function StockTicker() {
  const data = useStockQuote();
  const quote = data.quote;
  const direction = quote ? (quote.change > 0 ? 'up' : quote.change < 0 ? 'down' : 'flat') : 'flat';
  return (
    <section className={styles.strip} data-header-theme="dark" aria-label="BESTE hisse performansı">
      <div className={styles.container}>
        <div className={styles.values}>
          <svg className={styles.chartIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m3 17 6-6 4 4 8-10M15 5h6v6" /></svg>
          <span className={styles.symbol}>BIST: BESTE</span>
          {quote ? <>
            <span className={styles.price}>{formatStockAmount(quote.price)} <span>TL</span></span>
            <span className={styles.divider} aria-hidden="true" />
            <span className={`${styles.change} ${styles[direction]}`}>
              {formatSignedStockAmount(quote.change)} TL <span>({formatSignedStockAmount(quote.changePercent)}%)</span>
              <span className={styles.direction} aria-label={direction === 'up' ? 'Yükseliş' : direction === 'down' ? 'Düşüş' : 'Değişim yok'}>{direction === 'up' ? '▲' : direction === 'down' ? '▼' : '—'}</span>
            </span>
          </> : <span className={styles.empty} role="status">{data.status === 'loading' ? 'Fiyat bilgisi yükleniyor…' : 'Fiyat bilgisine şu anda ulaşılamıyor.'}</span>}
        </div>
        <p className={styles.metadata}>
          <a href="https://finance.yahoo.com/quote/BESTE.IS/" target="_blank" rel="noopener noreferrer">Yahoo Finance</a>
          <span aria-hidden="true">·</span><span>15 dk gecikmeli</span>
          {quote && <><span aria-hidden="true">·</span><time dateTime={quote.quotedAt}>{new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }).format(new Date(quote.quotedAt))}</time></>}
          {data.status === 'cached' && <span className={styles.cached}>Son alınan veri</span>}
        </p>
      </div>
    </section>
  );
}
