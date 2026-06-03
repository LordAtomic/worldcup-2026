'use client';

import { useState, useEffect } from 'react';
import { countdownParts } from '@/lib/time';

export default function Countdown({ utcDate, compact = false }: { utcDate: string; compact?: boolean }) {
  const [parts, setParts] = useState(() => countdownParts(utcDate));

  useEffect(() => {
    const id = setInterval(() => setParts(countdownParts(utcDate)), 1000);
    return () => clearInterval(id);
  }, [utcDate]);

  if (parts.past) return null;

  if (compact) {
    const { days, hours, mins } = parts;
    if (days > 0) return <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{days}d {hours}h</span>;
    if (hours > 0) return <span style={{ color: 'var(--gold)', fontSize: '0.75rem' }}>{hours}h {mins}m</span>;
    return <span style={{ color: 'var(--gold2)', fontSize: '0.75rem', fontWeight: 600 }}>{mins}m {parts.secs}s</span>;
  }

  const { days, hours, mins, secs } = parts;
  const blocks = days > 0
    ? [{ v: days, u: 'D' }, { v: hours, u: 'H' }, { v: mins, u: 'M' }]
    : [{ v: hours, u: 'H' }, { v: mins, u: 'M' }, { v: secs, u: 'S' }];

  return (
    <div className="flex items-center gap-1">
      {blocks.map(({ v, u }) => (
        <div key={u} className="flex flex-col items-center" style={{ minWidth: '2.5rem' }}>
          <span className="font-mono font-bold text-sm" style={{ color: 'var(--gold)' }}>
            {String(v).padStart(2, '0')}
          </span>
          <span style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>{u}</span>
        </div>
      ))}
    </div>
  );
}
