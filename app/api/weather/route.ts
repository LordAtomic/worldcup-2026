import { NextRequest, NextResponse } from 'next/server';
import { WMO } from '@/lib/venues';

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get('lat');
  const lon = req.nextUrl.searchParams.get('lon');
  const tz  = req.nextUrl.searchParams.get('tz') ?? 'UTC';
  if (!lat || !lon) return NextResponse.json({ error: 'lat/lon required' }, { status: 400 });

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weathercode,windspeed_10m,apparent_temperature,precipitation_probability&timezone=${encodeURIComponent(tz)}&forecast_days=1`;

  try {
    const res  = await fetch(url, { next: { revalidate: 1800 } });
    const data = await res.json();
    const cur  = data.current ?? {};
    const code = cur.weathercode ?? 0;
    const wmo  = WMO[code] ?? { label: 'Unknown', emoji: '🌡️' };
    return NextResponse.json({
      temp:     Math.round(cur.temperature_2m ?? 0),
      feels:    Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 0),
      wind:     Math.round(cur.windspeed_10m ?? 0),
      precip:   cur.precipitation_probability ?? 0,
      label:    wmo.label,
      emoji:    wmo.emoji,
    });
  } catch {
    return NextResponse.json({ error: 'weather unavailable' }, { status: 503 });
  }
}
