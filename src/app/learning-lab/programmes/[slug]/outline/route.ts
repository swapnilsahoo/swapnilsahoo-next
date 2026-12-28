import { labPublicConfig } from "@/features/learning-lab/config";
import { feeText } from "@/features/learning-lab/programme-offer";
import { getPublicProgramme } from "@/features/learning-lab/store";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = await getPublicProgramme(slug);
  if (!programme) return new Response("Programme not found.", { status: 404 });
  const bulletList = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
  const offer = programme.offerDetails;
  const open = programme.availability.status === "pilot-open";
  const paid = programme.availability.feeInr !== 0;
  const approvedOffer = open
    ? [
        "APPROVED PILOT DETAILS — ENQUIRE ABOUT JOINING",
        `Start: ${programme.availability.startsAt || "Not published"}`,
        `IST timetable: ${offer.timetableIst || "Not published"}`,
        `Fee: ${feeText(programme.availability.feeInr)}`,
        ...(paid ? [`What the fee includes: ${offer.taxDisplay || "Not published"}`] : []),
        `Minimum learners: ${offer.minCohort ?? "Not published"}`,
        `Maximum learners: ${programme.availability.capacity ?? "Not published"}`,
        `Instructor: ${offer.instructor || "Not published"}`,
        `Delivery format: ${offer.format || "Not published"}`,
        `Finished work: ${offer.learningOutput || "Not published"}`,
        `Access and attendance alternatives: ${offer.accessTerms || "Not published"}`,
        `Support and feedback: ${offer.supportTerms || "Not published"}`,
        `${paid ? "Cancellation and refunds" : "Cancellation and rescheduling"}: ${offer.cancellationTerms || "Not published"}`,
        "An enquiry is free and does not reserve a place.",
        ...(paid
          ? [
              "Pay nothing until the Lab confirms your place in writing. How payment works:",
              "https://www.swapnilsahoo.com/learning-lab/payment-instructions",
            ]
          : []),
        "",
      ]
    : [];
  const outline = [
    labPublicConfig.name,
    programme.title,
    programme.tagline,
    "",
    `${open ? "APPROVED PILOT" : "PROPOSED PROGRAMME"} — ADULTS 18+`,
    "This outline describes the learning design, not a reserved place.",
    `Run by: ${labPublicConfig.legalName}`,
    `Contact: ${labPublicConfig.businessEmail || "See the contact page for availability."}`,
    `Duration: ${programme.duration}`,
    ...(open
      ? []
      : [
          `Format: ${programme.format}`,
          "The dates, capacity and any fee will be published before the programme opens.",
        ]),
    "",
    ...approvedOffer,
    "WHO IT IS FOR",
    bulletList(programme.audience),
    "",
    "BEFORE YOU START",
    bulletList(programme.prerequisites),
    "",
    "WHAT YOU WILL PRACTISE PRODUCING",
    bulletList(programme.outcomes),
    "",
    "SESSION OUTLINE",
    ...programme.sessions.flatMap((session) => [
      session.title,
      session.description,
      `Learner output: ${session.output}`,
      "",
    ]),
    "CAPSTONE",
    programme.capstone,
    "",
    "ASSESSMENT RUBRIC",
    ...programme.rubric.map(
      (item) => `${item.criterion} (${item.weight}/100): ${item.description}`
    ),
    "",
    "COMPLETION AND CERTIFICATE BOUNDARIES",
    bulletList(programme.certificate.requirements),
    "",
    "SELECTED READINGS",
    ...programme.sources.map((source) => `${source.title}\n${source.url}`),
    "",
    "TRY THE ORIGINAL PUBLIC DEMONSTRATION",
    `https://www.swapnilsahoo.com/learning-lab/programmes/${programme.slug}#demo`,
    "Demonstration practice does not count towards assessed programme completion.",
    "",
    "Review the current programme page for updates and the Lab's draft policies before participating.",
    "https://www.swapnilsahoo.com/learning-lab/policies",
    "The Lab is independently operated; this outline does not imply institutional endorsement.",
    "",
  ].join("\n");
  return new Response(outline, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${programme.slug}-programme-outline.txt"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
