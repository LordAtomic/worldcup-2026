import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { findVenueGeo, TEAM_ISO } from '@/lib/venues';
import { istTime, istDateLabel } from '@/lib/time';
import VenueWeather from '@/components/VenueWeather';
import MatchCountdown from '@/components/MatchCountdown';

const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

async function getMatch(id: string) {
  try {
    const res = await fetch(`${BASE}/api/match/${id}`, { cache: 'no-store' });
    return await res.json();
  } catch { return null; }
}

async function getScheduleMatch(id: string) {
  try {
    const res  = await fetch(`${BASE}/api/schedule`, { next: { revalidate: 60 } });
    const data = await res.json();
    return (data.matches ?? []).find((m: { id: string }) => m.id === id) ?? null;
  } catch { return null; }
}

const EVENT_ICONS: Record<string, string> = {
  goal: '⚽', yellow: '🟨', red: '🟥', 'yellow-red': '🟧',
  substitution: '🔄', var: '📺', event: '·',
};

function StatBar({ label, home, away, hColor, aColor }: {
  label: string; home: string; away: string; hColor: string; aColor: string;
}) {
  const h = parseFloat(home) || 0;
  const a = parseFloat(away) || 0;
  const total = h + a || 1;
  const hPct  = (h / total) * 100;
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 4 }}>
        <span style={{ fontWeight: 700 }}>{home}</span>
        <span style={{ color: 'var(--muted)', fontSize: '0.68rem' }}>{label}</span>
        <span style={{ fontWeight: 700 }}>{away}</span>
      </div>
      <div style={{ height: 5, borderRadius: 999, background: 'var(--surface2)', overflow: 'hidden', display: 'flex' }}>
        <div style={{ width: `${hPct}%`, background: hColor, transition: 'width 0.5s' }} />
        <div style={{ flex: 1, background: aColor, opacity: 0.4 }} />
      </div>
    </div>
  );
}

