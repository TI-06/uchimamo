const day = 86400000;
function fresh(value, now) {
  const age = now - Date.parse(value);
  return age >= 0 && age < 2 * day;
}

// Resolve sizes on every build, including newly discovered and curated items.
export function displayImage(row) {
  const src = row.imageUrl;
  if (typeof src !== 'string' || !src.startsWith('https://thumbnail.image.rakuten.co.jp/')) return row;
  const url = new URL(src);
  if (!['64x64','128x128'].includes(url.searchParams.get('_ex'))) return row;
  url.searchParams.set('_ex','600x600');
  return { ...row, imageUrl:url.href, originalImageUrl:src };
}

// Keep historical records on disk for matching, never emit expired offers.
export function publishableCache(cache, status, now = Date.now()) {
  const blocked = new Set([...status.skipped, ...status.errors.map(e => e.productId)]);
  return Object.fromEntries(Object.entries(cache).filter(([id, row]) =>
    !blocked.has(id) && fresh(row.fetchedAt, now) && row.price > 0).map(([id,row]) => [id,displayImage(row)]));
}

export function marketFeed(rows, now = Date.now()) {
  return rows.filter(row => fresh(row.lastSeenAt, now) && row.price > 0 &&
    row.affiliateUrl && row.imageUrl && row.itemCode)
    .map(displayImage)
    .sort((a,b) => Date.parse(b.lastSeenAt) - Date.parse(a.lastSeenAt)
      || Date.parse(b.discoveredAt) - Date.parse(a.discoveredAt)
      || b.reviewCount - a.reviewCount);
}

export function highlights(rows) {
  const selected = new Map();
  for (const row of rows) {
    if (!selected.has(row.category)) selected.set(row.category, row);
    if (selected.size === 3) break;
  }
  return [...selected.values()];
}
