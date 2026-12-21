import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { uiRoundMock } from './uiround-companies';

describe('uiRoundMock', () => {
  it('links a company to its own mock interview, also under another slug', () => {
    expect(uiRoundMock('google')).toEqual({ path: '/mock-interview/google', free: true });
    expect(uiRoundMock('stripe')).toEqual({ path: '/mock-interview/stripe', free: false });
    expect(uiRoundMock('booking')?.path).toBe('/mock-interview/booking-com');
  });

  it('is null for a company UIRound does not have', () => {
    expect(uiRoundMock('lockheed-martin')).toBeNull();
    expect(uiRoundMock('constructor')).toBeNull();
  });

  it('covers most companies here', () => {
    const slugs = readdirSync('content/companies').map((file) => file.replace(/\.\w+$/, ''));
    expect(slugs.filter((s) => uiRoundMock(s)).length).toBeGreaterThan(300);
  });
});
