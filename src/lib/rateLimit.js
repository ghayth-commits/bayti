const buckets = new Map();

export async function checkRateLimit(key, limit, windowSeconds) {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const entry = buckets.get(key) || { hits: [] };
  entry.hits = entry.hits.filter((t) => now - t < windowMs);
  if (entry.hits.length >= limit) { buckets.set(key, entry); return false; }
  entry.hits.push(now);
  buckets.set(key, entry);
  return true;
}