'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';

const Trophy3D = dynamic(() => import('./Trophy3D'), { ssr: false });

export default function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '2.5rem',
      paddingBottom: '3rem',
      minHeight: 480,
    }}>
      {/* Floodlight spotlights */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: -40, left: '-5%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(255,252,200,0.1) 0%, transparent 65%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', top: -40, right: '-5%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(255,252,200,0.1) 0%, transparent 65%)',
          borderRadius: '50%',
        }} />
        {/* Center trophy glow */}
        <div style={{
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: 700, height: 400,
          background: 'radial-gradient(ellipse, rgba(245,200,66,0.1) 0%, transparent 65%)',
        }} />
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 16px' }}>
        <div className="grid md:grid-cols-2 gap-4 items-center">

          {/* Trophy — top on mobile, right on desktop */}
          <div className="md:order-last" style={{ position: 'relative' }}>
            <Trophy3D height={400} />
          </div>

          {/* Text — bottom on mobile, left on desktop */}
          <div className="text-center md:text-left">
            {/* Host badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--muted2)', marginBottom: '1.2rem',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 999, padding: '5px 14px',
            }}>
              🇺🇸 USA · 🇲🇽 Mexico · 🇨🇦 Canada
            </div>

            <h1 style={{
              fontSize: 'clamp(2.4rem, 7vw, 4rem)',
              fontWeight: 900, lineHeight: 1.05,
              marginBottom: '0.9rem',
              letterSpacing: '-0.03em',
              textShadow: '0 2px 20px rgba(0,0,0,0.5)',
            }}>
              <span className="gold-text">FIFA</span><br />
              <span style={{ color: '#e8edf5' }}>World Cup</span>
              <br />
              <span className="gold-text" style={{ fontSize: '1.15em' }}>2026</span>
            </h1>

            {/* Stats row */}
            <div className="flex gap-3 mb-6 justify-center md:justify-start flex-wrap">
              {[['48', 'Teams'], ['104', 'Matches'], ['16', 'Venues'], ['39', 'Days']].map(([n, l]) => (
                <div key={l} style={{
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: 10, padding: '8px 14px', minWidth: 64,
                }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: '0.62rem', color: 'var(--muted2)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 3, fontWeight: 600 }}>{l}</div>
                </div>
              ))}
            </div>

            {/* IST note */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: '0.8rem', color: 'var(--muted2)', marginBottom: '1.8rem',
              background: 'rgba(245,200,66,0.06)', borderRadius: 8,
              padding: '6px 12px', border: '1px solid rgba(245,200,66,0.15)',
            }}>
              🇮🇳 All times in <strong style={{ color: 'var(--gold)' }}>IST (UTC+5:30)</strong>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Link href="/schedule" style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '0.7rem 1.6rem', borderRadius: 12, fontWeight: 800,
                fontSize: '0.875rem',
                background: 'linear-gradient(135deg, #f5c842 0%, #e8930a 100%)',
                color: '#060810',
                boxShadow: '0 4px 24px rgba(245,200,66,0.35)',
                textDecoration: 'none',
                transition: 'transform 0.15s, box-shadow 0.15s',
              }}>
                📅 Full Schedule
              </Link>
              <Link href="/standings" style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '0.7rem 1.4rem', borderRadius: 12, fontWeight: 600,
                fontSize: '0.875rem',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'var(--text)', background: 'rgba(255,255,255,0.05)',
                textDecoration: 'none',
                transition: 'transform 0.15s',
              }}>
                📊 Standings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
