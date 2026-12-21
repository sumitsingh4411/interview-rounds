import { describe, expect, it } from 'vitest';
import { GET } from '@/app/coffee/route';
import { COFFEE_PAGES } from './coffee';

const open = (country?: string) =>
  GET(new Request('https://example.com/coffee', { headers: country ? { 'x-vercel-ip-country': country } : {} }));

describe('/coffee', () => {
  it('opens the rupee page in India, and when the country is not known', () => {
    expect(open('IN').headers.get('location')).toBe(COFFEE_PAGES.inr);
    expect(open().headers.get('location')).toBe(COFFEE_PAGES.inr);
  });

  it('opens the dollar page everywhere else', () => {
    for (const country of ['US', 'CA', 'GB', 'DE']) expect(open(country).headers.get('location')).toBe(COFFEE_PAGES.usd);
  });

  it('is a temporary redirect that nobody may cache', () => {
    expect(open('US').status).toBe(307);
    expect(open('US').headers.get('cache-control')).toContain('no-store');
  });
});
