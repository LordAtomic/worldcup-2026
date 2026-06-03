import { NextResponse } from 'next/server';
import { cachedFetch, ESPN_BASE, CACHE_TTL_STATIC } from '@/lib/espn/client';

export async function GET() {
  const raw = await cachedFetch(ESPN_BASE + '/teams?limit=100', 'teams', CACHE_TTL_STATIC);
  const sportTeams = raw.sports?.[0]?.leagues?.[0]?.teams ?? raw.teams ?? [];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const teams = sportTeams.map((entry: any) => {
    const t = entry.team ?? entry;
    return {
      id:             t.id ?? '',
      name:           t.displayName ?? '',
      shortName:      t.shortDisplayName ?? t.abbreviation ?? '',
      abbreviation:   t.abbreviation ?? '',
      logo:           t.logos?.[0]?.href ?? t.logo ?? '',
      color:          '#' + (t.color ?? '336699').replace(/^#/, ''),
      alternateColor: '#' + (t.alternateColor ?? 'ffffff').replace(/^#/, ''),
      location:       t.location ?? '',
      nickname:       t.nickname ?? '',
      slug:           t.slug ?? '',
    };
  });

  return NextResponse.json({ tournament: 'FIFA World Cup 2026', total: teams.length, teams });
}
