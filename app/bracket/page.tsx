const ROUNDS = [
  { id: 'R32', label: 'Round of 32', matches: 16 },
  { id: 'R16', label: 'Round of 16', matches: 8 },
  { id: 'QF',  label: 'Quarter-finals', matches: 4 },
  { id: 'SF',  label: 'Semi-finals', matches: 2 },
  { id: 'F',   label: 'Final', matches: 1 },
];

function Slot({ label }: { label: string }) {
  return (
    <div style={{
      background: 'rgba(16,22,40,0.94)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 8,
      padding: '7px 10px',
      width: 168,
      display: 'flex', flexDirection: 'column', gap: 5,
    }}>
      {[0, 1].map(i => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <div style={{ width: 16, height: 16, borderRadius: 3, background: 'rgba(255,255,255,0.08)', flexShrink: 0 }} />
          <div style={{ height: 7, flex: 1, borderRadius: 4, background: 'rgba(255,255,255,0.06)' }} />
        </div>
      ))}
    </div>
  );
}

export default function BracketPage() {
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 16px' }}>
      <h1 style={{ fontSize: 'clamp(1.4rem,4vw,2rem)', fontWeight: 900, marginBottom: 4, letterSpacing: '-0.02em' }}>
        Knockout Bracket
      </h1>
      <p style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: 24 }}>
        Round of 32 onwards · Fills in after the Group Stage (11–27 June 2026)
      </p>

      {/* Trophy banner */}
      <div style={{
        textAlign: 'center', padding: '24px 16px', marginBottom: 28,
        background: 'linear-gradient(135deg, rgba(245,200,66,0.1), rgba(232,147,10,0.04))',
        border: '1px solid rgba(245,200,66,0.2)', borderRadius: 16,
      }}>
        <div style={{ fontSize: '2.2rem', marginBottom: 6 }}>🏆</div>
        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--gold)' }}>The Road to the Final</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--muted2)', marginTop: 4 }}>
          Final · 19 July 2026 · MetLife Stadium, New York
        </div>
      </div>

      {/* Bracket grid */}
      <div style={{ overflowX: 'auto', paddingBottom: 16 }}>
        <div style={{ display: 'flex', gap: 28, minWidth: 'max-content', alignItems: 'stretch', paddingTop: 8 }}>
          {ROUNDS.map((round, ri) => {
            const gap = Math.pow(2, ri) * 14;
            return (
              <div key={round.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{
                  textAlign: 'center', marginBottom: 14, fontSize: '0.7rem',
                  fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase',
                  letterSpacing: '0.08em', whiteSpace: 'nowrap',
                }}>
                  {round.label}
                </div>
                <div style={{
                  display: 'flex', flexDirection: 'column',
                  gap: gap, justifyContent: 'space-around', flex: 1,
                }}>
                  {Array.from({ length: round.matches }).map((_, i) => (
                    round.id === 'F'
                      ? (
                        <div key={i} style={{
                          background: 'linear-gradient(135deg, rgba(245,200,66,0.12), rgba(16,22,40,0.95))',
                          border: '1px solid rgba(245,200,66,0.35)',
                          borderRadius: 10, padding: '12px 14px', width: 180,
                          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                        }}>
                          <span style={{ fontSize: '1.4rem' }}>🏆</span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--gold)', fontWeight: 700 }}>CHAMPION</span>
                        </div>
                      )
                      : <Slot key={i} label={`${round.id}-${i + 1}`} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.8rem', color: 'var(--muted)' }}>
        32 teams advance from the group stage to the knockout rounds.
      </p>
    </div>
  );
}
