'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

// First match: Mexico vs South Africa, June 11 2026 19:00 UTC
const WC_START = new Date('2026-06-11T19:00:00Z');
const WC_END   = new Date('2026-07-19T21:00:00Z');

function getCountdown() {
  const now  = Date.now();
  const diff = WC_START.getTime() - now;
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  return {
    days:  Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    mins:  Math.floor((s % 3600) / 60),
    secs:  s % 60,
  };
}

function FlipUnit({ value, label }: { value: number; label: string }) {
  const prev = useRef(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (prev.current !== value) {
      setFlipping(true);
      prev.current = value;
      const t = setTimeout(() => setFlipping(false), 350);
      return () => clearTimeout(t);
    }
  }, [value]);

  const str = String(value).padStart(2, '0');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <div style={{
        position: 'relative',
        width: 'clamp(52px, 12vw, 80px)',
        height: 'clamp(60px, 14vw, 92px)',
        perspective: 600,
      }}>
        {/* Back half (next value) */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(245,200,66,0.15) 0%, rgba(245,200,66,0.08) 100%)',
          border: '1px solid rgba(245,200,66,0.25)',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 'clamp(1.5rem, 5vw, 2.6rem)',
          fontWeight: 900, fontVariantNumeric: 'tabular-nums',
          color: '#f5c842',
          textShadow: '0 0 20px rgba(245,200,66,0.6)',
          fontFamily: 'monospace',
        }}>
          {str}
        </div>
        {/* Flip overlay */}
        {flipping && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(245,200,66,0.3) 0%, transparent 100%)',
            borderRadius: 10,
            animation: 'flipCard 0.35s ease forwards',
          }} />
        )}
        {/* Centre line */}
        <div style={{
          position: 'absolute', left: 0, right: 0, top: '50%',
          height: 1, background: 'rgba(0,0,0,0.4)', zIndex: 2,
        }} />
      </div>
      <span style={{ fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted2)', fontWeight: 700 }}>
        {label}
      </span>
      <style>{`
        @keyframes flipCard {
          0%   { transform: rotateX(0deg); opacity: 1; }
          100% { transform: rotateX(-90deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default function WCCountdown() {
  const [parts, setParts] = useState(getCountdown());
  const [ballAnim, setBallAnim] = useState<object | null>(null);
  const isStarted = Date.now() >= WC_START.getTime();
  const isEnded   = Date.now() >= WC_END.getTime();

  useEffect(() => {
    if (isStarted) return;
    const id = setInterval(() => setParts(getCountdown()), 1000);
    return () => clearInterval(id);
  }, [isStarted]);

  // Load ball Lottie lazily
  useEffect(() => {
    fetch('/lottie/ball.json').then(r => r.json()).then(setBallAnim).catch(() => {});
  }, []);

  if (isEnded) return null;

  if (isStarted) {
    return (
      <div style={{
        textAlign: 'center', padding: '20px 16px',
        background: 'linear-gradient(135deg, rgba(22,163,74,0.12), rgba(245,200,66,0.08))',
        border: '1px solid rgba(22,163,74,0.25)',
        borderRadius: 16, marginBottom: 28,
      }}>
        <div style={{ fontSize: '1.4rem', marginBottom: 4 }}>⚽</div>
        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#22c55e' }}>
          World Cup 2026 is LIVE!
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 4 }}>
          Tournament runs until 19 July 2026
        </div>
      </div>
    );
  }

  if (!parts) return null;

  return (
    <div style={{
      position: 'relative', overflow: 'hidden',
      borderRadius: 18, marginBottom: 32,
      background: 'linear-gradient(145deg, rgba(8,14,28,0.95) 0%, rgba(12,20,38,0.95) 100%)',
      border: '1px solid rgba(245,200,66,0.2)',
      padding: '24px 20px 20px',
    }}>
      {/* Glow */}
      <div style={{
        position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)',
        width: 400, height: 200, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(245,200,66,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 20 }}>
        {ballAnim ? (
          <div style={{ width: 36, height: 36, flexShrink: 0 }}>
            <Lottie animationData={ballAnim} loop style={{ width: 36, height: 36 }} />
          </div>
        ) : (
          <span style={{ fontSize: '1.4rem' }}>⚽</span>
        )}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted2)', marginBottom: 2 }}>
            FIFA World Cup 2026 Kicks Off In
          </div>
          <div style={{ fontSize: '0.72rem', color: 'rgba(245,200,66,0.7)', fontWeight: 600 }}>
            🇺🇸 USA &nbsp;·&nbsp; 🇲🇽 Mexico &nbsp;·&nbsp; 🇨🇦 Canada &nbsp;·&nbsp; 11 June 2026
          </div>
        </div>
      </div>

      {/* Countdown blocks */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(8px, 3vw, 20px)', alignItems: 'flex-start' }}>
        <FlipUnit value={parts.days}  label="Days"    />
        <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'rgba(245,200,66,0.5)', marginTop: 8 }}>:</div>
        <FlipUnit value={parts.hours} label="Hours"   />
        <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'rgba(245,200,66,0.5)', marginTop: 8 }}>:</div>
        <FlipUnit value={parts.mins}  label="Minutes" />
        <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'rgba(245,200,66,0.5)', marginTop: 8 }}>:</div>
        <FlipUnit value={parts.secs}  label="Seconds" />
      </div>

      {/* First match note */}
      <div style={{ textAlign: 'center', marginTop: 16, fontSize: '0.72rem', color: 'var(--muted)' }}>
        🏟️ First match: <strong style={{ color: 'var(--text)' }}>Mexico vs South Africa</strong>
        &nbsp;·&nbsp; <span style={{ color: 'var(--gold)' }}>00:30 IST</span>, 12 Jun 2026
      </div>
    </div>
  );
}
