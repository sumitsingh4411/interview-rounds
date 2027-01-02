export const SITE = {
  name: 'The Loop',
  tagline: 'Know every round before you walk in.',
  description:
    'Commonly asked interview questions from top companies, organized by round, role, and level — so you prep for exactly what you will face.',
  url: 'https://interview-rounds.nextjoblist.com',
  repo: 'https://github.com/sumitsingh4411/interview-rounds',
  /** "Buy me a coffee": src/app/coffee opens the payment page for the visitor's time zone. The README links here too. */
  coffee: '/coffee',
};

/** UIRound: hands-on frontend interview practice. `placement` tags the visit in its analytics. */
export function uiRoundUrl(placement: string, path = '/'): string {
  return `https://uiround.com${path}?utm_source=interview-rounds&utm_medium=site&utm_campaign=${encodeURIComponent(placement)}`;
}

/** The share card's description (src/app/og.png/route.tsx, set in src/app/layout.tsx). */
export const OG_ALT =
  'The Loop — commonly asked interview questions from top companies, mapped to every round';
