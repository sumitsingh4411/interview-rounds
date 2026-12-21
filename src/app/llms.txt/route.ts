import { SITE } from '@/lib/site';
import { getPopularCompanies, getRoundCounts, getTotals } from '@/content/loader';
import { ROUND_LABELS, ROUND_ORDER, ROUND_DESCRIPTIONS } from '@/lib/constants';

// Built once with the site: the same content as the pages it points to.
export const dynamic = 'force-static';

/**
 * /llms.txt: a plain-text map of the site for AI assistants and tools (llmstxt.org). Search engines ignore it; it
 * only helps tools that look for it find the right page for a question.
 */
export function GET() {
  const t = getTotals();
  const counts = getRoundCounts();
  const lines = [
    `# ${SITE.name}`,
    '',
    `> Commonly asked interview questions from ${t.companies} tech companies, mapped to the round, role and level they are asked in. Free and open source (CC BY-NC 4.0). Each company has typical loops built from commonly asked questions; they are not individual candidates' reports.`,
    '',
    '## Start here',
    `- [All companies](${SITE.url}/companies): every company, with its typical loops by role and level`,
    `- [Interview rounds](${SITE.url}/rounds): the ${ROUND_ORDER.length} rounds of a tech interview loop, explained`,
    `- [All questions](${SITE.url}/questions): every question in one filterable list`,
    `- [About and sources](${SITE.url}/about): how the loops are built and what each source label means`,
    '',
    '## Rounds',
    ...ROUND_ORDER.map(
      (r) => `- [${ROUND_LABELS[r]}](${SITE.url}/rounds/${r}): ${ROUND_DESCRIPTIONS[r]} ${(counts[r] ?? 0).toLocaleString()} questions.`,
    ),
    '',
    '## Popular companies',
    ...getPopularCompanies(30).map((c) => `- [${c.name} interview questions](${SITE.url}/companies/${c.slug})`),
    '',
    '## Optional',
    `- [Source code and content](${SITE.repo})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
