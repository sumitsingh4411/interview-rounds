import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { UiRoundMock } from '@/components/UiRoundMock';
import { Container } from '@/components/ui/Container';
import { RoundRail } from '@/components/RoundRail';
import {
  RoleBadge,
  LevelBadge,
  OutcomeBadge,
  SourceBadge,
} from '@/components/ui/badges';
import { getInterviewById, getAllInterviewIds } from '@/content/loader';
import type { InterviewDetail } from '@/content/types';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd, interviewLd } from '@/lib/seo';
import { groupQuestionsByRound } from '@/lib/questions';
import {
  ROLE_LABELS,
  LEVEL_LABELS,
  ROUND_LABELS,
  type Role,
  type Level,
  type Outcome,
} from '@/lib/constants';

type PageProps = { params: Promise<{ id: string }> };

// Every interview is prebuilt, so unknown ids get a real 404 instead of a
// streamed 200 "not found" page (a soft 404 to search engines).
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllInterviewIds().map((id) => ({ id }));
}

function interviewTitle(
  title: string | null,
  role: Role,
  level: Level,
  companyName: string,
): string {
  return title ?? `${LEVEL_LABELS[level]} ${ROLE_LABELS[role]} interview loop at ${companyName}`;
}

/** Cuts text to at most `max` characters at a word boundary, ending with "…" when it was cut. */
function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[;,:]+$/, '')}…`;
}

/**
 * What search results show for an interview. The title matches how people search ("Google Staff+ Frontend interview
 * questions by round"); the description names the rounds and the first questions, so each of the 2,330 pages reads
 * differently instead of sharing one sentence. Every interview is a curated set of commonly asked questions (labelled
 * "Commonly asked" on the page), not one candidate's report, so neither says "experience" or gives a year.
 */
function interviewSeo({ interview, company, questions }: InterviewDetail): { title: string; description: string } {
  const who = `${LEVEL_LABELS[interview.level as Level]} ${ROLE_LABELS[interview.role as Role]}`;
  const title = interview.title ?? `${company.name} ${who} interview questions by round`;
  if (questions.length === 0) {
    return { title, description: `Commonly asked questions for a ${who} interview at ${company.name}, round by round.` };
  }
  const rounds = new Set(questions.map((q) => q.round)).size;
  const asked = questions.map((q) => q.title.replace(/[.?!]+$/, '')).join('; ');
  const lead = `${rounds} ${rounds === 1 ? 'round' : 'rounds'}, ${questions.length} commonly asked ${questions.length === 1 ? 'question' : 'questions'} for a ${who} interview at ${company.name}: `;
  return { title, description: clip(lead + asked, 158) };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const detail = getInterviewById(id);
  if (!detail) return { title: 'Interview not found' };
  const { title, description } = interviewSeo(detail);

  return {
    title,
    description,
    alternates: { canonical: `/interviews/${id}` },
    // Curated loops reuse one set of well-known questions, so thousands of these pages look alike. Google is pointed at
    // the company and round pages, which hold the same questions in full; everyone else sees these pages as before.
    ...(detail.interview.sourceType === 'curated' ? { robots: { index: true, follow: true, googleBot: { index: false, follow: true } } } : {}),
    // `images` is required here: defining openGraph replaces the root's object,
    // which would otherwise drop the app/og.png/route.tsx card.
    openGraph: { title, description, type: 'article', images: ['/og.png'] },
  };
}

export default async function InterviewPage({ params }: PageProps) {
  const { id } = await params;
  const detail = getInterviewById(id);
  if (!detail) notFound();

  const { interview, company, questions } = detail;
  const groups = groupQuestionsByRound(questions);
  const role = interview.role as Role;
  const level = interview.level as Level;
  const curated = interview.sourceType === 'curated';
  const heading = interviewTitle(interview.title, role, level, company.name);
  const { description } = interviewSeo(detail);

  return (
    <Container className="max-w-3xl py-12">
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Companies', path: '/companies' },
          { name: company.name, path: `/companies/${company.slug}` },
          {
            name: heading,
            path: `/interviews/${id}`,
          },
        ])}
      />
      <JsonLd
        data={interviewLd({
          path: `/interviews/${id}`,
          headline: heading,
          description,
          companyName: company.name,
          keywords: [
            `${company.name} interview questions`,
            `${ROLE_LABELS[role]} interview`,
            `${LEVEL_LABELS[level]} interview`,
            ...groups.map((g) => ROUND_LABELS[g.round]),
          ],
        })}
      />
      <nav className="mb-6 text-sm">
        <Link
          href={`/companies/${company.slug}`}
          className="text-brand hover:underline"
        >
          ← {company.name}
        </Link>
      </nav>

      <h1 className="text-balance font-display text-2xl font-bold text-fg sm:text-3xl">
        {interviewTitle(interview.title, role, level, company.name)}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <RoleBadge role={role} />
        <LevelBadge level={level} />
        {/* A curated loop has no candidate, so no outcome or year: those belong only to individually shared reports. */}
        {curated ? null : <OutcomeBadge outcome={interview.outcome as Outcome} />}
        <SourceBadge
          sourceType={interview.sourceType}
          sourceUrl={interview.sourceUrl}
        />
        {!curated && interview.year ? (
          <span className="font-mono text-xs text-faint">· {interview.year}</span>
        ) : null}
      </div>

      {curated ? (
        <p className="mt-4 rounded-lg border border-line bg-surface-2 p-3 text-sm text-muted">
          A typical {LEVEL_LABELS[level]} {ROLE_LABELS[role]} loop at {company.name}, built from questions commonly
          asked for this role and level. It is not one candidate&apos;s report.
        </p>
      ) : null}

      {interview.summary ? (
        <div className="prose-loop mt-6">
          <ReactMarkdown>{interview.summary}</ReactMarkdown>
        </div>
      ) : null}

      <div className="mt-10">
        <p className="eyebrow mb-6">The loop · {groups.length} rounds</p>
        {groups.length > 0 ? (
          <RoundRail groups={groups} />
        ) : (
          <p className="rounded-xl border border-line bg-surface p-6 text-muted">
            No questions recorded for this interview yet.
          </p>
        )}
      </div>

      {/* UIRound's mock interviews are frontend rounds, so a backend loop does not offer one. */}
      {role === 'backend' ? null : (
        <UiRoundMock slug={company.slug} name={company.name} placement="interview-mock" follow={false} className="mt-10" />
      )}

      {groups.length > 0 ? (
        <nav
          aria-label="Explore these rounds"
          className="mt-10 border-t border-line pt-6"
        >
          <p className="eyebrow mb-3">Practice each round across every company</p>
          <ul className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <li key={g.round}>
                <Link
                  href={`/rounds/${g.round}`}
                  className="glass-card inline-flex rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
                >
                  {ROUND_LABELS[g.round]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

    </Container>
  );
}
