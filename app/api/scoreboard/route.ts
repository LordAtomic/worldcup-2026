import { NextRequest, NextResponse } from 'next/server';
import { cachedFetch, ESPN_BASE, CACHE_TTL_LIVE } from '@/lib/espn/client';
import { transformMatch } from '@/lib/espn/transform';

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get('date') ?? undefined;
  const url = ESPN_BASE + '/scoreboard' + (date ? `?dates=${date}` : '');
  const raw = await cachedFetch(url, `scoreboard_${date ?? 'today'}`, CACHE_TTL_LIVE);

  const matches = (raw.events ?? []).map(transformMatch).filter(Boolean);
  matches.sort((a: { isLive: boolean; utcDate: string }, b: { isLive: boolean; utcDate: string }) => {
    if (a.isLive && !b.isLive) return -1;
    if (!a.isLive && b.isLive) return 1;
    return a.utcDate.localeCompare(b.utcDate);
  });

  return NextResponse.json({
    date: date ?? new Date().toISOString().slice(0, 10).replace(/-/g, ''),
    matches,
    live:     matches.filter((m: { isLive: boolean }) => m.isLive),
    finished: matches.filter((m: { isFinished: boolean }) => m.isFinished),
    upcoming: matches.filter((m: { isLive: boolean; isFinished: boolean }) => !m.isLive && !m.isFinished),
  });
}
