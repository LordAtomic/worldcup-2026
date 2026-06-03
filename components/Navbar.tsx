'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Trophy, Calendar, BarChart2, GitBranch, Users, Award } from 'lucide-react';

const links = [
  { href: '/',           label: 'Home',      icon: Trophy },
  { href: '/schedule',   label: 'Schedule',  icon: Calendar },
  { href: '/standings',  label: 'Standings', icon: BarChart2 },
  { href: '/bracket',    label: 'Bracket',   icon: GitBranch },
  { href: '/teams',      label: 'Teams',     icon: Users },
  { href: '/leaders',    label: 'Leaders',   icon: Award },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop top nav */}
      <nav style={{
        background: 'rgba(6,8,16,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div className="flex items-center h-14" style={{ maxWidth: 1280, margin: '0 auto', padding: '0 16px' }}>
          {/* Logo (left) */}
          <Link href="/" className="flex items-center gap-2 font-bold text-base" style={{ flexShrink: 0 }}>
            <span style={{ fontSize: '1.3rem' }}>🏆</span>
            <span className="gold-text font-extrabold tracking-tight">WC 2026</span>
          </Link>

          {/* Desktop links (centered) */}
          <div className="hidden md:flex items-center justify-center gap-1" style={{ flex: 1 }}>
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || (href !== '/' && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-2 rounded-lg font-medium transition-all"
                  style={{
                    fontSize: '0.875rem',
                    padding: '6px 14px',
                    color:      active ? 'var(--gold)' : 'var(--muted2)',
                    background: active ? 'rgba(245,200,66,0.12)' : 'transparent',
                  }}
                >
                  <Icon size={15} strokeWidth={active ? 2.5 : 1.8} />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* IST badge (right) */}
          <div className="hidden md:flex items-center gap-1.5 text-xs px-3 py-1 rounded-full" style={{
            flexShrink: 0, background: 'var(--gold-dim)', color: 'var(--gold)',
            border: '1px solid rgba(245,200,66,0.2)', fontWeight: 700,
          }}>
            🇮🇳 IST
          </div>

          {/* Spacer pushes mobile toggle right (mobile uses bottom nav, so just balance) */}
          <div className="md:hidden" style={{ flex: 1 }} />
        </div>
      </nav>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 mobile-pad"
        style={{
          background: 'rgba(6,8,16,0.97)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderTop: '1px solid var(--border)',
        }}>
        <div className="grid grid-cols-6 h-14">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-center justify-center gap-0.5 transition-all"
                style={{ color: active ? 'var(--gold)' : 'var(--muted)' }}
              >
                <Icon size={active ? 20 : 18} strokeWidth={active ? 2.5 : 1.8} />
                <span style={{ fontSize: '0.55rem', fontWeight: active ? 700 : 400, letterSpacing: '0.02em' }}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
