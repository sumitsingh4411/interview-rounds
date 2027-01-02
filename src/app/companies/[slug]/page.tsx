import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { UiRoundMock } from '@/components/UiRoundMock';
import { Container } from '@/components/ui/Container';
import { CompanyInterviews } from '@/components/CompanyInterviews';
import {
  getCompanyBySlug,
  getInterviewsForCompany,
  getAllCompanySlugs,
  getRelatedCompanies,
  getInterviewById,
} from '@/content/loader';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd, collectionLd } from '@/lib/seo';
import {
  ROLE_LABELS,
  LEVEL_LABELS,
  ROUND_LABELS,
  ROUND_ORDER,
  type Role,
  type Level,
  type Round,
} from '@/lib/constants';
import type { InterviewWithCounts } from '@/content/types';

/**
 * A plain summary of a company's loops, from its own questions: the roles covered, the rounds that come up most,
 * and every question by round. It gives readers (and search engines and AI answers, which quote plain
 * text) the gist without opening every loop.
 */
function companyOverview(interviews: InterviewWithCounts[]) {
  const questions = interviews.flatMap((iv) => getInterviewById(iv.id)?.questions ?? []);
  const roles = [...new Set(interviews.map((iv) => ROLE_LABELS[iv.role as Role]))];
  const byRound = new Map<Round, string[]>();
  for (const q of questions) {
    const titles = byRound.get(q.round) ?? [];
    if (!titles.includes(q.title)) titles.push(q.title);
    byRound.set(q.round, titles);
  }
  const rounds = ROUND_ORDER.filter((r) => byRound.has(r)).map((round) => ({ round, titles: byRound.get(round)! }));
  const mostAsked = [...rounds].sort((a, b) => b.titles.length - a.titles.length).slice(0, 3).map((r) => ROUND_LABELS[r.round]);
  return { roles, rounds, mostAsked };
}

/** "A, B and C". */
function listOf(items: string[]): string {
  return items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
}

type PageProps = { params: Promise<{ slug: string }> };

// Every company is prebuilt, so unknown slugs get a real 404. Rendering them on
// demand would stream a 200 "not found" page (a soft 404 to search engines).
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCompanySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return { title: 'Company not found' };

  const interviews = getInterviewsForCompany(company.id);
  const questions = interviews.reduce((n, i) => n + i.questionCount, 0);

  return {
    title: `${company.name} interview questions by round`,
    description: `${questions} commonly asked ${company.name} interview questions in ${interviews.length} typical loops, round by round: online assessment, DSA, system design and behavioral.`,
    alternates: { canonical: `/companies/${slug}` },
    openGraph: {
      title: `${company.name} interview questions by round`,
      description: `${questions} ${company.name} interview questions across ${interviews.length} typical loops, mapped to every round.`,
      type: 'article',
      // Defining `openGraph` replaces the root's object outright, which drops
      // the image injected by app/og.png/route.tsx. Re-attach it.
      images: ['/og.png'],
    },
  };
}

export default async function CompanyPage({ params }: PageProps) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const interviews = getInterviewsForCompany(company.id);
  const related = getRelatedCompanies(slug);
  const overview = companyOverview(interviews);

  return (
    <Container className="py-12">
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Companies', path: '/companies' },
          { name: company.name, path: `/companies/${slug}` },
        ])}
      />
      <JsonLd
        data={collectionLd({
          path: `/companies/${slug}`,
          name: `${company.name} interview questions by round`,
          description: `Commonly asked ${company.name} interview questions, mapped round by round.`,
          items: interviews.map((iv) => ({
            name: `${LEVEL_LABELS[iv.level as Level]} ${ROLE_LABELS[iv.role as Role]} — ${company.name}`,
            path: `/interviews/${iv.id}`,
          })),
        })}
      />
      <nav className="mb-6">
        <Link
          href="/companies"
          className="glass-card group inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-muted hover:text-fg"
        >
          <span aria-hidden className="transition-transform group-hover:-translate-x-0.5">
            ←
          </span>
          All companies
        </Link>
      </nav>

      <header className="flex items-start gap-4">
        <span
          aria-hidden
          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line-2 bg-elevated font-display text-2xl font-semibold text-brand"
        >
          {company.name.charAt(0)}
        </span>
        <div>
          <p className="eyebrow">
            {company.industry ?? 'Company'}
            {company.hq ? ` · ${company.hq}` : ''}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-fg">
            {company.name}
          </h1>
          {company.description ? (
            <p className="mt-2 max-w-2xl text-muted">{company.description}</p>
          ) : null}
          {overview.rounds.length > 0 ? (
            <p className="mt-3 max-w-2xl text-sm text-muted">
              The {interviews.length} typical {company.name} loop{interviews.length === 1 ? '' : 's'} here cover{' '}
              {listOf(overview.roles)} roles, built from commonly asked questions. The rounds with the most questions
              are {listOf(overview.mostAsked)}.
            </p>
          ) : null}
        </div>
      </header>

      <UiRoundMock slug={slug} name={company.name} placement="company-mock" className="mt-8 max-w-2xl" />

      <section aria-labelledby="loops-heading" className="mt-10">
        <h2 id="loops-heading" className="mb-5 font-display text-lg font-semibold text-fg">
          {company.name} interview loops by role and level
        </h2>
        <CompanyInterviews interviews={interviews} />
      </section>

      {overview.rounds.length > 0 ? (
        <section aria-labelledby="by-round-heading" className="mt-14 border-t border-line pt-8">
          <h2 id="by-round-heading" className="font-display text-lg font-semibold text-fg">
            Commonly asked {company.name} questions by round
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {overview.rounds.map(({ round, titles }) => (
              <div key={round}>
                <h3 className="text-sm font-semibold text-fg">
                  {ROUND_LABELS[round]}{' '}
                  <span className="font-normal text-faint">
                    · {titles.length} question{titles.length === 1 ? '' : 's'}
                  </span>
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {titles.map((title) => (
                    <li key={title}>{title}</li>
                  ))}
                </ul>
                <Link href={`/rounds/${round}`} className="mt-2 inline-block text-sm text-brand hover:underline">
                  {ROUND_LABELS[round]} questions at every company
                </Link>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-14 border-t border-line pt-8">
          <h2
            id="related-heading"
            className="font-display text-lg font-semibold text-fg"
          >
            {company.industry
              ? `More ${company.industry} interview questions`
              : 'Related companies'}
          </h2>
          <p className="mt-1 text-sm text-muted">
            Prep for companies with a similar interview loop.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/companies/${c.slug}`}
                  className="glass-card group flex items-center gap-3 rounded-xl p-3"
                >
                  <span
                    aria-hidden
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line-2 bg-elevated font-display text-sm font-semibold text-brand"
                  >
                    {c.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-fg group-hover:text-brand">
                      {c.name} interview questions
                    </span>
                    <span className="block font-mono text-xs text-faint">
                      {c.questionCount} questions · {c.interviewCount} loops
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Container>
  );
}
