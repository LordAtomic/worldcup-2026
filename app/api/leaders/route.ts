import { NextResponse } from 'next/server';
import { cachedFetch, ESPN_V2_BASE, CACHE_TTL_LIVE } from '@/lib/espn/client';

export async function GET() {
  const raw = await cachedFetch(ESPN_V2_BASE + '/leaders', 'leaders', CACHE_TTL_LIVE).catch(() => ({}));

  const categories = (raw.categories ?? []).map((cat: Record<string, unknown>) => ({
    name:         cat.displayName ?? cat.name ?? '',
    shortName:    cat.shortDisplayName ?? '',
    abbreviation: cat.abbreviation ?? '',
    leaders: (cat.leaders as Record<string, unknown>[] ?? []).map((l: Record<string, unknown>) => {
      const ath  = (l.athlete  as Record<string, unknown>) ?? {};
      const team = (l.team as Record<string, unknown>) ?? {};
      return {
        rank:         l.rank ?? null,
        value:        l.value ?? l.displayValue ?? null,
        displayValue: l.displayValue ?? null,
        athlete: {
          id:        ath.id ?? '',
          name:      ath.displayName ?? '',
          shortName: ath.shortName ?? '',
          headshot:  (ath.headshot as Record<string, string>)?.href ?? ath.headshot ?? '',
          position:  (ath.position as Record<string, string>)?.abbreviation ?? '',
        },
        team: {
          id:   team.id ?? '',
          name: team.displayName ?? '',
          logo: (team.logos as Record<string, string>[])?.[0]?.href ?? (team as Record<string, string>).logo ?? '',
        },
      };
    }),
  }));

  return NextResponse.json({ tournament: 'FIFA World Cup 2026', categories });
}
