import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { COFFEE_PAGES } from '@/lib/coffee';
import { CoffeeRedirect } from './CoffeeRedirect';

export const metadata: Metadata = {
  title: 'Buy me a coffee',
  robots: { index: false, follow: false },
};

/**
 * /coffee, linked from the site and the README. The site is static (GitHub Pages), so the page itself picks the
 * payment page in the visitor's currency, from the browser's time zone, and opens it. Both links stay on the page for
 * anyone without JavaScript or in the other country.
 */
export default function CoffeePage() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <CoffeeRedirect />
      <h1 className="font-display text-3xl font-bold text-fg">Opening the payment page…</h1>
      <p className="mt-3 max-w-md text-muted">If nothing happens, pick your currency:</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={COFFEE_PAGES.inr} rel="nofollow noopener" className="btn-brand rounded-xl px-4 py-2.5 text-sm font-medium">
          Pay in rupees (₹99 or more)
        </a>
        <a href={COFFEE_PAGES.usd} rel="nofollow noopener" className="rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-fg hover:border-line-2">
          Pay in dollars ($3 or more)
        </a>
      </div>
    </Container>
  );
}
