import * as fs from 'fs';
import * as path from 'path';

export const ESPN_BASE    = 'https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world';
export const ESPN_V2_BASE = 'https://site.api.espn.com/apis/v2/sports/soccer/fifa.world';
export const ESPN_CORE    = 'https://sports.core.api.espn.com/v2/sports/soccer/leagues/fifa.world';

const CACHE_TTL      = 30;      // seconds — live data
const CACHE_TTL_LONG = 3600;    // seconds — static data
const CACHE_DIR      = path.join(process.cwd(), '.cache');

function cacheFile(key: string): string {
  return path.join(CACHE_DIR, key.replace(/[^a-z0-9_-]/gi, '_') + '.json');
}

function ensureCache() {
  if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function cachedFetch(url: string, key: string, ttl = CACHE_TTL, force = false): Promise<any> {
  ensureCache();
  const file = cacheFile(key);

  if (!force && fs.existsSync(file)) {
    const age = (Date.now() - fs.statSync(file).mtimeMs) / 1000;
    if (age < ttl) {
      try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* stale */ }
    }
  }

  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'WorldCupHub/1.0' },
      next: { revalidate: ttl },
    });
    if (!res.ok) {
      // Try stale cache before throwing
      if (fs.existsSync(file)) {
        try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* ignore */ }
      }
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    try { fs.writeFileSync(file, JSON.stringify(data)); } catch { /* ignore write failures */ }
    return data;
  } catch (err) {
    // stale fallback
    if (fs.existsSync(file)) {
      try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* ignore */ }
    }
    throw err;
  }
}

export const CACHE_TTL_LIVE   = CACHE_TTL;
export const CACHE_TTL_STATIC = CACHE_TTL_LONG;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fetchParallel(urls: Record<string, string>, ttl = CACHE_TTL): Promise<Record<string, any>> {
  const entries = Object.entries(urls);
  const results = await Promise.allSettled(
    entries.map(([key, url]) => cachedFetch(url, key, ttl))
  );
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const out: Record<string, any> = {};
  results.forEach((r, i) => {
    out[entries[i][0]] = r.status === 'fulfilled' ? r.value : {};
  });
  return out;
}
