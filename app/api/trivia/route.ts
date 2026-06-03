import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const amount = req.nextUrl.searchParams.get('amount') ?? '5';
  // Category 21 = Sports; use url3986 encoding to handle special chars safely
  const url = `https://opentdb.com/api.php?amount=${amount}&category=21&difficulty=medium&type=multiple&encode=url3986`;
  try {
    const res  = await fetch(url, { next: { revalidate: 3600 } });
    const data = await res.json();
    // Decode url3986 encoding
    const decoded = data.results?.map((q: Record<string, unknown>) => ({
      question:         decodeURIComponent(q.question as string),
      correct_answer:   decodeURIComponent(q.correct_answer as string),
      incorrect_answers: (q.incorrect_answers as string[]).map(decodeURIComponent),
      difficulty:       q.difficulty,
    })) ?? [];
    return NextResponse.json({ questions: decoded });
  } catch {
    return NextResponse.json({ questions: [] });
  }
}
