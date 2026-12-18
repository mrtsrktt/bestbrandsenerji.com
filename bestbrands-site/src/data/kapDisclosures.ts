import rawArchive from './kapDisclosures.json';

export interface KapDisclosure {
  id: number;
  title: string;
  summary: string;
  publishedDate: string;
  publishedTime: string;
  publishedAt: string;
  url: string;
  category: string;
  disclosureClass?: string;
  year: number | null;
  period: number | null;
  periodLabel?: string | null;
  coverKey: string;
}

export interface KapPagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

type RawKapItem = Omit<KapDisclosure, 'publishedDate' | 'publishedTime' | 'category' | 'coverKey'> & {
  publishedDate?: string;
  publishedTime?: string;
  category?: string;
  coverKey?: string;
};

const COVER_POOL = ['01', '02', '03', '04', '05', '06', '07', '08'] as const;
const VALID_COVERS = new Set<string>(COVER_POOL);

function parseTimestamp(publishedAt: string): number {
  const m = /^(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2}):(\d{2})$/.exec(publishedAt.trim());
  if (!m) return 0;
  const [, dd, mm, yyyy, hh, min, sec] = m;
  const ts = Date.parse(`${yyyy}-${mm}-${dd}T${hh}:${min}:${sec}+03:00`);
  return Number.isFinite(ts) ? ts : 0;
}

function deterministicHash(value: number): number {
  const str = String(value);
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash;
}

function normalizeAndAssignCovers(items: RawKapItem[]): KapDisclosure[] {
  const sorted = [...items].sort((a, b) => {
    const diff = parseTimestamp(b.publishedAt) - parseTimestamp(a.publishedAt);
    return diff !== 0 ? diff : b.id - a.id;
  });

  const resolved: Array<Omit<KapDisclosure, 'coverKey'> & { coverKey: string | null }> = sorted.map((item) => {
    const [datePart = '', timePart = '00:00:00'] = item.publishedAt.trim().split(' ');
    return {
      ...item,
      summary: item.summary ?? '',
      publishedDate: item.publishedDate || datePart,
      publishedTime: item.publishedTime || timePart,
      category: item.category || 'KAP Bildirimi',
      coverKey: item.coverKey && VALID_COVERS.has(item.coverKey) ? item.coverKey : null,
    };
  });

  // Mevcut coverKey'lere dokunmadan yalnızca coverKey'i boş bırakılmış yeni kayıtlara deterministik kapak ata
  for (let i = 0; i < resolved.length; i++) {
    if (resolved[i].coverKey) continue;

    const rowStart = Math.floor(i / 4) * 4;
    const rowEnd = Math.min(resolved.length, rowStart + 4);
    const hardBlocked = new Set<string>();
    const softBlocked = new Set<string>();

    for (let j = rowStart; j < rowEnd; j++) {
      if (j !== i && resolved[j].coverKey) hardBlocked.add(resolved[j].coverKey!);
    }
    if (i > 0 && resolved[i - 1].coverKey) hardBlocked.add(resolved[i - 1].coverKey!);
    if (i + 1 < resolved.length && resolved[i + 1].coverKey) hardBlocked.add(resolved[i + 1].coverKey!);
    if (i >= 4 && resolved[i - 4].coverKey) softBlocked.add(resolved[i - 4].coverKey!);
    if (i + 4 < resolved.length && resolved[i + 4].coverKey) softBlocked.add(resolved[i + 4].coverKey!);

    const startOffset = deterministicHash(resolved[i].id) % COVER_POOL.length;
    const orderedPool = [...COVER_POOL.slice(startOffset), ...COVER_POOL.slice(0, startOffset)];

    resolved[i].coverKey =
      orderedPool.find((key) => !hardBlocked.has(key) && !softBlocked.has(key)) ??
      orderedPool.find((key) => !hardBlocked.has(key)) ??
      orderedPool[0];
  }

  return resolved as KapDisclosure[];
}

export const KAP_SOURCE_URL = rawArchive.sourceUrl;

export const KAP_DISCLOSURES: readonly KapDisclosure[] = normalizeAndAssignCovers(
  rawArchive.items as RawKapItem[],
);

export const KAP_LATEST_REPORT: {
  financial: KapDisclosure | null;
  activity: KapDisclosure | null;
} = (() => {
  const financial =
    KAP_DISCLOSURES.find((item) => item.title === 'Finansal Rapor' && item.year && item.period) ?? null;
  const activity =
    (financial &&
      KAP_DISCLOSURES.find(
        (item) =>
          item.title.startsWith('Faaliyet Raporu') &&
          item.year === financial.year &&
          item.period === financial.period,
      )) ??
    null;
  return { financial, activity };
})();

export function getLatestKapDisclosures(limit = 6): KapDisclosure[] {
  return KAP_DISCLOSURES.slice(0, Math.max(1, limit));
}

export function getKapPage(page = 1, pageSize = 12): {
  items: KapDisclosure[];
  pagination: KapPagination;
} {
  const safePageSize = Math.max(1, pageSize);
  const totalItems = KAP_DISCLOSURES.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const safePage = Math.max(1, Math.min(totalPages, Math.floor(page) || 1));
  const offset = (safePage - 1) * safePageSize;

  return {
    items: KAP_DISCLOSURES.slice(offset, offset + safePageSize),
    pagination: {
      page: safePage,
      pageSize: safePageSize,
      totalItems,
      totalPages,
      hasPrev: safePage > 1,
      hasNext: safePage < totalPages,
    },
  };
}
