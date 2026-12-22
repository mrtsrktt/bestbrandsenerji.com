import { createServer } from 'node:http';
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stockMiddleware } from './stock-service.mjs';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
};

const NON_HTML_PREFIXES = ['/api/', '/assets/', '/belgeler/', '/fonts/', '/press/'];

const VALID_SPA_ROUTES = new Set([
  '/',
  '/kurumsal',
  '/yatirimlarimiz',
  '/yatirimlarimiz/gunes-enerjisi-santralleri',
  '/yatirimlarimiz/arac-muayene-istasyonlari',
  '/yatirimlarimiz/pazaryeri-ges',
  '/yatirimlarimiz/yahyali-ges',
  '/yatirimlarimiz/yalvac-ges',
  '/yatirimlarimiz/aziziye-ges',
  '/yatirimlarimiz/erzurum-ges',
  '/yatirimlarimiz/tatvan-ges',
  '/yatirimlarimiz/tercan-ges',
  '/basin-odasi',
  '/iletisim',
  '/yatirimci-iliskileri',
  '/mali-tablolar-faaliyet-raporlari',
  '/bilgi-toplumu-hizmetleri',
  '/gizlilik-ve-guvenlik-politikasi',
  '/cerez-politikasi',
  '/kvkk-aydinlatma-metni',
  '/kap-bildirimleri',
  '/finansal-ve-operasyonel-veriler',
  '/halka-arz-ve-yatirim-sureci',
  '/bildirimler-ve-duyurular',
  '/kurumsal-sunum',
  '/genel-kurul-bilgilendirme',
  '/sirket-yapisi-ve-temel-belgeler',
  '/denetim-ve-hukuki-belgeler',
  '/politika-ve-ilkeler',
  '/kurumsal-yonetim',
  '/kurumsal-yonetim-komitesi',
  '/denetim-komitesi',
  '/risk-komitesi',
  '/kar-dagitim-politikasi',
  '/30-09-2025-ve-31-13-2024-31-12-2023-31-12-2022-hesap-donemlerine-iliskin-finansal-tablolar-ve-ozel-bagimsiz-denetci-raporu',
  '/net-kurumsal-gayrimenkul-degerleme-ve-danismanlik-a-s-tarafindan-hazirlanan-degerleme-raporlari',
]);

const LEGACY_PRESS_SLUGS = new Set([
  'gurcistandaki-50-mwlik-ges-yatirimi-bunyemize-katildi',
  'surkit-holding-kayitli-sermaye-sistemine-gecis-basvurusu',
  'np-petrolun-bakude-halka-arzi-icin-ilk-imza-atildi',
  'arac-muayene-hizmetlerinde-yeni-is-birligi',
  'ilk-genel-kurul-toplantisi-gerceklestirildi',
  'borsa-istanbulda-gong-best-brands-enerji-icin-caldi',
]);

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/api/stock-quote') return await stockMiddleware(req, res);
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405);
      res.end();
      return;
    }

    const normalizedRoute = pathname.replace(/\/+$/, '') || '/';
    if (normalizedRoute === '/yatirimlarimiz/calkisla-ispir-ges') {
      res.writeHead(301, { Location: '/yatirimlarimiz/tercan-ges/' });
      res.end();
      return;
    }
    if (normalizedRoute.startsWith('/basin-odasi/')) {
      const pressSlug = normalizedRoute.slice('/basin-odasi/'.length);
      if (LEGACY_PRESS_SLUGS.has(pressSlug)) {
        res.writeHead(301, { Location: `/basin-odasi/#${pressSlug}` });
        res.end();
        return;
      }
    }

    let path = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    if (!path.startsWith(resolve(root) + sep) || pathname.split('/').some(part => part.startsWith('.'))) {
      res.writeHead(403);
      res.end();
      return;
    }

    let info;
    let status = 200;
    try {
      info = await stat(path);
      if (!info.isFile()) throw new Error('not file');
    } catch {
      if (extname(pathname) || NON_HTML_PREFIXES.some(prefix => pathname.startsWith(prefix))) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
        res.end('Not found');
        return;
      }

      const isKnownRoute = VALID_SPA_ROUTES.has(normalizedRoute);
      if (isKnownRoute) {
        path = resolve(root, 'index.html');
        info = await stat(path);
      } else {
        status = 404;
        try {
          path = resolve(root, '404.html');
          info = await stat(path);
        } catch {
          path = resolve(root, 'index.html');
          info = await stat(path);
        }
      }
    }

    let start = 0;
    let end = info.size - 1;
    const headers = {
      'Content-Type': types[extname(path)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Accept-Ranges': 'bytes',
    };
    if (req.headers.range && status === 200) {
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if (!range || (!range[1] && !range[2])) {
        res.writeHead(416, { 'Content-Range': `bytes */${info.size}` });
        res.end();
        return;
      }
      start = range[1] ? Number(range[1]) : Math.max(0, info.size - Number(range[2]));
      end = range[1] && range[2] ? Math.min(Number(range[2]), end) : end;
      if (start > end || start >= info.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${info.size}` });
        res.end();
        return;
      }
      status = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
    }
    headers['Content-Length'] = info.size ? end - start + 1 : 0;
    res.writeHead(status, headers);
    if (req.method === 'HEAD' || !info.size) {
      res.end();
      return;
    }
    const stream = createReadStream(path, { start, end });
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
    res.end('Not found');
  }
}).listen(Number(process.env.PORT || 4173), process.env.HOST || '127.0.0.1', () =>
  console.log(`Best Brands: http://${process.env.HOST || '127.0.0.1'}:${process.env.PORT || 4173}`),
);
