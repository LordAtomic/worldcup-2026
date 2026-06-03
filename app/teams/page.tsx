'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Team } from '@/lib/types';
import FavoriteStar from '@/components/FavoriteStar';
import { Search, X } from 'lucide-react';

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/teams').then(r => r.json()).then(d => { setTeams(d.teams ?? []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const filtered = teams.filter(t =>
    !search ||
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.abbreviation.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 16px' }}>
      <h1 style={{ fontSize: 'clamp(1.4rem,4vw,2rem)', fontWeight: 900, marginBottom: 4, letterSpacing: '-0.02em' }}>48 Teams</h1>
      <p style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: 20 }}>All nations competing at FIFA World Cup 2026</p>

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, maxWidth: 320, marginBottom: 20,
        background: 'var(--surface2)', borderRadius: 10, padding: '9px 14px', border: '1px solid var(--border)',
      }}>
        <Search size={14} style={{ color: 'var(--muted)', flexShrink: 0 }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teams…"
          style={{ background: 'transparent', outline: 'none', fontSize: '0.875rem', color: 'var(--text)', border: 'none', width: '100%' }} />
        {search && <button onClick={() => setSearch('')} style={{ color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}><X size={12} /></button>}
      </div>

      {loading ? (
        <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))' }}>
          {[...Array(24)].map((_, i) => <div key={i} className="skeleton" style={{ height: 110, borderRadius: 12 }} />)}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))' }}>
          {filtered.map(team => (
            <div key={team.id} className="glass card-hover"
              style={{
                padding: '14px 10px', display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 8, textAlign: 'center',
                borderTop: `3px solid ${team.color}`,
              }}>
              <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {team.logo ? (
                  <Image src={team.logo} alt={team.name} width={40} height={40} style={{ objectFit: 'contain' }} unoptimized />
                ) : (
                  <span style={{ fontSize: '2rem' }}>🌍</span>
                )}
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.78rem', lineHeight: 1.3, color: 'var(--text)' }}>{team.name}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: '0.62rem', color: 'var(--muted)', background: 'var(--surface2)', padding: '1px 6px', borderRadius: 999, fontWeight: 600 }}>
                  {team.abbreviation}
                </span>
                <FavoriteStar teamId={team.id} size={12} />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--muted)' }}>
          No teams found for &ldquo;{search}&rdquo;
        </div>
      )}
    </div>
  );
}
