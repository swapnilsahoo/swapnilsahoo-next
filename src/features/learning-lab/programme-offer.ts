import type { ProgrammeAvailability, ProgrammeOfferDetails } from "./config";

// The one rule for a programme's fee. The programme page, the list, the text outline, the
// payment page, the admin screen and the server all read it, so they cannot disagree.
// No environment reads or server imports, so client components and plain-Node tests can use it.

type OfferTerms = Pick<ProgrammeAvailability, "feeInr" | "startsAt" | "capacity">;

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** The fee in words. A fee that has not been decided never reads as free. */
export function feeText(feeInr: number | null) {
  if (feeInr === null) return "To be confirmed before the programme opens";
  return feeInr === 0 ? "Free" : rupees.format(feeInr);
}

/** "+ 18% GST", "GST extra": the fee is the full amount, so tax may never be added on top. */
const taxOnTop =
  /(\+|\bplus\b|\bexclu\w*( of)?)\s*(\d+(\.\d+)?\s*%\s*)?(gst|tax)|\b(gst|tax(es)?)( is| are)? (extra|additional|exclusive|excluded|not included|applicable)\b/i;

/**
 * What is still missing before a programme can open to learners. Empty means it can.
 * A free programme needs only a decision that it is free. A paid one needs everything a
 * learner should be able to read before paying.
 */
export function missingOfferTerms(
  { feeInr, startsAt, capacity }: OfferTerms,
  details: ProgrammeOfferDetails
): string[] {
  if (feeInr === null) return ["the fee (enter 0 if the programme is free)"];
  if (feeInr === 0) return [];
  const required: [label: string, value: string | number | null][] = [
    ["the start date", startsAt],
    ["the maximum number of learners", capacity],
    ["the session timetable", details.timetableIst],
    [
      "what the fee includes (the fee must already include any tax)",
      details.taxDisplay && !taxOnTop.test(details.taxDisplay) ? details.taxDisplay : null,
    ],
    ["the instructor", details.instructor],
    ["the delivery format", details.format],
    ["the access and attendance terms", details.accessTerms],
    ["the support and feedback terms", details.supportTerms],
    ["the cancellation and refund terms", details.cancellationTerms],
  ];
  return required.filter(([, value]) => !value).map(([label]) => label);
}

/** A date such as 2027-01-10 in the words used across the Lab, or null. */
export function offerDate(date: string | null) {
  return date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : null;
}
