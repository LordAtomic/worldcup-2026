'use client';

import { useState, useEffect, Fragment } from 'react';
import { countdownParts } from '@/lib/time';

export default function MatchCountdown({ utcDate }: { utcDate: string }) {
  const [parts, setParts] = useState(() => countdownParts(utcDate));

  useEffect(() => {
    const id = setInterval(() => setParts(countdownParts(utcDate)), 1000);
    return () => clearInterval(id);
  }, [utcDate]);

  if (parts.past) return (
    <div style={{ fontSize: '0.78rem', color: 'var(--live)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
      <span className="live-dot" /> Match has started
    </div>
  );

  const blocks = parts.days > 0
    ? [{ v: parts.days, u: 'Days' }, { v: parts.hours, u: 'Hours' }, { v: parts.mins, u: 'Min' }]
    : [{ v: parts.hours, u: 'Hours' }, { v: parts.mins, u: 'Min' }, { v: parts.secs, u: 'Sec' }];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ fontSize: '0.65rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        Kicks off in
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        {blocks.map(({ v, u }, i) => (
          <Fragment key={u}>
            {i > 0 && (
              <span style={{ fontSize: '1.2rem', fontWeight: 900, color: 'rgba(245,200,66,0.4)', marginTop: 4 }}>:</span>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
              <div style={{
                minWidth: 52, height: 52, borderRadius: 10,
                background: 'rgba(245,200,66,0.08)', border: '1px solid rgba(245,200,66,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', fontWeight: 900, color: 'var(--gold)',
                fontVariantNumeric: 'tabular-nums', fontFamily: 'monospace',
              }}>
                {String(v).padStart(2, '0')}
              </div>
              <span style={{ fontSize: '0.58rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{u}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
