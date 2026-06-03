import { Match } from '../types';
import { istDayKey, istTime, istDateLabel } from '../time';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function transformMatch(ev: any): Match | null {
  const comp = ev?.competitions?.[0];
  if (!comp) return null;

  let home = null, away = null;
  for (const c of comp.competitors ?? []) {
    if (c.homeAway === 'home') home = c;
    else away = c;
  }
  if (!home && !away && (comp.competitors?.length ?? 0) >= 2) {
    home = comp.competitors[0];
    away = comp.competitors[1];
  }
  if (!home || !away) return null;

  const state     = comp.status?.type?.state ?? 'pre';
  const isLive    = state === 'in';
  const isFinished = state === 'post';

  const utcDate = ev.date ?? new Date().toISOString();
  const dayKey  = istDayKey(utcDate);

  const homeScore = (isLive || isFinished) ? (home.score ?? null) : null;
  const awayScore = (isLive || isFinished) ? (away.score ?? null) : null;

  const round = comp.roundName ?? ev.week?.text ?? ev.season?.type?.text ?? null;

  const getColor = (team: { color?: string }) =>
    '#' + (team?.color ?? '336699').replace(/^#/, '');

  return {
    id:          ev.id ?? '',
    name:        ev.name ?? '',
    shortName:   ev.shortName ?? '',
    round,
    group:       comp.series?.title ?? comp.groupName ?? null,
    utcDate,
    istDate:     istDateLabel(utcDate),
    istTime:     istTime(utcDate),
    istDayKey:   dayKey,
    isLive,
    isFinished,
    clock:       isLive ? (comp.status?.displayClock ?? null) : null,
    status:      comp.status?.type?.description ?? 'Scheduled',
    statusShort: comp.status?.type?.shortDetail ?? '',
    home: {
      id:     home.team?.id ?? '',
      name:   home.team?.displayName ?? '',
      short:  home.team?.abbreviation ?? '',
      logo:   home.team?.logo ?? home.team?.logos?.[0]?.href ?? '',
      color:  getColor(home.team ?? {}),
      score:  homeScore,
      winner: home.winner ?? null,
      record: home.records?.[0]?.summary ?? null,
    },
    away: {
      id:     away.team?.id ?? '',
      name:   away.team?.displayName ?? '',
      short:  away.team?.abbreviation ?? '',
      logo:   away.team?.logo ?? away.team?.logos?.[0]?.href ?? '',
      color:  getColor(away.team ?? {}),
      score:  awayScore,
      winner: away.winner ?? null,
      record: away.records?.[0]?.summary ?? null,
    },
    venue: {
      name:    comp.venue?.fullName ?? '',
      city:    comp.venue?.address?.city ?? '',
      country: comp.venue?.address?.country ?? '',
    },
    broadcasts:   (comp.broadcasts ?? []).flatMap((bc: { names?: string[] }) => bc.names ?? []),
    winProbHome:  comp.predictor?.homeTeam?.gameProjection
                    ? Math.round(parseFloat(comp.predictor.homeTeam.gameProjection) * 10) / 10
                    : null,
    winProbAway:  comp.predictor?.awayTeam?.gameProjection
                    ? Math.round(parseFloat(comp.predictor.awayTeam.gameProjection) * 10) / 10
                    : null,
    odds:         comp.odds?.[0]?.details ?? null,
  };
}
