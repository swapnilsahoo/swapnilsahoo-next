// Fee wording, opening rules and every state of the payment page.
// Synthetic payee and company, and a new local database. No payment is made.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

if (process.env.VERCEL) throw new Error("Local fee verification only.");
process.env.LAB_LOCAL_MODE = "true";
process.env.LAB_LAUNCH_APPROVED = "true";
process.env.LAB_DATABASE_URL = `file:.data/learning-lab-fees-${randomUUID()}.db`;
process.env.LAB_DATABASE_AUTH_TOKEN = "";
const { feeText, missingOfferTerms } = await import("../src/features/learning-lab/programme-offer");
const { missingPaymentSetup } = await import("../src/features/learning-lab/manual-payment");
const { programmePaymentAdmin, programmePaymentState } =
  await import("../src/features/learning-lab/server/payment");
const { getDatabase } = await import("../src/features/learning-lab/server/database");
const { adminMutation } = await import("../src/features/learning-lab/server/service");
const { getPublicProgramme, seedProgrammeContent } =
  await import("../src/features/learning-lab/store");
const { checkPayment, findBlanketPromise } = await import("./check-programme-fees.mjs");

// Words.
assert.equal(feeText(null), "To be confirmed before the programme opens");
assert.equal(feeText(0), "Free");
assert.equal(feeText(8000), "₹8,000");
assert.equal(feeText(100000), "₹1,00,000");

const slug = "ai-for-managers";
const now = new Date("2027-01-05T06:00:00Z");
const terms = { feeInr: 8000, startsAt: "2027-01-10", capacity: 12 };
const details = {
  timetableIst: "Saturdays, 18:00 to 19:30",
  taxDisplay: "Includes 18% GST. No extra charges.",
  minCohort: 5,
  instructor: "Synthetic instructor",
  accessTerms: "30 days",
  supportTerms: "Email",
  cancellationTerms: "Full refund",
  format: "Online",
  learningOutput: null as string | null,
};
assert.deepEqual(missingOfferTerms(terms, details), []);
assert.deepEqual(missingOfferTerms({ feeInr: 0, startsAt: null, capacity: null }, details), []);
for (const taxDisplay of [
  "₹8,000 + GST",
  "plus 18% GST",
  "GST extra",
  "Excluding tax",
  "Taxes applicable",
])
  assert.equal(missingOfferTerms(terms, { ...details, taxDisplay }).length, 1, taxDisplay);

// The build guard.
const payment = {
  payeeName: "SYNTHETIC LAB PRIVATE LIMITED",
  upiId: "synthetic@invalid",
  qr: null,
  replyWorkingDays: 2,
  testedOn: "2027-01-02",
};
checkPayment(payment, "2027-01-05");
for (const wrong of [
  { payeeName: "Swapnil  Sahoo" },
  { upiId: "not-a-upi-id" },
  { testedOn: "2027-02-01" },
  { replyWorkingDays: 0 },
  {
    qr: {
      src: "/images/learning-lab/phonepe-donation-qr.jpg",
      width: 1,
      height: 1,
      sha256: "993d310c60ec08816f819928eb736299dc4e39d7f3adf7aa47a4b3f64b92b310",
    },
  },
])
  assert.throws(() => checkPayment({ ...payment, ...wrong }, "2027-01-05"));
for (const text of [
  "Everything the Lab offers is free.",
  "They will be free: programmes will be free",
  "The Lab charges no fees",
  "Everything\n  is free",
])
  assert.ok(findBlanketPromise(text), text);
assert.equal(findBlanketPromise("The courses and the toolkit are free."), null);

const company = {
  cin: "SYNTHETIC-CIN",
  registeredOffice: "Synthetic address",
  telephone: "000",
  grievanceContact: "Synthetic person",
};
const ready = { payment, company, policiesFinal: true };
const db = await getDatabase();
await seedProgrammeContent();
const actor = {
  id: "synthetic",
  name: "Synthetic admin",
  email: "fees@demo.invalid",
  role: "admin" as const,
  isDemo: true,
  mustChangePassword: false,
};
const state = (code?: string, using = ready, at = now) => programmePaymentState(code, at, using);
/** Any state but "open" must carry nothing a person could pay with. */
const closedAs = async (kind: string, code?: string, using = ready, at = now) =>
  assert.deepEqual(await state(code, using, at), { kind });
