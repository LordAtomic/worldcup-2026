'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { Match } from '@/lib/types';
import Countdown from './Countdown';
import FavoriteStar from './FavoriteStar';

function TeamLogo({ logo, name, size = 32 }: { logo: string; name: string; size?: number }) {
  if (!logo) return <span style={{ fontSize: size * 0.7 }}>🌍</span>;
  return (
    <div style={{ width: size, height: size, flexShrink: 0 }}>
      <Image
        src={logo} alt={name} width={size} height={size}
        style={{ objectFit: 'contain', width: '100%', height: '100%' }}
        onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
        unoptimized
      />
    </div>
  );
}

export default function MatchCard({ match }: { match: Match }) {
  const { id, isLive, isFinished, home, away, istTime, status, clock, venue, round, group, utcDate, winProbHome, winProbAway } = match;

  const accent = isLive
    ? 'var(--live)'
    : `linear-gradient(90deg, ${home.color ?? '#336699'}, ${away.color ?? '#669933'})`;

  return (
    <Link href={`/match/${id}`}
      className="card-hover block"
      style={{
        background: isLive
          ? 'linear-gradient(145deg, rgba(239,68,68,0.08) 0%, rgba(16,22,40,0.96) 60%)'
          : 'rgba(16,22,40,0.94)',
        border: `1px solid ${isLive ? 'rgba(239,68,68,0.35)' : 'rgba(255,255,255,0.1)'}`,
        borderRadius: 14,
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
      }}
    >
      {/* Top accent line by team colour */}
      <div style={{ height: 3, background: accent }} />

      <div style={{ padding: '13px 14px 11px' }}>
        {/* Row 1: round label + status */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontSize: '0.64rem', color: 'var(--muted2)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
            {group ?? round ?? 'Group Stage'}
          </span>

          {isLive ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.72rem', fontWeight: 800, color: 'var(--live)' }}>
              <span className="live-dot" />
              LIVE {clock ? `${clock}` : ''}
            </span>
          ) : isFinished ? (
            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--muted2)', background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: 999 }}>
              FT
            </span>
          ) : (
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--gold)' }}>
              {istTime} <span style={{ fontSize: '0.62rem', opacity: 0.7 }}>IST</span>
            </span>
          )}
        </div>

        {/* Row 2: Teams + score — stacked names for readability */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 10 }}>
          {/* Home team */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <TeamLogo logo={home.logo} name={home.name} size={40} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 0, maxWidth: '100%' }}>
              <span style={{
                fontWeight: 800, fontSize: '0.92rem', lineHeight: 1.1,
                color: home.winner ? 'var(--gold)' : 'var(--text)',
              }}>
                {home.short || home.name}
              </span>
              <FavoriteStar teamId={home.id} size={12} />
            </div>
            <span style={{ fontSize: '0.62rem', color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>
              {home.name}
            </span>
          </div>

          {/* Score / VS / Countdown */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 54 }}>
            {(isLive || isFinished) ? (
              <div className="score-display" style={{
                display: 'flex', alignItems: 'center', gap: 5,
                fontSize: '1.7rem', fontWeight: 900, lineHeight: 1,
              }}>
                <span style={{ color: home.winner ? 'var(--gold)' : 'var(--text)' }}>{home.score ?? 0}</span>
                <span style={{ color: 'var(--muted)', fontSize: '1rem' }}>:</span>
                <span style={{ color: away.winner ? 'var(--gold)' : 'var(--text)' }}>{away.score ?? 0}</span>
              </div>
            ) : (
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(245,200,66,0.1)',
                border: '1px solid rgba(245,200,66,0.25)',
                fontSize: '0.68rem', fontWeight: 800, color: 'var(--gold)',
              }}>
                VS
              </div>
            )}
            {!isLive && !isFinished && (
              <div style={{ marginTop: 6 }}>
                <Countdown utcDate={utcDate} compact />
              </div>
            )}
          </div>

          {/* Away team */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <TeamLogo logo={away.logo} name={away.name} size={40} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 0, maxWidth: '100%' }}>
              <FavoriteStar teamId={away.id} size={12} />
              <span style={{
                fontWeight: 800, fontSize: '0.92rem', lineHeight: 1.1,
                color: away.winner ? 'var(--gold)' : 'var(--text)',
              }}>
                {away.short || away.name}
              </span>
            </div>
            <span style={{ fontSize: '0.62rem', color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>
              {away.name}
            </span>
          </div>
        </div>

        {/* Win probability bar */}
        {winProbHome != null && winProbAway != null && (
          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.64rem', color: 'var(--muted2)', marginBottom: 4 }}>
              <span style={{ fontWeight: 700 }}>{winProbHome}%</span>
              <span style={{ fontSize: '0.58rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Win Prob</span>
              <span style={{ fontWeight: 700 }}>{winProbAway}%</span>
            </div>
            <div style={{ height: 4, borderRadius: 999, background: 'var(--surface2)', overflow: 'hidden', display: 'flex' }}>
              <div style={{ width: `${winProbHome}%`, background: `linear-gradient(90deg, ${home.color}, var(--gold2))`, transition: 'width 0.5s' }} />
            </div>
          </div>
        )}

        {/* Venue footer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 11, paddingTop: 9, borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.66rem', color: 'var(--muted)' }}>
          <MapPin size={9} style={{ flexShrink: 0 }} />
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {venue.name ? `${venue.name}, ${venue.city}` : status}
          </span>
        </div>
      </div>
    </Link>
  );
}
