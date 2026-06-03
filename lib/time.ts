const IST = 'Asia/Kolkata';

export function toIST(utcIso: string): Date {
  return new Date(utcIso);
}

export function istDayKey(utcIso: string): string {
  const d = new Date(utcIso);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: IST,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d); // returns "2026-06-11"
}

export function istTime(utcIso: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(utcIso));
}

export function istDateLabel(utcIso: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST,
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(utcIso));
}

export function istFullDayLabel(dayKey: string): string {
  // dayKey: "2026-06-11" — parse as noon UTC to avoid DST edge cases
  const d = new Date(dayKey + 'T12:00:00Z');
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function countdownParts(utcIso: string): { days: number; hours: number; mins: number; secs: number; past: boolean } {
  const diff = new Date(utcIso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0, past: true };
  const totalSecs = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSecs / 86400),
    hours: Math.floor((totalSecs % 86400) / 3600),
    mins: Math.floor((totalSecs % 3600) / 60),
    secs: totalSecs % 60,
    past: false,
  };
}