const link = async () => {
  const url = (await programmePaymentAdmin(now, ready)).links[slug];
  return new URL(url).searchParams.get("code")!;
};
try {
  await closedAs("closed");
  // Opening rules.
  const open = { slug, status: "pilot-open", ...terms };
  await assert.rejects(() => adminMutation(actor, "availability", open), /cannot open yet/);
  await db.execute(
    `UPDATE lab_programme SET status='pilot-open',fee_inr=8000,starts_at='2027-01-10',capacity=12 WHERE slug='${slug}'`
  );
  assert.equal((await getPublicProgramme(slug))?.availability.status, "register-interest");
  await closedAs("closed");
  await adminMutation(actor, "availability", {
    slug,
    status: "register-interest",
    startsAt: null,
    feeInr: null,
    capacity: null,
  });
  await adminMutation(actor, "pilot-details", { slug, offerDetails: details });
  for (const gap of [{ feeInr: null }, { startsAt: null }, { capacity: null }])
    await assert.rejects(() => adminMutation(actor, "availability", { ...open, ...gap }));
  await adminMutation(actor, "availability", open);
  await assert.rejects(
    () =>
      adminMutation(actor, "pilot-details", {
        slug,
        offerDetails: { ...details, cancellationTerms: null },
      }),
    /must keep/
  );
  const published = (await getPublicProgramme(slug))!;
  assert.equal(published.availability.feeInr, 8000);
  assert.doesNotMatch(published.duration, /^Proposed/);

  // The real website has no payee yet, so it must say wait and give no link.
  assert.deepEqual(await programmePaymentState(undefined, now), { kind: "waiting" });
  assert.deepEqual((await programmePaymentAdmin(now)).links, {});
  const code = await link();
  for (const gap of Object.keys(company))
    await closedAs("waiting", code, { ...ready, company: { ...company, [gap]: null } });
  await closedAs("waiting", code, { ...ready, policiesFinal: false });
  await closedAs("waiting", code, { ...ready, payment: null as never });
  assert.equal(missingPaymentSetup(null, company, true).length, 1);

  await closedAs("link-needed");
  await closedAs("link-expired", "wrong");
  await closedAs("link-expired", `${code}x`);
  const paid = await state(code);
  assert.ok(
    paid.kind === "open" && paid.offer.slug === slug && paid.payment.upiId === payment.upiId
  );

  // The start date still counts as payable in India, and the day after does not.
  assert.equal((await state(code, ready, new Date("2027-01-10T18:00:00Z"))).kind, "open");
  await closedAs("closed", code, ready, new Date("2027-01-10T19:00:00Z"));

  // Changing the account, fee, date or a term cancels a link already sent. Capacity does not.
  await closedAs("link-expired", code, {
    ...ready,
    payment: { ...payment, upiId: "other@invalid" },
  });
  await adminMutation(actor, "availability", { ...open, capacity: 11 });
  assert.equal((await state(code)).kind, "open");
  for (const change of [{ feeInr: 9000 }, { startsAt: "2027-01-11" }]) {
    await adminMutation(actor, "availability", { ...open, ...change });
    await closedAs("link-expired", code);
  }
  await adminMutation(actor, "availability", open);
  assert.equal((await state(code)).kind, "open");
  await adminMutation(actor, "pilot-details", {
    slug,
    offerDetails: { ...details, cancellationTerms: "Changed" },
  });
  await closedAs("link-expired", code);

  // Free and closed programmes take no payment.
  const latest = await link();
  await adminMutation(actor, "availability", { ...open, feeInr: 0 });
  await closedAs("closed", latest);
  await adminMutation(actor, "availability", { ...open, status: "closed" });
  await closedAs("closed", latest);

  await db.execute("ALTER TABLE lab_programme RENAME TO lab_programme_gone");
  await closedAs("unknown", latest);
  console.log(
    "PASS fees: wording, opening rules, every payment page state, link cancellation and the build guard."
  );
} finally {
  db.close();
}
