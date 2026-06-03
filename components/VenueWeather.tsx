'use client';

import { useState, useEffect } from 'react';

interface Weather {
  temp: number;
  feels: number;
  wind: number;
  precip: number;
  label: string;
  emoji: string;
}

export default function VenueWeather({ venueName, lat, lon, tz }: {
  venueName: string;
  lat: number;
  lon: number;
  tz: string;
}) {
  const [wx, setWx] = useState<Weather | null>(null);

  useEffect(() => {
    fetch(`/api/weather?lat=${lat}&lon=${lon}&tz=${encodeURIComponent(tz)}`)
      .then(r => r.json())
      .then(d => { if (!d.error) setWx(d); })
      .catch(() => {});
  }, [lat, lon, tz]);

  if (!wx) return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      fontSize: '0.78rem', color: 'var(--muted)',
      padding: '8px 12px', borderRadius: 8,
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
    }}>
      <span>🌡️</span> <span style={{ animation: 'pulse 1.5s ease-in-out infinite', display: 'inline-block' }}>Loading weather…</span>
    </div>
  );

  return (
    <div style={{
      display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8,
      padding: '8px 12px', borderRadius: 10,
      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
      fontSize: '0.78rem',
    }}>
      <span style={{ fontSize: '1.1rem' }}>{wx.emoji}</span>
      <span style={{ fontWeight: 700, color: 'var(--text)' }}>{wx.temp}°C</span>
      <span style={{ color: 'var(--muted2)' }}>{wx.label}</span>
      <span style={{ color: 'var(--muted)', fontSize: '0.7rem' }}>·</span>
      <span style={{ color: 'var(--muted)' }}>💨 {wx.wind} km/h</span>
      {wx.precip > 0 && <span style={{ color: '#60a5fa', fontSize: '0.7rem' }}>🌧️ {wx.precip}%</span>}
      <span style={{ marginLeft: 'auto', fontSize: '0.65rem', color: 'var(--muted)', whiteSpace: 'nowrap' }}>
        📍 {venueName}
      </span>
    </div>
  );
}
