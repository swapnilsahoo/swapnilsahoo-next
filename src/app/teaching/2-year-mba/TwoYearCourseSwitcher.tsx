import Link from "next/link";

export const twoYearCourses = [
  {
    code: "STRAMGT 206",
    title: "Strategic Management",
    href: "/teaching/2-year-mba",
  },
  {
    code: "STRAMGT 256",
    title: "Strategic Management & International Business",
    href: "/teaching/2-year-mba/stramgt-256",
  },
] as const;

export type TwoYearCourseCode = (typeof twoYearCourses)[number]["code"];

/** Lists both 2-Year MBA (PGDM) strategy courses above each course page's hero. */
export function TwoYearCourseSwitcher({ current }: { current: TwoYearCourseCode }) {
  return (
    <nav
      aria-label="2-Year MBA courses"
      data-course-switcher
      className="mx-auto mb-4 max-w-[72rem] sm:mb-5"
    >
      <p className="text-ink-500 dark:text-ink-400 mb-2 font-mono text-[10px] tracking-[0.16em] uppercase">
        2-Year MBA · PGDM courses
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {twoYearCourses.map((course) => {
          const isCurrent = course.code === current;

          return (
            <li key={course.code}>
              <Link
                href={course.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex min-h-14 flex-col justify-center rounded-2xl border px-4 py-3 transition focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none sm:px-5 ${
                  isCurrent
                    ? "border-slate-950 bg-slate-950 text-white dark:border-emerald-300/40 dark:bg-emerald-950/60"
                    : "border-slate-900/12 bg-white/60 hover:-translate-y-0.5 hover:border-emerald-500 dark:border-white/12 dark:bg-white/[0.04] dark:hover:border-emerald-400"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-bold tracking-[0.16em] uppercase ${
                    isCurrent ? "text-emerald-200" : "text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {course.code}
                  <span className="sr-only">: </span>
                </span>
                <span className="mt-0.5 font-serif text-base leading-snug font-semibold sm:text-lg">
                  {course.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
