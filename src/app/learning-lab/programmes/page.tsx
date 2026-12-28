import type { Metadata } from "next";
import Link from "next/link";
import { LabHero, LabSection } from "@/features/learning-lab/components/LabShell";
import { feeText } from "@/features/learning-lab/programme-offer";
import { getPublicProgrammes } from "@/features/learning-lab/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Compare three proposed Learning Lab programmes: AI for Managers, Strategy and Case Thinking Lab, and Entrepreneurship Under Constraint Bootcamp.",
  alternates: { canonical: "/learning-lab/programmes" },
};

export default async function ProgrammesPage() {
  const programmes = await getPublicProgrammes();
  return (
    <>
      <LabHero
        eyebrow="The proposed programme catalogue"
        title="Start with the work you want to do."
        description="Three proposed programmes. Each includes an original demonstration lesson, a capstone and a published assessment rubric. Explore the curriculum before registering interest."
      >
        <Link href="/learning-lab/free-courses" className="lab-button lab-button-secondary">
          Start with a free mini-course →
        </Link>
      </LabHero>
      <LabSection>
        <div className="lab-grid">
          {programmes.map((p, i) => (
            <article className="lab-card" key={p.slug}>
              <p className="lab-card-number">0{i + 1}</p>
              <span className="lab-tag">
                {p.availability.status === "closed"
                  ? "Interest closed"
                  : p.availability.status === "pilot-open"
                    ? "Approved pilot"
                    : "Proposed programme"}
              </span>
              <h2 style={{ fontSize: "1.9rem" }}>{p.title}</h2>
              <p>{p.tagline}</p>
              <div className="lab-divider" />
              <p>
                <strong>For</strong>
                <br />
                {p.audience.join("; ")}
              </p>
              <p>
                <strong>
                  {p.availability.status === "pilot-open" ? "Duration" : "Proposed duration"}
                </strong>
                <br />
                {p.duration}
              </p>
              {p.availability.status === "pilot-open" && (
                <p>
                  <strong>Fee</strong>
                  <br />
                  {feeText(p.availability.feeInr)}
                </p>
              )}
              <p>
                <strong>Your capstone</strong>
                <br />
                {p.capstone}
              </p>
              <Link href={`/learning-lab/programmes/${p.slug}`} className="lab-text-link">
                Explore this programme →
              </Link>
            </article>
          ))}
        </div>
      </LabSection>
      <LabSection className="lab-band">
        <div className="lab-callout">
          <h3>Interest first. Every detail before you join.</h3>
          <p>
            Proposed formats may be revised after pilot conversations. Before a programme opens, its
            page will show the dates, places, final delivery arrangement and refund terms, with the
            fee or a clear note that it is free. Registering interest costs nothing.
          </p>
          <Link href="/learning-lab/contact" className="lab-text-link">
            Ask about your learning goals →
          </Link>
        </div>
      </LabSection>
    </>
  );
}