function TeamFlag({ iso, logo, name, size = 64 }: { iso?: string; logo?: string; name: string; size?: number }) {
  const flagUrl = iso ? `https://flagcdn.com/w80/${iso}.png` : null;
  return (
    <div style={{ width: size, height: size, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {logo ? (
        <Image src={logo} alt={name} width={size} height={size} style={{ objectFit: 'contain' }} unoptimized />
      ) : flagUrl ? (
        <Image src={flagUrl} alt={name} width={size} height={Math.round(size * 0.67)} style={{ objectFit: 'cover', borderRadius: 4 }} unoptimized />
      ) : (
        <span style={{ fontSize: size * 0.55 }}>🌍</span>
      )}
    </div>
  );
}

export default async function MatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [match, schedMatch] = await Promise.all([getMatch(id), getScheduleMatch(id)]);

  if (!match && !schedMatch) {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '4rem 16px', textAlign: 'center' }}>
        <p style={{ fontSize: '2.5rem', marginBottom: 12 }}>❌</p>
        <p style={{ color: 'var(--muted)' }}>Match not found.</p>
        <Link href="/schedule" style={{ color: 'var(--gold)', display: 'inline-block', marginTop: 12 }}>← Back to Schedule</Link>
      </div>
    );
  }

  const homeTeam  = match?.home?.team ?? {};
  const awayTeam  = match?.away?.team ?? {};
  const homeScore = match?.home?.score ?? schedMatch?.home?.score;
  const awayScore = match?.away?.score ?? schedMatch?.away?.score;
  const homeName  = homeTeam.displayName ?? schedMatch?.home?.name ?? 'Home';
  const awayName  = awayTeam.displayName ?? schedMatch?.away?.name ?? 'Away';
  const homeLogo  = homeTeam.logo ?? schedMatch?.home?.logo ?? '';
  const awayLogo  = awayTeam.logo ?? schedMatch?.away?.logo ?? '';
  const homeColor = '#' + (homeTeam.color ?? schedMatch?.home?.color?.replace('#','') ?? '336699');
  const awayColor = '#' + (awayTeam.color ?? schedMatch?.away?.color?.replace('#','') ?? '993366');
  const homeShort = homeTeam.abbreviation ?? schedMatch?.home?.short ?? '';
  const awayShort = awayTeam.abbreviation ?? schedMatch?.away?.short ?? '';
  const homeIso   = TEAM_ISO[homeShort] ?? null;
  const awayIso   = TEAM_ISO[awayShort] ?? null;

  const statusState  = match?.status?.type?.state;
  const isLive       = statusState === 'in';
  const isFinished   = statusState === 'post';
  const isUpcoming   = !isLive && !isFinished;

  const utcDate  = schedMatch?.utcDate ?? null;
  const istT     = utcDate ? istTime(utcDate) : null;
  const istD     = utcDate ? istDateLabel(utcDate) : null;

  const venueName    = match?.venue?.fullName ?? schedMatch?.venue?.name ?? '';
  const venueCity    = match?.venue?.address?.city ?? schedMatch?.venue?.city ?? '';
  const venueGeo     = findVenueGeo(venueName);

  const winProbHome  = schedMatch?.winProbHome;
  const winProbAway  = schedMatch?.winProbAway;
  const odds         = schedMatch?.odds ?? null;
  const roundLabel   = schedMatch?.round ?? schedMatch?.group ?? 'Group Stage';
  const goals        = match?.goals ?? [];
  const commentary   = match?.commentary ?? [];

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 16px 32px' }}>
      {/* Back */}
      <div style={{ padding: '16px 0 12px' }}>
        <Link href="/schedule" style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          fontSize: '0.8rem', color: 'var(--muted)', textDecoration: 'none',
        }}>
          <ArrowLeft size={13} /> Back to Schedule
        </Link>
      </div>

      {/* ══ HERO CARD ══ */}
      <div style={{
        borderRadius: 18, overflow: 'hidden', marginBottom: 16,
        position: 'relative',
        background: `linear-gradient(135deg, ${homeColor}22 0%, rgba(8,14,28,0.97) 45%, ${awayColor}22 100%)`,
        border: '1px solid rgba(255,255,255,0.1)',
      }}>
        {/* Top glow strip */}
        <div style={{
          height: 4,
          background: isLive
            ? 'linear-gradient(90deg, var(--live), rgba(239,68,68,0.3))'
            : `linear-gradient(90deg, ${homeColor}, ${awayColor})`,
        }} />

        <div style={{ padding: '20px 20px 16px' }}>
          {/* Round + status row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--muted2)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
              {roundLabel}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {isLive && (
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--live)', fontSize: '0.8rem', fontWeight: 800 }}>
                  <span className="live-dot" /> LIVE · {match?.status?.displayClock}
                </span>
              )}
              {isFinished && <span style={{ fontSize: '0.78rem', color: 'var(--muted2)', fontWeight: 700 }}>Full Time</span>}
              {isUpcoming && istT && (
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--gold)' }}>{istT} IST</span>
              )}
            </div>
          </div>

          {/* Teams + Score */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 16, marginBottom: 16 }}>
            {/* Home */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <TeamFlag iso={homeIso} logo={homeLogo} name={homeName} size={72} />
              <span style={{ fontWeight: 800, fontSize: 'clamp(0.8rem,3vw,1rem)', textAlign: 'center', color: 'var(--text)' }}>{homeName}</span>
              {isFinished && match?.home?.winner && (
                <span style={{ fontSize: '0.65rem', background: 'rgba(245,200,66,0.15)', color: 'var(--gold)', padding: '2px 8px', borderRadius: 999, fontWeight: 700 }}>WINNER</span>
              )}
            </div>

            {/* Centre: score or VS + countdown */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 80 }}>
              {(isLive || isFinished) ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'clamp(2rem,8vw,3.2rem)', fontWeight: 900, fontVariantNumeric: 'tabular-nums' }}>
                  <span style={{ color: match?.home?.winner ? 'var(--gold)' : 'var(--text)' }}>{homeScore ?? 0}</span>
                  <span style={{ color: 'var(--muted)', fontSize: '1.4rem' }}>–</span>
                  <span style={{ color: match?.away?.winner ? 'var(--gold)' : 'var(--text)' }}>{awayScore ?? 0}</span>
                </div>
              ) : (
                <>
                  <div style={{
                    width: 52, height: 52, borderRadius: '50%', border: '2px solid rgba(245,200,66,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.8rem', fontWeight: 800, color: 'var(--gold)',
                    background: 'rgba(245,200,66,0.06)',
                  }}>VS</div>
                  {istD && <div style={{ fontSize: '0.65rem', color: 'var(--muted)', textAlign: 'center' }}>{istD}</div>}
                </>
              )}
            </div>

            {/* Away */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <TeamFlag iso={awayIso} logo={awayLogo} name={awayName} size={72} />
              <span style={{ fontWeight: 800, fontSize: 'clamp(0.8rem,3vw,1rem)', textAlign: 'center', color: 'var(--text)' }}>{awayName}</span>
              {isFinished && match?.away?.winner && (
                <span style={{ fontSize: '0.65rem', background: 'rgba(245,200,66,0.15)', color: 'var(--gold)', padding: '2px 8px', borderRadius: 999, fontWeight: 700 }}>WINNER</span>
              )}
            </div>
          </div>

          {/* Countdown (upcoming only) */}
          {isUpcoming && utcDate && (
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <MatchCountdown utcDate={utcDate} />
            </div>
          )}

          {/* Goals timeline */}
          {goals.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 4 }}>
              {goals.map((g: { time: string; teamId: string; player: string; type: string }, i: number) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem',
                  justifyContent: g.teamId === (homeTeam.id ?? '') ? 'flex-start' : 'flex-end',
                }}>
                  <span>⚽</span>
                  <span style={{ color: 'var(--gold)', fontWeight: 700, minWidth: 30 }}>{g.time}&apos;</span>
                  <span style={{ color: 'var(--text)' }}>{g.player}</span>
                  {g.type !== 'Goal' && <span style={{ color: 'var(--muted)', fontSize: '0.68rem' }}>({g.type})</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ══ INFO STRIP ══ */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, marginBottom: 16 }}>
        {/* Venue */}
        <div className="glass" style={{ padding: '12px 14px' }}>
          <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: 6, fontWeight: 700 }}>
            📍 Venue
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{venueName || 'TBA'}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginTop: 2 }}>{venueCity}</div>
        </div>

        {/* Win probability */}
        {winProbHome != null && winProbAway != null && (
          <div className="glass" style={{ padding: '12px 14px' }}>
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: 8, fontWeight: 700 }}>
              📊 Win Probability
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: 4 }}>
              <span style={{ fontWeight: 700, color: homeColor }}>{homeShort} {winProbHome}%</span>
              <span style={{ fontWeight: 700, color: awayColor }}>{awayShort} {winProbAway}%</span>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: 'var(--surface2)', overflow: 'hidden', display: 'flex' }}>
              <div style={{ width: `${winProbHome}%`, background: homeColor, transition: 'width 0.5s' }} />
              <div style={{ flex: 1, background: awayColor, opacity: 0.5 }} />
            </div>
          </div>
        )}

        {/* Odds */}
        {odds && (
          <div className="glass" style={{ padding: '12px 14px' }}>
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: 6, fontWeight: 700 }}>
              🎰 Odds
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--gold)' }}>{odds}</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--muted)', marginTop: 2 }}>Betting line</div>
          </div>
        )}
      </div>

      {/* Weather widget */}
      {venueGeo && (
        <div style={{ marginBottom: 16 }}>
          <VenueWeather
            venueName={venueName || venueCity}
            lat={venueGeo.lat}
            lon={venueGeo.lon}
            tz={venueGeo.tz}
          />
        </div>
      )}

      {/* ══ MAIN CONTENT GRID ══ */}
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>

        {/* Match Stats */}
        {(match?.home?.statistics?.length > 0) && (
          <div className="glass" style={{ padding: '16px 18px' }}>
            <h2 className="gold-text" style={{ fontWeight: 800, fontSize: '0.85rem', marginBottom: 14 }}>Match Stats</h2>
            {match.home.statistics.map((s: { name: string; label: string; displayValue: string }, i: number) => (
              <StatBar
                key={s.name}
                label={s.label}
                home={s.displayValue}
                away={match.away?.statistics?.[i]?.displayValue ?? '0'}
                hColor={homeColor}
                aColor={awayColor}
              />
            ))}
          </div>
        )}

        {/* Commentary */}
        {commentary.length > 0 && (
          <div className="glass" style={{ padding: '16px 18px', maxHeight: 420, overflowY: 'auto' }}>
            <h2 className="gold-text" style={{ fontWeight: 800, fontSize: '0.85rem', marginBottom: 14 }}>Live Commentary</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {commentary.slice(0, 40).map((c: { time: string; type: string; text: string }, i: number) => (
                <div key={i} style={{ display: 'flex', gap: 8, fontSize: '0.75rem', paddingBottom: 8, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ color: 'var(--gold)', fontWeight: 700, minWidth: 32, fontFamily: 'monospace', flexShrink: 0 }}>{c.time}&apos;</span>
                  <span style={{ flexShrink: 0 }}>{EVENT_ICONS[c.type] ?? '·'}</span>
                  <span style={{ color: c.type === 'goal' ? 'var(--text)' : 'var(--muted)', lineHeight: 1.5 }}>{c.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lineups */}
      {(match?.home?.lineup?.length > 0 || match?.away?.lineup?.length > 0) && (
        <div className="glass" style={{ padding: '16px 18px', marginTop: 12 }}>
          <h2 className="gold-text" style={{ fontWeight: 800, fontSize: '0.85rem', marginBottom: 14 }}>Lineups</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[{ name: homeName, data: match?.home, color: homeColor }, { name: awayName, data: match?.away, color: awayColor }].map(({ name, data, color }) => (
              <div key={name}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10, borderBottom: `2px solid ${color}30`, paddingBottom: 6 }}>
                  {name}
                </div>
                {(data?.lineup ?? []).map((p: { id: string; number: string; position: string; name: string; starter: boolean }) => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.75rem', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ color: 'var(--muted)', minWidth: 18, fontFamily: 'monospace', textAlign: 'center' }}>{p.number}</span>
                    <span style={{ color: 'var(--muted)', minWidth: 22, fontSize: '0.62rem' }}>{p.position}</span>
                    <span style={{ flex: 1, fontWeight: 500 }}>{p.name}</span>
                    {p.starter && <span style={{ fontSize: '0.6rem', background: `${color}20`, color, padding: '1px 5px', borderRadius: 4, fontWeight: 700 }}>XI</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state for upcoming with no data */}
      {isUpcoming && !commentary.length && !match?.home?.statistics?.length && (
        <div className="glass" style={{ padding: '32px 20px', textAlign: 'center', marginTop: 4 }}>
          <div style={{ fontSize: '2rem', marginBottom: 10 }}>⏳</div>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Match Preview</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6 }}>
            Lineups, stats, and live commentary will appear here once the match begins.
            <br />
            {istT && istD && <>Kickoff: <strong style={{ color: 'var(--gold)' }}>{istT} IST</strong> on {istD}</>}
          </div>
        </div>
      )}
    </div>
  );
}
