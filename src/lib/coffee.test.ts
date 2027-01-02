import { describe, expect, it } from 'vitest';
import { COFFEE_PAGES, coffeePageFor, coffeePageForTimeZone } from './coffee';

describe('coffee pages', () => {
  it('uses the rupee page in India, and when the country is not known', () => {
    expect(coffeePageFor('IN')).toBe(COFFEE_PAGES.inr);
    expect(coffeePageFor(null)).toBe(COFFEE_PAGES.inr);
  });

  it('uses the dollar page everywhere else', () => {
    for (const country of ['US', 'CA', 'GB', 'DE']) expect(coffeePageFor(country)).toBe(COFFEE_PAGES.usd);
  });

  it('guesses India from its time zone, old name included, on the static /coffee page', () => {
    expect(coffeePageForTimeZone('Asia/Kolkata')).toBe(COFFEE_PAGES.inr);
    expect(coffeePageForTimeZone('Asia/Calcutta')).toBe(COFFEE_PAGES.inr);
    expect(coffeePageForTimeZone(undefined)).toBe(COFFEE_PAGES.inr);
    for (const zone of ['America/New_York', 'Europe/London', 'Asia/Dubai', 'UTC']) expect(coffeePageForTimeZone(zone)).toBe(COFFEE_PAGES.usd);
  });
});
