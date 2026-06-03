import { NextResponse } from 'next/server';
import { cachedFetch, ESPN_V2_BASE, CACHE_TTL_LIVE } from '@/lib/espn/client';

export async function GET() {
  const raw = await cachedFetch(ESPN_V2_BASE + '/bracket', 'bracket', CACHE_TTL_LIVE).catch(() => ({}));
  return NextResponse.json({ bracket: raw });
}
