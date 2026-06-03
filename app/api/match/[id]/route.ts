import { NextRequest, NextResponse } from 'next/server';
import { cachedFetch, ESPN_BASE, CACHE_TTL_LIVE } from '@/lib/espn/client';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const url = ESPN_BASE + `/summary?event=${id}`;
  const raw = await cachedFetch(url, `match_${id}`, CACHE_TTL_LIVE);

  const box  = raw.boxscore ?? {};
  let home: Record<string, unknown> | null = null;
  let away: Record<string, unknown> | null = null;
  for (const t of box.teams ?? []) {
    if (t.homeAway === 'home') home = t;
    else away = t;
  }
  if (!home && !away && (box.teams?.length ?? 0) >= 2) {
    home = box.teams[0]; away = box.teams[1];
  }

  const buildStats = (team: Record<string, unknown> | null) =>
    (team?.statistics as Record<string, string>[] ?? []).map(s => ({
      name:         s.name ?? '',
      label:        s.label ?? s.displayName ?? '',
      displayValue: s.displayValue ?? '',
    }));

  const buildLineup = (team: Record<string, unknown> | null) =>
    (team?.athletes as Record<string, unknown>[] ?? []).map(p => {
      const ath = (p.athlete as Record<string, unknown>) ?? p;
      return {
        id:       ath.id ?? '',
        name:     (ath.displayName as string) ?? '',
        short:    (ath.shortName as string) ?? '',
        number:   (ath.jersey as string) ?? '',
        position: (ath.position as Record<string, string>)?.abbreviation ?? '',
        starter:  p.starter ?? false,
        active:   p.active ?? true,
        headshot: (ath.headshot as Record<string, string>)?.href ?? '',
      };
    });

  const typeRaw = (item: Record<string, unknown>) =>
    String((item.type as Record<string, string>)?.id ?? (item.type as Record<string, string>)?.text ?? '').toLowerCase();

  const commentary = (raw.commentary ?? []).map((item: Record<string, unknown>) => {
    const tr  = typeRaw(item);
    let type  = 'event';
    if (tr.includes('goal'))                             type = 'goal';
    else if (tr.includes('yellow-red') || tr.includes('yellowred')) type = 'yellow-red';
    else if (tr.includes('yellow'))                      type = 'yellow';
    else if (tr.includes('red'))                         type = 'red';
    else if (tr.includes('sub'))                         type = 'substitution';
    else if (tr.includes('var'))                         type = 'var';

    if (type === 'event') {
      const txt = String(item.text ?? '').toLowerCase();
      if (item.scoringPlay)                                                  type = 'goal';
      else if (item.yellowCard)                                              type = 'yellow';
      else if (item.redCard)                                                 type = 'red';
      else if (txt.includes('goal') && !txt.includes('no goal') && !txt.includes('attempt')) type = 'goal';
      else if (txt.includes('substitut') || /replaced by|comes on/i.test(txt)) type = 'substitution';
    }

    const clk = (item.clock as Record<string, unknown>);
    const clock = clk?.displayValue
      ?? (clk?.value != null ? Math.floor(Number(clk.value) / 60) + "'" : '');

    return {
      time:   clock,
      text:   item.text ?? '',
      type,
      teamId: String((item.team as Record<string, string>)?.id ?? (item.participants as Record<string, Record<string, string>>[])?.[0]?.team?.id ?? ''),
    };
  });

  const goals = (raw.scoringPlays ?? []).map((sp: Record<string, unknown>) => ({
    time:      (sp.clock as Record<string, string>)?.displayValue ?? '',
    team:      (sp.team as Record<string, string>)?.displayName ?? '',
    teamId:    String((sp.team as Record<string, string>)?.id ?? ''),
    player:    (sp.athlete as Record<string, string>)?.displayName ?? (sp.text as string) ?? '',
    type:      (sp.type as Record<string, string>)?.text ?? 'Goal',
    homeScore: sp.homeScore ?? null,
    awayScore: sp.awayScore ?? null,
  }));

  const comps = raw.header?.competitions?.[0] ?? {};

  return NextResponse.json({
    matchId:  id,
    status:   comps.status ?? null,
    home: {
      team:       home?.team ?? null,
      score:      comps.competitors?.[0]?.score ?? null,
      winner:     comps.competitors?.[0]?.winner ?? null,
      statistics: buildStats(home),
      lineup:     buildLineup(home),
    },
    away: {
      team:       away?.team ?? null,
      score:      comps.competitors?.[1]?.score ?? null,
      winner:     comps.competitors?.[1]?.winner ?? null,
      statistics: buildStats(away),
      lineup:     buildLineup(away),
    },
    goals,
    commentary,
    odds:       raw.predictor ?? null,
    venue:      raw.gameInfo?.venue ?? null,
    broadcasts: raw.broadcasts ?? [],
  });
}
