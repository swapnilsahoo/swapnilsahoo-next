import type { ReactNode } from "react";

import type { Reading } from "./stramgt256CourseData";

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-emerald-700 underline decoration-emerald-700/30 underline-offset-2 transition hover:decoration-emerald-700 dark:text-emerald-300 dark:decoration-emerald-300/30 dark:hover:decoration-emerald-300"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Renders a citation with the outline's hyperlink on the same words the outline links. */
export function ReadingCitation({ reading }: { reading: Reading }) {
  const { text, link } = reading;
  if (!link) return <>{text}</>;

  const start = text.indexOf(link.label);
  if (start === -1) {
    return (
      <>
        {text} <ExternalLink href={link.href}>{link.label}</ExternalLink>
      </>
    );
  }

  return (
    <>
      {text.slice(0, start)}
      <ExternalLink href={link.href}>{link.label}</ExternalLink>
      {text.slice(start + link.label.length)}
    </>
  );
}
