import Link from "next/link";
import { feeText, offerDate } from "../programme-offer";
import type { PublicLabProgramme } from "../store";

export function ProgrammeOfferSummary({ programme }: { programme: PublicLabProgramme }) {
  if (programme.availability.status !== "pilot-open") return null;
  const { availability, offerDetails } = programme;
  const paid = availability.feeInr !== 0;
  const items = [
    ["Start date", offerDate(availability.startsAt)],
    ["IST timetable", offerDetails.timetableIst],
    ["Fee", feeText(availability.feeInr)],
    ["What the fee includes", paid ? offerDetails.taxDisplay : null],
    [
      "Learners",
      availability.capacity === null
        ? null
        : `${offerDetails.minCohort === null ? "" : `${offerDetails.minCohort} minimum · `}${availability.capacity} maximum`,
    ],
    ["Instructor", offerDetails.instructor],
    ["Format", offerDetails.format],
    ["Your finished work", offerDetails.learningOutput],
    ["Access and attendance alternatives", offerDetails.accessTerms],
    ["Support and feedback", offerDetails.supportTerms],
    [
      paid ? "Cancellation and refunds" : "Cancellation and rescheduling",
      offerDetails.cancellationTerms,
    ],
  ].filter(([, value]) => value);
  return (
    <aside
      className="lab-callout"
      aria-label="Approved pilot details"
      style={{ marginBottom: "2rem" }}
    >
      <p className="lab-eyebrow">Approved pilot details</p>
      <dl className="lab-offer-details">
        {items.map(([label, value]) => (
          <div key={label}>
            <dt>
              <strong>{label}</strong>
            </dt>
            <dd style={{ whiteSpace: "pre-line" }}>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="lab-small">
        Enquire about joining below. An enquiry is free and does not reserve a place.{" "}
        {paid && (
          <>
            Pay nothing until the Lab confirms your place in writing.{" "}
            <Link href="/learning-lab/payment-instructions">How payment works →</Link>
          </>
        )}
      </p>
    </aside>
  );
}
