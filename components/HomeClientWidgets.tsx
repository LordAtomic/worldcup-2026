'use client';

import dynamic from 'next/dynamic';

const WCCountdown  = dynamic(() => import('./WCCountdown'),  { ssr: false });
const TriviaWidget = dynamic(() => import('./TriviaWidget'), { ssr: false });

export function HomeCountdown() {
  return <WCCountdown />;
}

export function HomeTrivia() {
  return <TriviaWidget />;
}
