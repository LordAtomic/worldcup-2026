'use client';

const STORAGE_KEY = 'wc26_notif_timers';

export async function requestNotifPermission(): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  const perm = await Notification.requestPermission();
  return perm === 'granted';
}

export function scheduleMatchReminder(matchId: string, teamName: string, opponent: string, utcDate: string, minsBeforeList = [60, 15]) {
  if (typeof window === 'undefined') return;
  const kickoff = new Date(utcDate).getTime();

  for (const minsBefore of minsBeforeList) {
    const fireAt = kickoff - minsBefore * 60 * 1000;
    const delay  = fireAt - Date.now();
    if (delay <= 0) continue;

    const key = `${matchId}_${minsBefore}`;
    // Store scheduled timer keys so we can cancel later
    const stored: Record<string, number> = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}');

    // Clear old timer if re-scheduling
    if (stored[key]) clearTimeout(stored[key]);

    const timerId = window.setTimeout(() => {
      if (Notification.permission !== 'granted') return;
      new Notification(`⚽ ${teamName} kicks off in ${minsBefore} min!`, {
        body: `${teamName} vs ${opponent}`,
        icon: '/trophy-icon.png',
        tag: key,
      });
    }, delay);

    stored[key] = timerId;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }
}

export function cancelMatchReminders(matchId: string) {
  if (typeof window === 'undefined') return;
  const stored: Record<string, number> = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}');
  for (const key of Object.keys(stored)) {
    if (key.startsWith(matchId + '_')) {
      clearTimeout(stored[key]);
      delete stored[key];
    }
  }
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}
