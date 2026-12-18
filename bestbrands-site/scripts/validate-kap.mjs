#!/usr/bin/env node
/**
 * Build aşamasında src/data/kapDisclosures.json bütünlük doğrulaması.
 * - Zorunlu alanları (id, title, publishedAt, url) kontrol eder.
 * - Mükerrer KAP bildirim numarasını engeller.
 * - Gerçek takvim tarihi ve saat geçerliliğini denetler.
 * - Resmî KAP bağlantısının bildirim numarasıyla birebir eşleşmesini doğrular.
 * - Kapak görseli anahtarlarını (01..08) ve dönem alanlarını denetler.
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const DATA_PATH = fileURLToPath(new URL('../src/data/kapDisclosures.json', import.meta.url));
const VALID_COVERS = new Set(['01', '02', '03', '04', '05', '06', '07', '08']);

function isValidTrDateTime(value) {
  if (typeof value !== 'string') return false;
  const match = /^(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2}):(\d{2})$/.exec(value.trim());
  if (!match) return false;
  const dd = Number(match[1]);
  const mm = Number(match[2]);
  const yyyy = Number(match[3]);
  const hh = Number(match[4]);
  const min = Number(match[5]);
  const sec = Number(match[6]);
  if (mm < 1 || mm > 12 || dd < 1 || dd > 31 || hh > 23 || min > 59 || sec > 59) return false;
  const date = new Date(Date.UTC(yyyy, mm - 1, dd, hh, min, sec));
  return (
    date.getUTCFullYear() === yyyy &&
    date.getUTCMonth() === mm - 1 &&
    date.getUTCDate() === dd
  );
}

const raw = await readFile(DATA_PATH, 'utf8');
let data;
try {
  data = JSON.parse(raw);
} catch (err) {
  console.error(`[KAP Doğrulama Hatası] src/data/kapDisclosures.json geçerli JSON değil: ${err.message}`);
  process.exit(1);
}

const errors = [];
if (!data || !Array.isArray(data.items) || data.items.length === 0) {
  errors.push('items dizisi eksik veya boş.');
} else {
  const seenIds = new Set();

  data.items.forEach((item, index) => {
    const label = `Kayıt #${index + 1} (id=${item?.id ?? 'yok'})`;

    if (!item || typeof item !== 'object') {
      errors.push(`${label}: geçerli nesne değil.`);
      return;
    }

    if (!Number.isSafeInteger(item.id) || item.id <= 0) {
      errors.push(`${label}: id pozitif tam sayı olmalıdır.`);
    } else if (seenIds.has(item.id)) {
      errors.push(`${label}: mükerrer KAP bildirim numarası (${item.id}).`);
    } else {
      seenIds.add(item.id);
    }

    if (typeof item.title !== 'string' || !item.title.trim()) {
      errors.push(`${label}: title alanı zorunludur ve boş olamaz.`);
    }

    if (item.summary !== undefined && typeof item.summary !== 'string') {
      errors.push(`${label}: summary alanı metin olmalıdır.`);
    }

    if (!isValidTrDateTime(item.publishedAt)) {
      errors.push(`${label}: publishedAt geçerli "GG.AA.YYYY SS:DD:SS" formatında olmalıdır (mevcut: "${item.publishedAt}").`);
    } else {
      const [expectedDate, expectedTime] = item.publishedAt.trim().split(' ');
      if (item.publishedDate && item.publishedDate !== expectedDate) {
        errors.push(`${label}: publishedDate ("${item.publishedDate}") ile publishedAt tarihi ("${expectedDate}") uyuşmuyor.`);
      }
      if (item.publishedTime && item.publishedTime !== expectedTime) {
        errors.push(`${label}: publishedTime ("${item.publishedTime}") ile publishedAt saati ("${expectedTime}") uyuşmuyor.`);
      }
    }

    const expectedUrl = Number.isSafeInteger(item.id) ? `https://kap.org.tr/tr/Bildirim/${item.id}` : null;
    if (typeof item.url !== 'string' || (expectedUrl && item.url !== expectedUrl)) {
      errors.push(`${label}: url alanı "${expectedUrl}" ile birebir eşleşmelidir (mevcut: "${item.url}").`);
    }

    if (item.coverKey !== undefined && item.coverKey !== null && !VALID_COVERS.has(item.coverKey)) {
      errors.push(`${label}: coverKey "01" ile "08" arasında olmalıdır (mevcut: "${item.coverKey}").`);
    }

    if (item.year !== undefined && item.year !== null && (!Number.isInteger(item.year) || item.year < 2000 || item.year > 2100)) {
      errors.push(`${label}: year alanı null veya geçerli bir yıl olmalıdır (mevcut: "${item.year}").`);
    }

    if (item.period !== undefined && item.period !== null && (!Number.isInteger(item.period) || item.period < 1 || item.period > 4)) {
      errors.push(`${label}: period alanı null veya 1–4 arasında olmalıdır (mevcut: "${item.period}").`);
    }
  });
}

if (errors.length > 0) {
  console.error(`[KAP Doğrulama Hatası] ${errors.length} sorun bulundu:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

console.log(`[KAP Doğrulama] Başarılı: ${data.items.length} benzersiz KAP bildirimi doğrulandı.`);
