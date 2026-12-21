import type { Role, Level, Round, Difficulty } from '@/lib/constants';

/** One row of public/search-index.json (built by scripts/build-search-index.ts). */
export type QuestionEntry = {
  id: string;
  title: string;
  company: string;
  companySlug: string;
  interviewId: string;
  role: Role;
  level: Level;
  round: Round;
  difficulty: Difficulty | null;
  tags: string[];
};

/** Rows the questions list shows at a time (and the server renders before the full index loads). */
export const QUESTIONS_PAGE = 60;
