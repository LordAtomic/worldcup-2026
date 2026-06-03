// Server component — no 'use client', no random values
// Pure CSS/SVG stadium night atmosphere

// Deterministic crowd-dot opacity: no Math.random(), stable SSR/CSR
function crowdOpacity(row: number, col: number): string {
  // Pseudo-random but deterministic using prime arithmetic
  const v = ((row * 31 + col * 17) % 9) / 9;
  return (0.04 + v * 0.07).toFixed(3);
}

export default function StadiumBg() {
  return (
    <div aria-hidden style={{
      position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none', overflow: 'hidden',
    }}>

      {/* Night sky gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(175deg, #010407 0%, #050c1a 35%, #061220 60%, #060f18 80%, #071510 100%)',
      }} />

      {/* Left floodlight tower halo */}
      <div style={{
        position: 'absolute', top: -60, left: '4%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,253,220,0.25) 0%, rgba(255,252,180,0.07) 35%, transparent 68%)',
      }} />
      {/* Left beam cone */}
      <div style={{
        position: 'absolute', top: 40, left: '8%',
        width: 0, height: 0,
        borderLeft:  '40px solid transparent',
        borderRight: '280px solid transparent',
        borderTop:   '700px solid rgba(255,253,210,0.022)',
        transform: 'rotate(-8deg)',
        transformOrigin: 'top left',
      }} />

      {/* Right floodlight tower halo */}
      <div style={{
        position: 'absolute', top: -60, right: '4%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,253,220,0.25) 0%, rgba(255,252,180,0.07) 35%, transparent 68%)',
      }} />
      {/* Right beam cone */}
      <div style={{
        position: 'absolute', top: 40, right: '8%',
        width: 0, height: 0,
        borderRight: '40px solid transparent',
        borderLeft:  '280px solid transparent',
        borderTop:   '700px solid rgba(255,253,210,0.022)',
        transform: 'rotate(8deg)',
        transformOrigin: 'top right',
      }} />

      {/* Golden trophy spotlight — centre */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 800, height: 500,
        background: 'radial-gradient(ellipse 50% 40% at 50% 0%, rgba(245,200,66,0.09), transparent)',
      }} />

      {/* Stadium stands + crowd dots */}
      <svg viewBox="0 0 1440 160" style={{ position: 'absolute', bottom: '22%', width: '100%' }}
        preserveAspectRatio="none">
        {/* Left stands block */}
        <rect x="0" y="0" width="300" height="160" fill="#04090f" />
        {/* Right stands block */}
        <rect x="1140" y="0" width="300" height="160" fill="#04090f" />

        {/* Crowd rows — left */}
        {Array.from({ length: 8 }, (_, row) =>
          Array.from({ length: 24 }, (__, col) => (
            <circle key={`l${row}-${col}`}
              cx={10 + col * 11.5}
              cy={10 + row * 17}
              r={2.2}
              fill={`rgba(255,255,255,${crowdOpacity(row, col)})`}
            />
          ))
        )}
        {/* Crowd rows — right */}
        {Array.from({ length: 8 }, (_, row) =>
          Array.from({ length: 24 }, (__, col) => (
            <circle key={`r${row}-${col}`}
              cx={1150 + col * 11.5}
              cy={10 + row * 17}
              r={2.2}
              fill={`rgba(255,255,255,${crowdOpacity(row + 3, col + 5)})`}
            />
          ))
        )}

        {/* Fade edge on left */}
        <rect x="0" y="0" width="300" height="160" fill="url(#fadeL)" />
        {/* Fade edge on right */}
        <rect x="1140" y="0" width="300" height="160" fill="url(#fadeR)" />

        <defs>
          <linearGradient id="fadeL" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#04090f" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#04090f" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="fadeR" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#04090f" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#04090f" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Pitch — perspective foreshortened view from stand level */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: '130%', overflow: 'hidden',
      }}>
        <div style={{
          height: 300,
          transform: 'perspective(480px) rotateX(55deg)',
          transformOrigin: 'bottom center',
          position: 'relative', overflow: 'hidden',
          background: `
            repeating-linear-gradient(
              90deg,
              #0a3818 0px, #0a3818 90px,
              #0c4220 90px, #0c4220 180px
            )
          `,
        }}>
          {/* Outer boundary */}
          <div style={{ position: 'absolute', inset: '4% 3%', border: '2px solid rgba(255,255,255,0.14)' }} />
          {/* Halfway line */}
          <div style={{ position: 'absolute', top: 0, left: '50%', width: 2, height: '100%', background: 'rgba(255,255,255,0.18)' }} />
          {/* Centre circle */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            width: 130, height: 130, borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.14)',
            transform: 'translate(-50%,-50%)',
          }} />
          {/* Centre spot */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            width: 9, height: 9, borderRadius: '50%',
            background: 'rgba(255,255,255,0.3)',
            transform: 'translate(-50%,-50%)',
          }} />
          {/* Left penalty box */}
          <div style={{ position: 'absolute', top: '22%', left: '4%', width: '17%', height: '56%', border: '2px solid rgba(255,255,255,0.12)' }} />
          {/* Right penalty box */}
          <div style={{ position: 'absolute', top: '22%', right: '4%', width: '17%', height: '56%', border: '2px solid rgba(255,255,255,0.12)' }} />
          {/* Pitch glow */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 55% 40% at 50% 50%, rgba(16,180,74,0.12), transparent)',
          }} />
        </div>
      </div>

      {/* Dark vignette to blend stands into the page */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 90% 60% at 50% 35%, transparent 30%, rgba(3,7,14,0.55) 100%)',
      }} />
    </div>
  );
}

