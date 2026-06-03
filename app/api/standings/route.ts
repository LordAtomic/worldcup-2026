import { NextResponse } from 'next/server';
import { cachedFetch, ESPN_V2_BASE, CACHE_TTL_LIVE } from '@/lib/espn/client';

export async function GET() {
  const raw = await cachedFetch(ESPN_V2_BASE + '/standings', 'standings', CACHE_TTL_LIVE);

  const sources = raw.children ?? (raw.standings ? [raw] : []);
  const groups = [];

  for (const child of sources) {
    const groupName = child.name ?? child.abbreviation ?? 'Group';
    const entries   = child.standings?.entries ?? [];
    const rows = [];

    for (const entry of entries) {
      const stats: Record<string, string> = {};
      for (const s of entry.stats ?? []) stats[s.name] = s.displayValue ?? s.value ?? null;

      rows.push({
        position:       entry.stats?.[0]?.rank ?? null,
        team:           entry.team?.displayName ?? '',
        teamShort:      entry.team?.abbreviation ?? '',
        logo:           entry.team?.logos?.[0]?.href ?? entry.team?.logo ?? '',
        teamId:         entry.team?.id ?? '',
        played:         parseInt(stats.gamesPlayed ?? '0'),
        wins:           parseInt(stats.wins ?? '0'),
        draws:          parseInt(stats.ties ?? stats.draws ?? '0'),
        losses:         parseInt(stats.losses ?? '0'),
        goalsFor:       parseInt(stats.pointsFor ?? stats.goalsFor ?? '0'),
        goalsAgainst:   parseInt(stats.pointsAgainst ?? stats.goalsAgainst ?? '0'),
        goalDifference: parseInt(stats.pointDifferential ?? stats.goalDifference ?? '0'),
        points:         parseInt(stats.points ?? '0'),
        form:           stats.streak ?? null,
      });
    }

    if (rows.length > 0) groups.push({ group: groupName, entries: rows });
  }

  return NextResponse.json({ tournament: 'FIFA World Cup 2026', groups, total_groups: groups.length });
}
