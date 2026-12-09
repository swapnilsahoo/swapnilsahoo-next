"use client";

import { useEffect, useState } from "react";

import { loadProgress, type StoredProgress } from "./progressStore";

type Summary = NonNullable<StoredProgress["summary"]>;

function useSummaries(sessions: readonly string[]) {
  const [summaries, setSummaries] = useState<Record<string, Summary>>({});
  const key = sessions.join(",");
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const found: Record<string, Summary> = {};
      for (const session of key.split(",")) {
        const summary = loadProgress(session)?.summary;
        if (summary && summary.xp > 0) found[session] = summary;
      }
      setSummaries(found);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [key]);
  return summaries;
}

/** A per-session chip on the course page: badge earned or percentage complete. */
export function SessionProgressChip({ session }: { session: string }) {
  const summary = useSummaries([session])[session];
  if (!summary) return null;
  const percent = summary.maxXp ? Math.round((summary.xp / summary.maxXp) * 100) : 0;
  return (
    <span className="rounded-full border border-amber-600/30 bg-amber-500/10 px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] text-amber-900 dark:border-amber-300/25 dark:text-amber-200">
      {summary.badge ? (
        <>
          <span aria-hidden="true">★ </span>
          <span className="sr-only">Badge earned: </span>
          {summary.badgeName}
        </>
      ) : (
        `${percent}% done`
      )}
    </span>
  );
}

/** Course-wide tally of badges and experience points earned in this browser. */
export function CourseBadgeTally({ sessions }: { sessions: readonly string[] }) {
  const summaries = useSummaries(sessions);
  const values = Object.values(summaries);
  if (!values.length) return null;
  const badges = values.filter((summary) => summary.badge).length;
  const xp = values.reduce((sum, summary) => sum + summary.xp, 0);
  return (
    <p className="text-ink-600 dark:text-ink-300 text-xs" aria-live="polite">
      Your progress in this browser:{" "}
      <span className="font-semibold text-emerald-700 dark:text-emerald-300">
        {badges} of {sessions.length} session badges
      </span>{" "}
      · {xp} XP
    </p>
  );
}
