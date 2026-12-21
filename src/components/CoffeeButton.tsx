import { SITE } from '@/lib/site';

/** A cup with two wisps of steam, drawn for this button (not an icon set), so it matches the README badge. */
export function CoffeeIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M9 2.5c-.9.9-.9 1.9 0 2.8M12.5 2.5c-.9.9-.9 1.9 0 2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4.5 8h12v5.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V8Z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M16.5 9.5h1.25a2.75 2.75 0 0 1 0 5.5H16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3.5 21.25h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * "Buy me a coffee": opens the Razorpay page in the visitor's currency (src/lib/coffee.ts) in a new tab.
 */
export function CoffeeButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={SITE.coffee}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className={`group inline-flex items-center gap-2.5 rounded-lg bg-[#ffdd8a] px-3 py-1.5 text-sm font-semibold text-[#3b2410] shadow-[inset_0_-2px_0_rgb(59_36_16/0.18)] transition-colors hover:bg-[#ffd46b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
    >
      <CoffeeIcon className="size-[18px] transition-transform group-hover:-rotate-6" />
      <span>Buy me a coffee</span>
    </a>
  );
}

/**
 * The header's version: only the cup, in a square the size of the GitHub and theme buttons beside it. Its name
 * ("Buy me a coffee") is for screen readers and the tooltip. Yellow with a dark cup, like the footer button, so it
 * stands out in both themes.
 */
export function CoffeeIconButton() {
  return (
    <a
      href={SITE.coffee}
      target="_blank"
      rel="nofollow noopener noreferrer"
      aria-label="Buy me a coffee"
      title="Buy me a coffee"
      className="group grid h-9 w-9 place-items-center rounded-lg bg-[#ffdd8a] text-[#3b2410] shadow-[inset_0_-2px_0_rgb(59_36_16/0.18)] transition-colors hover:bg-[#ffd46b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <CoffeeIcon className="size-[19px] transition-transform group-hover:-rotate-6" />
    </a>
  );
}
