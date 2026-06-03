'use client';

import { useState, useEffect } from 'react';
import { Bell, X } from 'lucide-react';
import { requestNotifPermission, scheduleMatchReminder } from '@/lib/notifications';
import { useFavorites } from '@/lib/favorites';
import { Match } from '@/lib/types';

export default function NotificationBanner({ matches }: { matches: Match[] }) {
  const [perm, setPerm] = useState<NotificationPermission>('default');
  const [dismissed, setDismissed] = useState(false);
  const { favorites } = useFavorites();

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPerm(Notification.permission);
    }
  }, []);

  // Re-schedule reminders whenever favorites change
  useEffect(() => {
    if (perm !== 'granted' || favorites.length === 0) return;
    for (const m of matches) {
      if (m.isFinished || m.isLive) continue;
      if (favorites.includes(m.home.id) || favorites.includes(m.away.id)) {
        const favTeam = favorites.includes(m.home.id) ? m.home : m.away;
        const opp     = favorites.includes(m.home.id) ? m.away : m.home;
        scheduleMatchReminder(m.id, favTeam.name, opp.name, m.utcDate);
      }
    }
  }, [favorites, matches, perm]);

  const handleEnable = async () => {
    const granted = await requestNotifPermission();
    setPerm(granted ? 'granted' : 'denied');
  };

  if (perm === 'granted' || perm === 'denied' || dismissed) return null;

  return (
    <div className="flex items-center justify-between gap-4 mb-6 p-4 rounded-xl"
      style={{ background: 'rgba(245,200,66,0.06)', border: '1px solid rgba(245,200,66,0.2)' }}>
      <div className="flex items-center gap-3">
        <Bell size={18} style={{ color: 'var(--gold)' }} />
        <span className="text-sm">
          <strong style={{ color: 'var(--gold)' }}>Get match reminders!</strong>
          {' '}Star your favorite teams and we&apos;ll notify you 60 min &amp; 15 min before kick-off.
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handleEnable}
          className="text-sm px-4 py-1.5 rounded-lg font-semibold transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, var(--gold), var(--gold2))', color: '#0a0e1a' }}
        >
          Enable
        </button>
        <button onClick={() => setDismissed(true)} style={{ color: 'var(--muted)' }} aria-label="Dismiss">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
