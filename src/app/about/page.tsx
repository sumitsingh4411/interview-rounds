import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { getTotals } from '@/content/loader';
import { SOURCE_LABELS, ROUND_ORDER, ROUND_LABELS } from '@/lib/constants';

/**
 * Who runs The Loop, how its loops and questions are put together, and what each source label means. Search engines
 * and readers both look for this before trusting a reference site, so it states plainly what the content is.
 */
export function generateMetadata(): Metadata {
  return {
    title: 'About The Loop and how the questions are chosen',
    description:
      'How The Loop builds each company loop from commonly asked questions, what the source labels mean, where the topic banks come from, and how to report a mistake.',
    alternates: { canonical: '/about' },
  };
}

export default function AboutPage() {
  const t = getTotals();
  return (
    <Container className="max-w-3xl py-12">
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `About ${SITE.name}`,
          url: `${SITE.url}/about`,
          about: { '@type': 'Organization', name: SITE.name, url: SITE.url, sameAs: [SITE.repo] },
        }}
      />

      <p className="eyebrow">About</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-fg sm:text-4xl">About {SITE.name}</h1>
      <p className="mt-4 text-lg text-muted">
        {SITE.name} is a free, open-source reference of interview questions for {t.companies} tech companies,
        organised by the round, role and level they are asked in. It is built and maintained in the open on{' '}
        <a href={SITE.repo} className="text-brand hover:underline" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        . It is not affiliated with any company listed.
      </p>

      <div className="prose-loop mt-10 space-y-8">
        <section>
          <h2>What a company page shows</h2>
          <p>
            Each company has a few typical interview loops, one per role and level (for example a Senior Frontend loop
            or a New Grad Backend loop). A loop lists its rounds in order and the questions commonly asked in each
            round.
          </p>
          <p>
            These loops are curated. They are built from questions that are commonly asked for that role and level,
            and the same well-known question often appears in the loops of many companies (about 450 different questions
            across every loop). A loop is not one
            candidate&apos;s report, so it shows no outcome and no year. Pages say this at the top, and every question
            carries a source label.
          </p>
        </section>

        <section>
          <h2>The rounds</h2>
          <p>
            Every question is mapped to one of {ROUND_ORDER.length} rounds:{' '}
            {ROUND_ORDER.map((r) => ROUND_LABELS[r]).join(', ')}. Each round has its own page with every question
            mapped to it, so you can practise one stage across all companies.
          </p>
          <p>
            <Link href="/rounds" className="text-brand hover:underline">
              See all rounds
            </Link>
          </p>
        </section>

        <section>
          <h2>What the source labels mean</h2>
          <ul>
            <li>
              <strong>{SOURCE_LABELS.curated}</strong>: a question commonly asked for this role and level, placed in a
              curated loop.
            </li>
            <li>
              <strong>{SOURCE_LABELS.community}</strong>: shared by someone who was interviewed, with a link to where
              they shared it.
            </li>
            <li>
              <strong>{SOURCE_LABELS.github}</strong>: taken from a public GitHub repository, with a link to it.
            </li>
            <li>
              <strong>{SOURCE_LABELS.ai}</strong>: a likely question suggested by AI, labelled so you can weigh it
              accordingly.
            </li>
          </ul>
        </section>

        <section>
          <h2>Practice links and topic banks</h2>
          <p>
            Where a question matches a known problem, it links to that problem on LeetCode or GeeksforGeeks so you can
            practise it. Round pages also include topic question banks imported from open-source repositories under
            the MIT License; their original notices are kept in the repository&apos;s third-party notices.
          </p>
        </section>

        <section>
          <h2>Licence</h2>
          <p>
            The content and code are licensed under CC BY-NC 4.0: you may share and adapt them with attribution, for
            non-commercial use. The imported topic banks stay under their MIT License.
          </p>
        </section>

        <section>
          <h2>Found a mistake, or want to share your interview?</h2>
          <p>
            Open an issue or a pull request on{' '}
            <a href={`${SITE.repo}/issues`} className="text-brand hover:underline" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            . Individually shared interviews are added with a link to their source and labelled as such.
          </p>
        </section>
      </div>
    </Container>
  );
}
