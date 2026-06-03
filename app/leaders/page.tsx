import Image from 'next/image';
import { LeaderCategory } from '@/lib/types';

async function getLeaders(): Promise<LeaderCategory[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'}/api/leaders`, {
      next: { revalidate: 60 },
    });
    const data = await res.json();
    return data.categories ?? [];
  } catch { return []; }
}

export default async function LeadersPage() {
  const categories = await getLeaders();

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 16px' }}>
      <h1 className="text-3xl font-bold mb-2">Tournament Leaders</h1>
      <p className="mb-8" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Top scorers, assists, cards &amp; more</p>

      {categories.length === 0 ? (
        <div className="text-center py-16" style={{ color: 'var(--muted)' }}>
          <p className="text-4xl mb-3">⚽</p>
          <p>Stats will appear once matches kick off on 11 June 2026.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map(cat => (
            <div key={cat.abbreviation} className="glass overflow-hidden">
              <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)' }}>
                <span className="font-bold text-sm gold-text">{cat.name}</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{cat.abbreviation}</span>
              </div>
              <div>
                {cat.leaders.slice(0, 5).map((l, i) => (
                  <div key={l.athlete.id} className="flex items-center gap-3 px-4 py-3 hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                    style={{ borderBottom: i < Math.min(4, cat.leaders.length - 1) ? '1px solid var(--border)' : 'none' }}>
                    <span className="font-mono text-xs w-5 text-center" style={{ color: i === 0 ? 'var(--gold)' : 'var(--muted)' }}>
                      {i + 1}
                    </span>
                    {l.athlete.headshot ? (
                      <Image src={l.athlete.headshot} alt={l.athlete.name} width={32} height={32} className="rounded-full object-cover" unoptimized />
                    ) : (
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
                        👤
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{l.athlete.name}</div>
                      <div className="flex items-center gap-2">
                        {l.team.logo && (
                          <Image src={l.team.logo} alt={l.team.name} width={14} height={14} className="object-contain" unoptimized />
                        )}
                        <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>{l.team.name}</span>
                      </div>
                    </div>
                    <span className="font-bold tabular-nums" style={{ color: 'var(--gold)', fontSize: '1.1rem' }}>
                      {l.displayValue ?? l.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
