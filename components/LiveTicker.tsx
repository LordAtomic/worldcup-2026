'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Match } from '@/lib/types';

export default function LiveTicker() {
  const [liveMatches, setLive] = useState<Match[]>([]);

  useEffect(() => {
    const poll = async () => {
      try {
        const res = await fetch('/api/scoreboard');
        const data = await res.json();
        setLive(data.live ?? []);
      } catch { /* ignore */ }
    };
    poll();
    const id = setInterval(poll, 30_000);
    return () => clearInterval(id);
  }, []);

  if (liveMatches.length === 0) return null;

  return (
    <div style={{
      background: 'linear-gradient(90deg, rgba(239,68,68,0.1) 0%, rgba(239,68,68,0.04) 100%)',
      borderBottom: '1px solid rgba(239,68,68,0.18)',
      padding: '7px 16px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16, overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', fontWeight: 800, color: 'var(--live)', whiteSpace: 'nowrap', flexShrink: 0 }}>
          <span className="live-dot" /> LIVE
        </span>
        {liveMatches.map(m => (
          <Link key={m.id} href={`/match/${m.id}`}
            style={{ display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', textDecoration: 'none', color: 'inherit', flexShrink: 0, fontSize: '0.8rem' }}>
            <span style={{ fontWeight: 600, color: 'var(--muted2)' }}>{m.home.short}</span>
            <span style={{ fontWeight: 900, color: 'var(--gold)', fontSize: '0.9rem', letterSpacing: '-0.01em' }}>
              {m.home.score ?? 0} – {m.away.score ?? 0}
            </span>
            <span style={{ fontWeight: 600, color: 'var(--muted2)' }}>{m.away.short}</span>
            {m.clock && <span style={{ color: 'var(--live)', fontSize: '0.68rem', fontWeight: 700 }}>{m.clock}&apos;</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
