import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { labCompanyDetails } from "../entity";
import {
  missingPaymentSetup,
  payableOffers,
  programmePayment,
  type PaymentPageState,
  type ProgrammePayment,
} from "../manual-payment";
import { labPolicies } from "../policies";
import { getPublicProgrammes, type PublicLabProgramme } from "../store";
import { getAuthSecret } from "./database";

// Payment details are shown only to someone who opens the link in their confirmation email. The
// link's code is made from the offer itself, so changing the fee, a date, a term or the account
// cancels every link sent before the change.

const setup = {
  payment: programmePayment as ProgrammePayment | null,
  company: labCompanyDetails,
  policiesFinal: labPolicies.every((policy) => policy.status === "current"),
};
type Setup = typeof setup;

async function offerCode({ slug, availability, offerDetails }: PublicLabProgramme, using: Setup) {
  const { feeInr, startsAt } = availability;
  return createHmac("sha256", await getAuthSecret())
    .update(
      JSON.stringify(["programme-payment:v1", slug, feeInr, startsAt, offerDetails, using.payment])
    )
    .digest("base64url")
    .slice(0, 22);
}

function sameCode(expected: string, given: string) {
  const [a, b] = [Buffer.from(expected), Buffer.from(given)];
  return a.length === b.length && timingSafeEqual(a, b);
}

/** What the public payment page shows for the code in its address. Any failure means "do not pay". */
export async function programmePaymentState(
  code: string | undefined,
  now = new Date(),
  using = setup
): Promise<PaymentPageState> {
  const { payment, company, policiesFinal } = using;
  try {
    const offers = payableOffers(await getPublicProgrammes(), now);
    if (!offers.length) return { kind: "closed" };
    if (!payment || missingPaymentSetup(payment, company, policiesFinal).length)
      return { kind: "waiting" };
    if (!code) return { kind: "link-needed" };
    for (const offer of offers)
      if (sameCode(await offerCode(offer, using), code))
        return { kind: "open", offer, payment, company };
    return { kind: "link-expired" };
  } catch {
    return { kind: "unknown" };
  }
}

/** For the admin screen: what the website still needs, and the link to send for each programme. */
export async function programmePaymentAdmin(now = new Date(), using = setup) {
  const missing = missingPaymentSetup(using.payment, using.company, using.policiesFinal);
  const links: Record<string, string> = {};
  if (!missing.length)
    for (const offer of payableOffers(await getPublicProgrammes(), now))
      links[offer.slug] = new URL(
        `/learning-lab/payment-instructions?code=${await offerCode(offer, using)}`,
        process.env.LAB_BASE_URL || "https://www.swapnilsahoo.com"
      ).toString();
  return { missing, links };
}
