# Programme fees and the payment page

Updated 28 December 2026. The founder decided that there will be paid programmes in future. No
programme, price or date has been chosen, and the website takes no programme payments.

This page replaces every earlier note that says future programmes will be free.

## How it works

`/learning-lab/payment-instructions` always explains how paying works. It shows an amount, a payee
and a UPI ID only when all of these are true:

- the programme is open, has a fee and every term, and its start date has not passed;
- the company's own account, its details and the final policies are in the code;
- the visitor used the link from the email that confirmed their place.

In every other case, including a database error, it says not to pay. Changing the fee, start date,
any offer detail or the account cancels every link already sent. A learner never pays on the
website: they pay the company in their own UPI app, and a person checks the bank record.

The rules are in `programme-offer.ts`, `manual-payment.ts` and `server/payment.ts` under
`src/features/learning-lab`. `scripts/check-programme-fees.mjs` runs before every build. It refuses
the founder's personal account and QR, an untested account, and wording that promises everything is
free. Test with `pnpm lab:test:fees`.

## What the founder must supply first

- The exact registered company name, CIN, registered office, a phone number, and a named person for
  questions and complaints. These go in `entity.ts`. Copy them from official records.
- The company's own UPI ID, and its QR if wanted, tested with a small real payment. These go in
  `manual-payment.ts`. Never use the personal QR from the support page.
- A reply time the Lab can keep, in working days.
- The tax position on the fee, from the company's accountant.
- Refund terms, including what happens if the Lab cancels or too few people join.
- Final versions of the draft participation, recording and certificate policies.
- A decision for people who registered interest between 24 November and 28 December 2026, when the
  website said programmes would be free. Honour it, or tell them before they join.

Also complete "Before any paid service" in [incorporation-and-launch.md](incorporation-and-launch.md).
This page is not legal or tax advice; have both checked.

## To open a paid programme

1. Add the details above to the code and publish them.
2. Update the fixed texts that still say "proposed" or "draft": `services.ts`, the FAQ, the mentor's
   `knowledge.ts` and the tests that expect them.
3. In Administration, Content, check the stored programme text. It comes from the database, and it
   is locked after the first enrolment.
4. Set `LAB_LAUNCH_APPROVED=true` for Production and redeploy.
5. Save every field in Pilot offer details.
6. In Availability, save the status, start date, capacity and fee. The fee is the full amount each
   learner pays, with any tax. Enter 0 for a free programme; blank means undecided.
7. Check the programme page, its outline and the payment page. The admin screen shows the payment
   link, or what is still missing.

## For each learner

1. Confirm the place by email. Never send more payment links than there are places.
2. When they send a transaction reference, find the payment in the company's bank record. Never
   rely on a screenshot.
3. Match the amount and the name, then send the receipt and create the enrolment.
4. Refund only to the account that paid. Never ask for a PIN, OTP or password.
5. Once a week, match the bank record against the confirmed places.

Keep the list of payers outside this project folder: the repository is public.

Confirmation email:

> Subject: Your place on [programme]
>
> Your place is confirmed for [programme], starting [date]. The full fee is ₹[amount]. The refund
> terms are: [terms].
>
> Please pay by [date] using this link only: [payment link]
>
> The link shows the amount and the payee name. If your payment app shows anything different, stop
> and reply to this email. After you pay, reply with the transaction reference. We will check our
> bank record and send a receipt within [number] working days.

Receipt email:

> Subject: Receipt for [programme]
>
> We received ₹[amount] from [name] on [date], reference [UTR]. Your enrolment is complete.
> [Company name, CIN, registered office, and tax details if they apply.]

## To stop payments

Set the programme to Closed or Register Interest. The payment page closes on the next visit, so do
this only after everyone with a place has paid.

Voluntary contributions are separate: see [voluntary support](voluntary-support.md) and
[Razorpay contributions](razorpay-checkout.md).
