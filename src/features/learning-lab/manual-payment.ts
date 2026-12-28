import type { CompanyDetails } from "./entity";
import { missingOfferTerms } from "./programme-offer";
import type { PublicLabProgramme } from "./store";

// The rules behind /learning-lab/payment-instructions. Every doubt keeps the page closed.
// docs/learning-lab/manual-payment.md explains how to open a paid programme.

/**
 * How programme fees are paid. It is kept in reviewed code, not in an admin setting, so a
 * stolen website login cannot send a learner's money somewhere else.
 */
export type ProgrammePayment = {
  /** The name a payment app shows before the payer confirms, letter for letter. */
  payeeName: string;
  upiId: string;
  /** The bank's or payment company's own image, unchanged; null shows only the UPI ID. */
  qr: { src: string; width: number; height: number; sha256: string } | null;
  /** How many working days the Lab needs to check a payment and reply. */
  replyWorkingDays: number;
  /** The day the founder last paid this account a small amount and saw it arrive. */
  testedOn: string;
};

/**
 * null until the founder supplies the company's own account. The personal QR on the support page
 * is for voluntary contributions; scripts/check-programme-fees.mjs refuses it here.
 */
export const programmePayment: ProgrammePayment | null = null;

/** What the website still needs before it may show anyone how to pay a fee. Empty means ready. */
export function missingPaymentSetup(
  payment: ProgrammePayment | null,
  company: CompanyDetails,
  policiesFinal: boolean
): string[] {
  const needed: [label: string, value: unknown][] = [
    ["the company's own payment account, tested by the founder", payment],
    ["the company's CIN", company.cin],
    ["the registered office address", company.registeredOffice],
    ["a phone number for the company", company.telephone],
    ["a named person for questions and complaints", company.grievanceContact],
    ["final versions of the draft programme policies", policiesFinal],
  ];
  return needed.filter(([, value]) => !value).map(([label]) => label);
}

/** Open programmes with a complete fee offer that can still be paid on this day, India time. */
export function payableOffers(programmes: PublicLabProgramme[], now: Date) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
  return programmes.filter(
    ({ availability, offerDetails }) =>
      availability.status === "pilot-open" &&
      availability.feeInr !== 0 &&
      missingOfferTerms(availability, offerDetails).length === 0 &&
      String(availability.startsAt) >= today
  );
}

export type PaymentPageState =
  /** No programme is taking payments. */
  | { kind: "closed" }
  /** A paid programme is open, but the website may not show how to pay yet. */
  | { kind: "waiting" }
  /** Payment is open, but only through the link in a learner's confirmation email. */
  | { kind: "link-needed" }
  /** The fee, a date, a term or the account changed after this link was sent. */
  | { kind: "link-expired" }
  /** The current offers could not be read. */
  | { kind: "unknown" }
  | {
      kind: "open";
      offer: PublicLabProgramme;
      payment: ProgrammePayment;
      company: CompanyDetails;
    };
