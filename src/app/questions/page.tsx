import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { QuestionsExplorer } from '@/components/QuestionsExplorer';
import { getTotals } from '@/content/loader';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { QUESTIONS_PAGE, type QuestionEntry } from '@/lib/question-index';

/** The first page of public/search-index.json and its size, read when the page is built (see QuestionsExplorer). */
function firstPage(): { entries: QuestionEntry[]; total: number } {
  const all = JSON.parse(readFileSync(join(process.cwd(), 'public', 'search-index.json'), 'utf8')) as QuestionEntry[];
  return { entries: all.slice(0, QUESTIONS_PAGE), total: all.length };
}

export function generateMetadata(): Metadata {
  const t = getTotals();
  return {
    title: 'All interview questions',
    description: `All ${t.questions.toLocaleString()} interview questions from ${t.companies} tech companies in one list. Filter by round, role, level and difficulty, and practise on LeetCode.`,
    alternates: { canonical: '/questions' },
  };
}

export default function QuestionsPage() {
  const totals = getTotals();

  return (
    <Container className="py-12">
      <p className="eyebrow">Question bank</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-fg sm:text-4xl">
        All questions
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        {totals.questions.toLocaleString()} questions from {totals.companies}{' '}
        companies in one place. Filter by round, role, level and difficulty, then
        tick off what you have solved — it syncs with your{' '}
        <Link href="/progress" className="text-brand hover:underline">
          progress dashboard
        </Link>
        .
      </p>

      <div className="mt-8">
        <QuestionsExplorer initial={firstPage()} />
      </div>
    </Container>
  );
}
