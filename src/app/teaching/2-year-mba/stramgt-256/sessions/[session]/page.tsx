import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { coursePhases, gradedQuizBySession, sessions } from "../../stramgt256CourseData";
import { sessionGuides } from "../guides";
import { interactivePacks } from "../interactive";
import { SessionGuideView, sessionGuideHref } from "../SessionGuideView";

type PageProps = { params: Promise<{ session: string }> };

const SHARE_IMAGE = "/images/gallery/2-year-mba-strategic-management-closure-1.jpg";

export const dynamicParams = false;

export function generateStaticParams() {
  return sessions
    .filter((session) => sessionGuides[session.number])
    .map((session) => ({ session: session.number }));
}

function stageFor(number: string) {
  const value = Number(number);
  return coursePhases.find((phase) => {
    const [from, to] = phase.sessions.split("–").map(Number);
    return value >= from && value <= to;
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { session: number } = await params;
  const session = sessions.find((entry) => entry.number === number);
  const guide = sessionGuides[number];
  if (!session || !guide) return {};

  const title = `Session ${session.number}: ${session.title} | STRAMGT 256`;
  const url = sessionGuideHref(session.number);
  return {
    title,
    description: guide.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description: guide.summary, url, images: [SHARE_IMAGE] },
    twitter: {
      card: "summary_large_image",
      title,
      description: guide.summary,
      images: [SHARE_IMAGE],
    },
  };
}

export default async function SessionGuidePage({ params }: PageProps) {
  const { session: number } = await params;
  const index = sessions.findIndex((entry) => entry.number === number);
  const session = sessions[index];
  const guide = sessionGuides[number];
  if (!session || !guide) notFound();

  return (
    <SessionGuideView
      session={session}
      guide={guide}
      pack={interactivePacks[number]}
      gradedQuiz={gradedQuizBySession[number]}
      stage={stageFor(session.number)}
      previous={sessions[index - 1]}
      next={sessions[index + 1]}
      total={sessions.length}
    />
  );
}
