import { useEffect, useState } from 'react';

export type StockQuote = {
  symbol: string;
  exchange: string;
  currency: string;
  price: number;
  change: number;
  changePercent: number;
  quotedAt: string;
  delayMinutes: number;
  provider: string;
  sourceUrl: string;
};

export type StockData = {
  quote: StockQuote | null;
  checkedAt: string | null;
  status: string;
};

const amountFormatter = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatStockAmount(value: number): string {
  return amountFormatter.format(value);
}

export function formatSignedStockAmount(value: number): string {
  return `${value > 0 ? '+' : value < 0 ? '−' : ''}${amountFormatter.format(Math.abs(value))}`;
}

let sharedData: StockData = { quote: null, checkedAt: null, status: 'loading' };
let lastCompletedAt = 0;
let inFlightPromise: Promise<void> | null = null;
let refreshInterval: number | undefined;
let visibilityBound = false;
const listeners = new Set<(next: StockData) => void>();

function broadcast(next: StockData) {
  sharedData = next;
  listeners.forEach((listener) => listener(sharedData));
}

function refreshStockQuote(): Promise<void> {
  if (typeof document === 'undefined' || document.hidden) return Promise.resolve();
  if (inFlightPromise) return inFlightPromise;
  if (lastCompletedAt > 0 && Date.now() - lastCompletedAt < 15_000) return Promise.resolve();

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10_000);

  inFlightPromise = (async () => {
    try {
      const response = await fetch('/api/stock-quote', { signal: controller.signal });
      if (!response.ok) throw new Error('Unavailable');
      const result: StockData = await response.json();
      const quote = result.quote;
      if (
        quote &&
        (quote.symbol !== 'BESTE' ||
          quote.exchange !== 'BIST' ||
          quote.currency !== 'TRY' ||
          !Number.isFinite(quote.price) ||
          quote.price <= 0 ||
          !Number.isFinite(quote.change) ||
          !Number.isFinite(quote.changePercent) ||
          !Number.isFinite(Date.parse(quote.quotedAt)))
      ) {
        throw new Error('Invalid quote');
      }
      lastCompletedAt = Date.now();
      broadcast(!quote && sharedData.quote ? { ...sharedData, status: 'cached' } : result);
    } catch {
      lastCompletedAt = Date.now();
      broadcast({
        ...sharedData,
        status: sharedData.quote ? 'cached' : 'unavailable',
      });
    } finally {
      window.clearTimeout(timeout);
      inFlightPromise = null;
    }
  })();

  return inFlightPromise;
}

function handleVisibilityChange() {
  if (!document.hidden) void refreshStockQuote();
}

export function useStockQuote(): StockData {
  const [data, setData] = useState<StockData>(sharedData);

  useEffect(() => {
    listeners.add(setData);
    setData(sharedData);

    void refreshStockQuote();

    if (refreshInterval === undefined) {
      refreshInterval = window.setInterval(() => void refreshStockQuote(), 60_000);
    }
    if (!visibilityBound) {
      visibilityBound = true;
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
      listeners.delete(setData);
      if (listeners.size === 0) {
        if (refreshInterval !== undefined) {
          window.clearInterval(refreshInterval);
          refreshInterval = undefined;
        }
        if (visibilityBound) {
          visibilityBound = false;
          document.removeEventListener('visibilitychange', handleVisibilityChange);
        }
      }
    };
  }, []);

  return data;
}
