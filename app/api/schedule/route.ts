import { NextResponse } from 'next/server';
import { cachedFetch, fetchParallel, ESPN_BASE, CACHE_TTL_LIVE } from '@/lib/espn/client';
import { transformMatch } from '@/lib/espn/transform';
import { Match, MatchesByDay } from '@/lib/types';
import { istFullDayLabel } from '@/lib/time';

export async function GET() {
  // Primary: bulk range request ESPN supports
  const rangeUrl = ESPN_BASE + '/scoreboard?dates=20260611-20260719&limit=200';
  let rangeData = await cachedFetch(rangeUrl, 'schedule_range', CACHE_TTL_LIVE).catch(() => ({}));

  let allEvents = rangeData?.events ?? [];

  // Supplement with per-week fetches if range returned sparse data
  if (allEvents.length < 5) {
    const weekStarts = [
      '20260611', '20260618', '20260625',
      '20260702', '20260709', '20260716',
    ];
    const urls: Record<string, string> = {};
    for (const d of weekStarts) {
      urls[`schedule_${d}`] = ESPN_BASE + `/scoreboard?dates=${d}`;
    }
    const results = await fetchParallel(urls, CACHE_TTL_LIVE);
    const seenIds = new Set(allEvents.map((e: { id: string }) => e.id));
    for (const data of Object.values(results)) {
      for (const ev of (data as { events?: unknown[] }).events ?? []) {
        const id = (ev as { id: string }).id;
        if (!seenIds.has(id)) { seenIds.add(id); allEvents.push(ev); }
      }
    }
  }

  const matches: Match[] = allEvents.map(transformMatch).filter(Boolean) as Match[];
  matches.sort((a, b) => a.utcDate.localeCompare(b.utcDate));

  // Group by IST day
  const byDay: Record<string, Match[]> = {};
  for (const m of matches) {
    if (!byDay[m.istDayKey]) byDay[m.istDayKey] = [];
    byDay[m.istDayKey].push(m);
  }

  const days: MatchesByDay[] = Object.entries(byDay)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dayKey, dayMatches]) => ({
      dayKey,
      dayLabel: istFullDayLabel(dayKey),
      matches: dayMatches,
    }));

  return NextResponse.json({ total: matches.length, days, matches });
}
