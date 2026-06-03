'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';

const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

interface TriviaQ {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function TriviaWidget() {
  const [questions, setQuestions] = useState<TriviaQ[]>([]);
  const [idx, setIdx]         = useState(0);
  const [choices, setChoices] = useState<string[]>([]);
  const [picked, setPicked]   = useState<string | null>(null);
  const [score, setScore]     = useState(0);
  const [done, setDone]       = useState(false);
  const [celebAnim, setCelebAnim] = useState<object | null>(null);
  const [showCelebrate, setShowCelebrate] = useState(false);

  const fetchQ = useCallback(async () => {
    try {
      const res = await fetch('/api/trivia?amount=5');
      const d   = await res.json();
      setQuestions(d.questions ?? []);
      setIdx(0); setScore(0); setPicked(null); setDone(false);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => { fetchQ(); }, [fetchQ]);

  useEffect(() => {
    fetch('/lottie/celebrate.json').then(r => r.json()).then(setCelebAnim).catch(() => {});
  }, []);

  useEffect(() => {
    if (questions[idx]) {
      setChoices(shuffle([questions[idx].correct_answer, ...questions[idx].incorrect_answers]));
      setPicked(null);
    }
  }, [idx, questions]);

  const pick = (choice: string) => {
    if (picked) return;
    setPicked(choice);
    const correct = choice === questions[idx].correct_answer;
    if (correct) {
      setScore(s => s + 1);
      setShowCelebrate(true);
      setTimeout(() => setShowCelebrate(false), 1800);
    }
    setTimeout(() => {
      if (idx + 1 >= questions.length) setDone(true);
      else setIdx(i => i + 1);
    }, 1600);
  };

  if (!questions.length) return (
    <div style={{ padding: 20, textAlign: 'center', color: 'var(--muted)', fontSize: '0.85rem' }}>
      ⚽ Loading trivia…
    </div>
  );

  if (done) return (
    <div style={{ textAlign: 'center', padding: 24, position: 'relative' }}>
      {showCelebrate && celebAnim && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Lottie animationData={celebAnim} loop={false} style={{ width: 160, height: 160 }} />
        </div>
      )}
      <div style={{ fontSize: '2rem', marginBottom: 8 }}>
        {score === questions.length ? '🏆' : score >= questions.length / 2 ? '⚽' : '😅'}
      </div>
      <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: 4, color: 'var(--text)' }}>
        {score}/{questions.length} correct
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 16 }}>
        {score === questions.length ? 'Perfect! World Cup expert!' : score >= 3 ? 'Great knowledge!' : 'Keep practicing!'}
      </div>
      <button onClick={fetchQ} style={{
        padding: '8px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
        background: 'linear-gradient(135deg, var(--gold), var(--gold2))', color: '#060810', border: 'none',
      }}>
        Play Again
      </button>
    </div>
  );

  const q = questions[idx];
  if (!q) return null;

  return (
    <div style={{ position: 'relative' }}>
      {showCelebrate && celebAnim && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Lottie animationData={celebAnim} loop={false} style={{ width: 140, height: 140 }} />
        </div>
      )}
      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.72rem', color: 'var(--muted)' }}>
        <span>Question {idx + 1}/{questions.length}</span>
        <span>Score: <strong style={{ color: 'var(--gold)' }}>{score}</strong></span>
      </div>
      <div style={{ height: 3, background: 'var(--surface2)', borderRadius: 999, marginBottom: 14, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${((idx + 1) / questions.length) * 100}%`, background: 'linear-gradient(90deg, var(--gold), var(--gold2))', transition: 'width 0.3s', borderRadius: 999 }} />
      </div>

      {/* Question */}
      <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text)', marginBottom: 14, lineHeight: 1.5 }}>
        {q.question}
      </p>

      {/* Choices */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {choices.map((c, i) => {
          const isCorrect = c === q.correct_answer;
          const isPicked  = c === picked;
          let bg = 'rgba(255,255,255,0.04)';
          let border = '1px solid var(--border)';
          let color = 'var(--text)';
          if (picked) {
            if (isCorrect)  { bg = 'rgba(34,197,94,0.15)';  border = '1px solid rgba(34,197,94,0.4)';  color = '#4ade80'; }
            if (isPicked && !isCorrect) { bg = 'rgba(239,68,68,0.15)'; border = '1px solid rgba(239,68,68,0.4)'; color = '#f87171'; }
          }
          return (
            <button key={i} onClick={() => pick(c)} style={{
              background: bg, border, borderRadius: 8,
              padding: '9px 14px', textAlign: 'left', cursor: picked ? 'default' : 'pointer',
              fontSize: '0.82rem', color, fontWeight: isPicked || (picked && isCorrect) ? 700 : 400,
              transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ fontSize: '0.68rem', color: 'var(--muted)', flexShrink: 0, minWidth: 18 }}>
                {['A','B','C','D'][i]}
              </span>
              {c}
              {picked && isCorrect  && <span style={{ marginLeft: 'auto' }}>✓</span>}
              {isPicked && !isCorrect && <span style={{ marginLeft: 'auto' }}>✗</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
