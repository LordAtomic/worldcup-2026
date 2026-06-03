'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { MatchesByDay, Match } from '@/lib/types';
import MatchCard from '@/components/MatchCard';
import { useFavorites } from '@/lib/favorites';
import { Search, Star, Radio, ChevronDown, X } from 'lucide-react';
import NotificationBanner from '@/components/NotificationBanner';

export default function SchedulePage() {
  const [days, setDays] = useState<MatchesByDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showFavs, setShowFavs] = useState(false);
  const [showLive, setShowLive] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState('');
  const dayRefs = useRef<Record<string, HTMLElement | null>>({});
  const { favorites } = useFavorites();

  useEffect(() => {
    fetch('/api/schedule')
      .then(r => r.json())
      .then(d => { setDays(d.days ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const groups = useMemo(() => {
    const s = new Set<string>();
    for (const day of days) for (const m of day.matches) if (m.group) s.add(m.group);
    return [...s].sort();
  }, [days]);

  const filterMatch = (m: Match) => {
    if (showLive && !m.isLive) return false;
    if (showFavs && !favorites.includes(m.home.id) && !favorites.includes(m.away.id)) return false;
    if (selectedGroup && m.group !== selectedGroup) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!m.home.name.toLowerCase().includes(q) &&
          !m.away.name.toLowerCase().includes(q) &&
          !(m.venue.city ?? '').toLowerCase().includes(q)) return false;
    }
    return true;
  };

  const filteredDays = days.map(day => ({
    ...day,
    matches: day.matches.filter(filterMatch),
  })).filter(day => day.matches.length > 0);

  const activeFilters = [showFavs, showLive, !!selectedGroup, !!search].filter(Boolean).length;

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 16px' }}>
      {/* Header */}
      <div style={{ padding: '24px 0 16px', borderBottom: '1px solid var(--border)', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h1 style={{ fontSize: 'clamp(1.4rem,4vw,2rem)', fontWeight: 900, letterSpacing: '-0.02em' }}>
              Match Schedule
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.8rem', marginTop: 2 }}>
              104 matches · 11 Jun – 19 Jul 2026 · All times IST (UTC+5:30)
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--gold-dim)', border: '1px solid rgba(245,200,66,0.25)', borderRadius: 999, padding: '4px 12px', fontSize: '0.78rem', fontWeight: 700, color: 'var(--gold)' }}>
            🇮🇳 IST
          </div>
        </div>
      </div>

      <NotificationBanner matches={days.flatMap(d => d.matches)} />

      {/* Filters bar */}
      <div className="glass" style={{ padding: '10px 14px', marginBottom: 20, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 160,
          background: 'var(--surface2)', borderRadius: 8, padding: '7px 12px',
          border: '1px solid var(--border)',
        }}>
          <Search size={13} style={{ color: 'var(--muted)', flexShrink: 0 }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search team or city…"
            style={{ background: 'transparent', outline: 'none', fontSize: '0.85rem', color: 'var(--text)', border: 'none', width: '100%' }}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ color: 'var(--muted)', flexShrink: 0 }}>
              <X size={12} />
            </button>
          )}
        </div>

        {/* Group select */}
        {groups.length > 0 && (
          <div style={{ position: 'relative' }}>
            <select value={selectedGroup} onChange={e => setSelectedGroup(e.target.value)}
              style={{
                appearance: 'none', WebkitAppearance: 'none',
                background: 'var(--surface2)', border: '1px solid var(--border)',
                color: selectedGroup ? 'var(--text)' : 'var(--muted)',
                borderRadius: 8, padding: '7px 28px 7px 12px',
                fontSize: '0.82rem', cursor: 'pointer', outline: 'none',
              }}>
              <option value="">All Groups</option>
              {groups.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            <ChevronDown size={11} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', pointerEvents: 'none' }} />
          </div>
        )}

        {/* Favorites toggle */}
        <button onClick={() => setShowFavs(v => !v)} style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '7px 12px', borderRadius: 8, fontSize: '0.82rem', fontWeight: 600,
          background: showFavs ? 'rgba(245,200,66,0.12)' : 'var(--surface2)',
          border: `1px solid ${showFavs ? 'rgba(245,200,66,0.35)' : 'var(--border)'}`,
          color: showFavs ? 'var(--gold)' : 'var(--muted)',
          cursor: 'pointer', transition: 'all 0.15s',
        }}>
          <Star size={12} fill={showFavs ? 'var(--gold)' : 'none'} strokeWidth={2} />
          Favs
        </button>

        {/* Live toggle */}
        <button onClick={() => setShowLive(v => !v)} style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '7px 12px', borderRadius: 8, fontSize: '0.82rem', fontWeight: 600,
          background: showLive ? 'rgba(239,68,68,0.1)' : 'var(--surface2)',
          border: `1px solid ${showLive ? 'rgba(239,68,68,0.35)' : 'var(--border)'}`,
          color: showLive ? 'var(--live)' : 'var(--muted)',
          cursor: 'pointer', transition: 'all 0.15s',
        }}>
          <Radio size={12} strokeWidth={2} />
          Live
        </button>

        {activeFilters > 0 && (
          <button onClick={() => { setSearch(''); setShowFavs(false); setShowLive(false); setSelectedGroup(''); }}
            style={{ fontSize: '0.75rem', color: 'var(--muted)', cursor: 'pointer', textDecoration: 'underline', background: 'none', border: 'none' }}>
            Clear ({activeFilters})
          </button>
        )}
      </div>

      {/* Day scroll strip */}
      {!loading && days.length > 0 && (
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 12, marginBottom: 8 }}>
          {days.map(day => {
            const hasLive = day.matches.some(m => m.isLive);
            return (
              <button
                key={day.dayKey}
                onClick={() => dayRefs.current[day.dayKey]?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                style={{
                  flexShrink: 0, padding: '6px 14px', borderRadius: 999, fontSize: '0.75rem',
                  fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap',
                  background: hasLive ? 'rgba(239,68,68,0.12)' : 'var(--surface2)',
                  border: `1px solid ${hasLive ? 'rgba(239,68,68,0.3)' : 'var(--border)'}`,
                  color: hasLive ? 'var(--live)' : 'var(--muted2)',
                }}
              >
                {hasLive && <span className="live-dot" style={{ marginRight: 5 }} />}
                {day.dayLabel.split(' ').slice(0, 2).join(' ')}
              </button>
            );
          })}
        </div>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }}>
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: 140 }} />)}
        </div>
      )}

      {!loading && filteredDays.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--muted)' }}>
          <p style={{ fontSize: '2.5rem', marginBottom: 10 }}>⚽</p>
          <p>No matches match your filters.</p>
          {activeFilters > 0 && (
            <button onClick={() => { setSearch(''); setShowFavs(false); setShowLive(false); setSelectedGroup(''); }}
              style={{ marginTop: 12, color: 'var(--gold)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem' }}>
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Days */}
      {filteredDays.map(day => (
        <section key={day.dayKey} style={{ marginBottom: 32 }}
          ref={el => { dayRefs.current[day.dayKey] = el; }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, paddingTop: 4 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <h2 style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--muted2)', textTransform: 'uppercase', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
              {day.dayLabel}
            </h2>
            <span style={{ fontSize: '0.7rem', color: 'var(--muted)', background: 'var(--surface2)', padding: '2px 8px', borderRadius: 999 }}>
              {day.matches.length}
            </span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>
          <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }}>
            {day.matches.map(m => <MatchCard key={m.id} match={m} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
