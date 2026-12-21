import { coffeePageFor } from '@/lib/coffee';

/** /coffee, linked from the site and the README: opens the payment page in the visitor's currency. */
export function GET(request: Request) {
  return new Response(null, {
    status: 307,
    headers: {
      Location: coffeePageFor(request.headers.get('x-vercel-ip-country')),
      // The answer depends on the country, so nobody may keep it.
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
