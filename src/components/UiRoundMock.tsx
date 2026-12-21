import { uiRoundUrl } from '@/lib/site';
import { uiRoundMock } from '@/lib/uiround-companies';

/** A link to the company's timed mock interview on UIRound; nothing for a company that has none there. */
export function UiRoundMock({
  slug,
  name,
  placement,
  follow = true,
  className = '',
}: {
  slug: string;
  name: string;
  /** Where the link sits, for UIRound's analytics. */
  placement: string;
  /** Off on the interview pages: five near-identical pages per company need not each vouch for the same link. */
  follow?: boolean;
  className?: string;
}) {
  const mock = uiRoundMock(slug);
  if (!mock) return null;

  return (
    <a
      href={uiRoundUrl(placement, mock.path)}
      target="_blank"
      rel={follow ? 'noopener' : 'nofollow noopener'}
      className={`glass-card group flex items-center justify-between gap-4 rounded-xl px-5 py-4 text-sm transition-colors hover:border-line-2 ${className}`}
    >
      <span className="text-muted">
        <span className="block font-medium text-fg group-hover:text-brand">
          Take a {name} frontend mock interview
          {mock.free ? (
            <span className="ml-2 inline-block rounded-md border border-easy/40 px-1.5 py-0.5 font-mono text-xs font-normal text-easy">
              Free
            </span>
          ) : null}
        </span>
        <span className="mt-1 block">
          A timed round on UIRound, with a code editor, real tests and a score at the end.
        </span>
      </span>
      <span aria-hidden className="shrink-0 text-brand">
        ↗
      </span>
    </a>
  );
}
