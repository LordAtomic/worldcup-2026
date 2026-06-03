import Image from 'next/image';
import { Group, StandingsRow } from '@/lib/types';

async function getStandings(): Promise<Group[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'}/api/standings`, { next: { revalidate: 60 } });
    const data = await res.json();
    return data.groups ?? [];
  } catch { return []; }
}

const COL = { W: '#22c55e', D: '#f59e0b', L: '#ef4444' };

function StandingsTable({ group }: { group: Group }) {
  return (
    <div className="glass" style={{ overflow: 'hidden' }}>
      <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="gold-text" style={{ fontWeight: 800, fontSize: '0.9rem' }}>{group.group}</span>
        <span style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>Top 2 advance</span>
      </div>
      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)' }}>
              {['#', 'Team', 'P', 'W', 'D', 'L', 'GD', 'Pts'].map(h => (
                <th key={h} style={{ padding: '8px 10px', textAlign: h === 'Team' ? 'left' : 'center', color: 'var(--muted)', fontWeight: 600, fontSize: '0.68rem', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group.entries.map((row: StandingsRow, i: number) => (
              <tr key={row.teamId}
                style={{
                  borderBottom: i < group.entries.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  background: i < 2 ? 'rgba(245,200,66,0.025)' : 'transparent',
                }}>
                <td style={{ padding: '9px 10px', textAlign: 'center', fontWeight: 700, color: i < 2 ? 'var(--gold)' : 'var(--muted)', fontSize: '0.78rem' }}>
                  {i < 2 ? '●' : row.position ?? i + 1}
                </td>
                <td style={{ padding: '9px 10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    {row.logo && <Image src={row.logo} alt={row.team} width={18} height={18} style={{ objectFit: 'contain', flexShrink: 0 }} unoptimized />}
                    <span style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{row.teamShort || row.team}</span>
                  </div>
                </td>
                <td style={{ padding: '9px 10px', textAlign: 'center', color: 'var(--muted2)' }}>{row.played}</td>
                <td style={{ padding: '9px 10px', textAlign: 'center', color: COL.W }}>{row.wins}</td>
                <td style={{ padding: '9px 10px', textAlign: 'center', color: COL.D }}>{row.draws}</td>
                <td style={{ padding: '9px 10px', textAlign: 'center', color: COL.L }}>{row.losses}</td>
                <td style={{ padding: '9px 10px', textAlign: 'center', color: row.goalDifference > 0 ? COL.W : row.goalDifference < 0 ? COL.L : 'var(--text)' }}>
                  {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                </td>
                <td style={{ padding: '9px 10px', textAlign: 'center', fontWeight: 800, color: 'var(--gold)', fontSize: '0.95rem' }}>{row.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default async function StandingsPage() {
  const groups = await getStandings();
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 16px' }}>
      <h1 style={{ fontSize: 'clamp(1.4rem,4vw,2rem)', fontWeight: 900, marginBottom: 4, letterSpacing: '-0.02em' }}>Group Standings</h1>
      <p style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: 24 }}>FIFA World Cup 2026 · Updated live · ● = Qualified</p>

      {groups.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--muted)' }}>
          <p style={{ fontSize: '2.5rem', marginBottom: 12 }}>📊</p>
          <p>Standings appear once the tournament begins on 11 June 2026.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}>
          {groups.map(g => <StandingsTable key={g.group} group={g} />)}
        </div>
      )}
    </div>
  );
}
