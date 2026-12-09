/** A curated study guide for one STRAMGT 256 session (outline V0.7). */
export type SessionGuide = {
  /** Two-digit session number, e.g. "06". */
  number: string;
  /** The decision-relevant question the session answers. */
  question: string;
  /** Two sentences, shown on the course page and used as the page description. */
  summary: string;
  /** A short framing line, used as the opening prompt's heading. */
  hook: string;
  /** Two opening Socratic questions. */
  provocations: readonly [string, string] | readonly string[];
  whyItMatters: readonly string[];
  objectives: readonly string[];
  coreIdeas: readonly {
    title: string;
    paragraphs: readonly string[];
    inPractice: string;
  }[];
  framework: {
    title: string;
    intro: string;
    columns: readonly string[];
    rows: readonly (readonly string[])[];
  };
  caseLens: {
    title: string;
    context: readonly string[];
    prepare: readonly string[];
  };
  /** One entry per non-case reading; `reading` is the 1-based index in the session's readings. */
  readingGuide: readonly {
    reading: number;
    keyIdea: string;
    readFor: string;
  }[];
  discussion: readonly string[];
  pitfalls: readonly { trap: string; better: string }[];
  takeaways: readonly string[];
  bridge: { from: string; to: string };
};
