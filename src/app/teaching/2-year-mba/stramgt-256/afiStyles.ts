import type { AfiPhase } from "./stramgt256CourseData";

/** Badge colours for the analysis–formulation–implementation phase labels; text carries the meaning. */
export const afiBadge: Record<AfiPhase, string> = {
  Analysis:
    "border-emerald-700/25 bg-emerald-600/10 text-emerald-800 dark:border-emerald-300/25 dark:bg-emerald-300/10 dark:text-emerald-200",
  Formulation:
    "border-blue-700/25 bg-blue-600/10 text-blue-800 dark:border-blue-300/25 dark:bg-blue-300/10 dark:text-blue-200",
  Implementation:
    "border-amber-700/30 bg-amber-500/10 text-amber-900 dark:border-amber-300/25 dark:bg-amber-300/10 dark:text-amber-200",
};

/** The same phases on a dark background (the session-guide hero). */
export const afiBadgeOnDark: Record<AfiPhase, string> = {
  Analysis: "border-emerald-300/30 bg-emerald-300/10 text-emerald-100",
  Formulation: "border-blue-300/30 bg-blue-300/10 text-blue-100",
  Implementation: "border-amber-300/30 bg-amber-300/10 text-amber-100",
};
