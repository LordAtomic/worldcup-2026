import Link from 'next/link';
import LiveTicker from '@/components/LiveTicker';
import HeroSection from '@/components/HeroSection';
import MatchCard from '@/components/MatchCard';
import { HomeCountdown, HomeTrivia } from '@/components/HomeClientWidgets';
import { Match } from '@/lib/types';

const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

async function getTodayMatches(): Promise<Match[]> {
  try {
    const res  = await fetch(`${BASE}/api/scoreboard`, { cache: 'no-store' });
    const data = await res.json();
    return data.matches ?? [];
  } catch { return []; }
}

async function getUpcomingMatches(): Promise<{ today: Match[]; next: Match[] }> {
  try {
    const res  = await fetch(`${BASE}/api/schedule`, { next: { revalidate: 60 } });
    const data = await res.json();
    const all: Match[] = (data.matches ?? []).filter((m: Match) => !m.isFinished);
    // Group by day
    const days: Map<string, Match[]> = new Map();
    for (const m of all) {
      if (!days.has(m.istDayKey)) days.set(m.istDayKey, []);
      days.get(m.istDayKey)!.push(m);
    }
    const keys   = [...days.keys()].sort();
    const today  = keys[0] ? days.get(keys[0])! : [];
    const next   = keys.slice(1, 3).flatMap(k => days.get(k)!).slice(0, 6);
    return { today, next };
  } catch { return { today: [], next: [] }; }
}

const QUICK_LINKS = [
  { href: '/schedule',  emoji: '📅', label: 'Schedule',  sub: '104 · IST',       color: 'rgba(245,200,66,0.1)' },
  { href: '/standings', emoji: '📊', label: 'Standings', sub: 'Group tables',    color: 'rgba(59,130,246,0.1)' },
  { href: '/bracket',   emoji: '🏆', label: 'Bracket',   sub: 'Knockout',        color: 'rgba(168,85,247,0.1)' },
  { href: '/teams',     emoji: '🌍', label: '48 Teams',  sub: 'All nations',     color: 'rgba(34,197,94,0.1)'  },
  { href: '/leaders',   emoji: '⚽', label: 'Leaders',   sub: 'Top scorers',     color: 'rgba(239,68,68,0.1)'  },
];

function SectionHeader({ title, count, href }: { title: string; count?: number; href?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <h2 style={{ fontSize: '1.05rem', fontWeight: 800, letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: 8 }}>
        {title}
        {count != null && (
          <span style={{ fontSize: '0.7rem', color: 'var(--muted)', fontWeight: 500, background: 'rgba(255,255,255,0.06)', padding: '1px 8px', borderRadius: 999 }}>
            {count}
          </span>
        )}
      </h2>
      {href && <Link href={href} style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 600, textDecoration: 'none' }}>See all →</Link>}
    </div>
  );
}

export default async function Home() {
  const [todayLive, { today: upcoming, next: nextDays }] = await Promise.all([
    getTodayMatches(),
    getUpcomingMatches(),
  ]);

  const hasLive    = todayLive.some(m => m.isLive);
  const showToday  = upcoming.length > 0;
  const showLive   = hasLive;

  return (
    <div>
      <LiveTicker />
      <HeroSection />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 16px' }}>

        {/* World Cup countdown */}
        <div style={{ paddingTop: 20 }}>
          <HomeCountdown />
        </div>

        {/* Quick nav */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginBottom: 28 }}
          className="grid-cols-5 max-[500px]:grid-cols-3">
          {QUICK_LINKS.map(({ href, emoji, label, sub, color }) => (
            <Link key={href} href={href} className="card-hover"
              style={{
                padding: '12px 8px', display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 5, textAlign: 'center',
                textDecoration: 'none', color: 'inherit',
                background: color, borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.07)',
              }}>
              <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>{emoji}</span>
              <span style={{ fontWeight: 700, fontSize: '0.78rem' }}>{label}</span>
              <span style={{ fontSize: '0.6rem', color: 'var(--muted)' }}>{sub}</span>
            </Link>
          ))}
        </div>

        {/* Live now */}
        {showLive && (
          <section style={{ marginBottom: 28 }}>
            <SectionHeader title="🔴 Live Now" count={todayLive.filter(m => m.isLive).length} href="/schedule" />
            <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }}>
              {todayLive.filter(m => m.isLive).map(m => <MatchCard key={m.id} match={m} />)}
            </div>
          </section>
        )}

        {/* Today / upcoming day */}
        {showToday && (
          <section style={{ marginBottom: 28 }}>
            <SectionHeader title={`📅 ${upcoming[0]?.istDate ?? 'Upcoming'}`} count={upcoming.length} href="/schedule" />
            <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }}>
              {upcoming.map(m => <MatchCard key={m.id} match={m} />)}
            </div>
          </section>
        )}

        {/* Next day */}
        {nextDays.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <SectionHeader title="Next Up" count={nextDays.length} href="/schedule" />
            <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }}>
              {nextDays.map(m => <MatchCard key={m.id} match={m} />)}
            </div>
          </section>
        )}

        {/* Full empty state */}
        {!showToday && !showLive && nextDays.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--muted)' }}>
            <p style={{ fontSize: '2rem', marginBottom: 10 }}>⚽</p>
            <p style={{ marginBottom: 8 }}>Tournament starts <strong style={{ color: 'var(--gold)' }}>11 June 2026</strong></p>
            <Link href="/schedule" style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none' }}>View full schedule →</Link>
          </div>
        )}

        {/* Trivia section */}
        <section style={{ marginBottom: 32 }}>
          <SectionHeader title="⚽ Football Trivia" />
          <div className="glass" style={{ padding: '18px 18px 16px', maxWidth: 520 }}>
            <HomeTrivia />
          </div>
        </section>

      </div>
    </div>
  );
}
