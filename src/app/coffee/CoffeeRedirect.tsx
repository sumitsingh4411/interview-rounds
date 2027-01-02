'use client';

import { useEffect } from 'react';
import { coffeePageForTimeZone } from '@/lib/coffee';

/** Opens the payment page for the browser's time zone (src/lib/coffee.ts); replace, so Back skips this page. */
export function CoffeeRedirect() {
  useEffect(() => {
    let zone: string | undefined;
    try {
      zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      zone = undefined;
    }
    window.location.replace(coffeePageForTimeZone(zone));
  }, []);
  return null;
}
