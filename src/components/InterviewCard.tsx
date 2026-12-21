import Link from 'next/link';
import type { InterviewWithCounts } from '@/content/types';
import {
  ROLE_LABELS,
  LEVEL_LABELS,
  type Role,
  type Level,
  type Outcome,
} from '@/lib/constants';
import { RoleBadge, LevelBadge, OutcomeBadge } from './ui/badges';

export function InterviewCard({
  interview,
}: {
  interview: InterviewWithCounts;
}) {
  const role = interview.role as Role;
  const level = interview.level as Level;
  const curated = interview.sourceType === 'curated';
  const title =
    interview.title ?? `${LEVEL_LABELS[level]} · ${ROLE_LABELS[role]}`;

  return (
    <Link
      href={`/interviews/${interview.id}`}
      className="glass-card group flex flex-col rounded-2xl p-5 hover:-translate-y-0.5"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <RoleBadge role={role} />
        <LevelBadge level={level} />
        {/* Curated loops have no candidate, so no outcome (see the interview page). */}
        {curated ? null : <OutcomeBadge outcome={interview.outcome as Outcome} />}
      </div>

      <h3 className="mt-3 font-display text-lg font-semibold text-fg">
        {title}
      </h3>
      {interview.summary ? (
        <p className="mt-1 line-clamp-2 text-sm text-muted">
          {interview.summary}
        </p>
      ) : null}

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
        <span className="eyebrow">
          {interview.roundCount} round{interview.roundCount === 1 ? '' : 's'} ·{' '}
          {interview.questionCount} question
          {interview.questionCount === 1 ? '' : 's'}
          {!curated && interview.year ? ` · ${interview.year}` : ''}
        </span>
        <span
          aria-hidden
          className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
        >
          →
        </span>
      </div>
    </Link>
  );
}
