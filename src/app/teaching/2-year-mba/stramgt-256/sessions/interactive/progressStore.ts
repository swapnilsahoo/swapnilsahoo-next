/**
 * Per-viewer progress for the STRAMGT 256 session guides, kept only in this browser.
 * Every read and write is guarded: private windows, blocked storage or cleared site data
 * simply mean the page starts fresh.
 */
export type StoredProgress = {
  /** Number of Socratic steps revealed, in order. */
  socratic: number;
  /** Chosen option index per simulation round, in order. */
  simulation: number[];
  /** First answer per quiz question index. */
  quiz: Record<string, number>;
  /** Cached totals so the course page can show progress without loading every session. */
  summary?: { xp: number; maxXp: number; badge: boolean; badgeName: string };
};

const storageKey = (session: string) => `stramgt256:session:${session}:v1`;

export const emptyProgress = (): StoredProgress => ({ socratic: 0, simulation: [], quiz: {} });

export function loadProgress(session: string): StoredProgress | null {
  try {
    const raw = window.localStorage.getItem(storageKey(session));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      socratic: typeof parsed.socratic === "number" ? parsed.socratic : 0,
      simulation: Array.isArray(parsed.simulation)
        ? parsed.simulation.filter(Number.isInteger)
        : [],
      quiz: parsed.quiz && typeof parsed.quiz === "object" ? parsed.quiz : {},
      summary: parsed.summary,
    };
  } catch {
    return null;
  }
}

export function saveProgress(session: string, progress: StoredProgress) {
  try {
    window.localStorage.setItem(storageKey(session), JSON.stringify(progress));
  } catch {
    // Storage unavailable: progress lasts for this visit only.
  }
}

export function clearProgress(session: string) {
  try {
    window.localStorage.removeItem(storageKey(session));
  } catch {
    // Nothing stored, or storage unavailable.
  }
}
