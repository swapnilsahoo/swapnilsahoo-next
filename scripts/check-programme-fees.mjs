// Runs before every build. Programme fees may only go to the company's own, tested account, and
// the Lab may not promise that everything is free: some future programmes will be paid.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { programmePayment } from "../src/features/learning-lab/manual-payment.ts";

const donationQr = "993d310c60ec08816f819928eb736299dc4e39d7f3adf7aa47a4b3f64b92b310";

export function checkPayment(payment, today = new Date().toISOString().slice(0, 10)) {
  if (!payment) return;
  assert.ok(payment.payeeName?.trim(), "Give the payee name exactly as payment apps show it.");
  assert.doesNotMatch(
    payment.payeeName,
    /^\s*(dr\.?\s+)?swapnil\s+sahoo\s*$/i,
    "Programme fees go to the company's account, never the founder's personal one."
  );
  assert.match(payment.upiId, /^[\w.-]{2,}@[a-z][a-z0-9.-]+$/i, "Check the UPI ID.");
  assert.ok(
    Number.isInteger(payment.replyWorkingDays) && payment.replyWorkingDays > 0,
    "Give a reply time in whole working days."
  );
  assert.ok(
    /^\d{4}-\d{2}-\d{2}$/.test(payment.testedOn) &&
      !Number.isNaN(Date.parse(payment.testedOn)) &&
      payment.testedOn <= today,
    "testedOn is the day a small real payment reached this account, such as 2027-01-10."
  );
  if (!payment.qr) return;
  const hash = createHash("sha256")
    .update(readFileSync(path.join("public", payment.qr.src)))
    .digest("hex");
  assert.notEqual(hash, donationQr, "This is the personal contribution QR, not the company's.");
  assert.equal(hash, payment.qr.sha256, "The QR image is not the one that was tested.");
}

const blanketPromise =
  /everything\s+(?:(?:the\s+(?:learning\s+)?lab|we|it)\s+offers?\s+(?:learners\s+)?)?(?:is|stays|will\s+be)\s+free|programmes?\s+will\s+(?:also\s+)?be\s+free|charges\s+no\s+fees|there\s+are\s+no\s+fees\b|free[^.]{0,40}including\s+future\s+programmes/i;

export function findBlanketPromise(text) {
  return text.match(blanketPromise)?.[0] ?? null;
}

function checkWording() {
  for (const folder of [
    "src/app/learning-lab",
    "src/features/learning-lab",
    "src/features/digital-avatar",
    "src/features/payments",
  ])
    for (const name of readdirSync(folder, { recursive: true })) {
      if (!/\.tsx?$/.test(name)) continue;
      const file = path.join(folder, name);
      const found = findBlanketPromise(readFileSync(file, "utf8"));
      assert.ok(
        !found,
        `${file} says "${found}". Some future programmes will be paid, so name what is free instead (labFreeLine in config.ts).`
      );
    }
}

checkPayment(programmePayment);
checkWording();
console.log(
  `Programme fees passed: ${programmePayment ? "the payee is set and tested" : "no payee is set, so the payment page stays closed"}; no blanket free promise.`
);
