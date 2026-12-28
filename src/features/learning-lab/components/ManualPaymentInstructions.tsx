import Image from "next/image";
import Link from "next/link";
import { labFreeLine } from "../config";
import { labLegalName } from "../entity";
import type { PaymentPageState } from "../manual-payment";
import { feeText, offerDate } from "../programme-offer";
import { LabSection } from "./LabShell";

type OpenState = Extract<PaymentPageState, { kind: "open" }>;
type ClosedKind = Exclude<PaymentPageState["kind"], "open">;

const closedMessages: Record<ClosedKind, { title: string; text: string }> = {
  closed: {
    title: "There is nothing to pay now.",
    text: "No programme is taking payments. Please do not send a programme fee to anyone.",
  },
  waiting: {
    title: "Please do not pay yet.",
    text: "A programme with a fee is open, but its payment details are not ready here. The Lab will write to you when they are.",
  },
  "link-needed": {
    title: "Please use the link in your email.",
    text: "Payment details appear only through the link in the email that confirms your place. If you do not have that email, please do not pay. Write to us instead.",
  },
  "link-expired": {
    title: "This payment link no longer works.",
    text: "The fee, the dates or the terms may have changed since it was sent. Please do not pay. Write to us and we will send you the current details.",
  },
  unknown: {
    title: "Please do not pay just now.",
    text: "We cannot check the current fee at the moment. Do not pay from an old page, screenshot or message. Try again later, or write to us.",
  },
};

const steps = [
  {
    title: "Ask about the programme",
    text: "An enquiry is free and does not reserve a place.",
  },
  {
    title: "Get your place in writing",
    text: "The Lab emails you with the fee, the refund terms and your payment link. Do not pay before you have this email.",
  },
  {
    title: "Check, then pay once",
    text: "The amount and the payee name in your payment app must match the payment page. If anything is different, stop and write to us.",
  },
  {
    title: "Get your receipt",
    text: "Email us the transaction reference. The Lab checks its bank record, sends you a receipt and confirms your enrolment.",
  },
];

/** What /learning-lab/payment-instructions shows. server/payment.ts chooses the state. */
export function ManualPaymentInstructions({
  state,
  contactEmail,
  checkedAt,
}: {
  state: PaymentPageState;
  contactEmail: string;
  checkedAt: Date;
}) {
  const open = state.kind === "open";
  return (
    <>
      {open ? (
        <PayNow {...state} contactEmail={contactEmail} checkedAt={checkedAt} />
      ) : (
        <DoNotPay kind={state.kind} contactEmail={contactEmail} />
      )}
      {!open && (
        <LabSection
          id="steps"
          className="lab-band"
          eyebrow="When a programme has a fee"
          title="How paying works."
        >
          <div className="lab-grid lab-grid-two">
            {steps.map((step, index) => (
              <article className="lab-card" key={step.title}>
                <p className="lab-card-number">{String(index + 1).padStart(2, "0")}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </LabSection>
      )}
      <LabSection id="safety" eyebrow="If something looks wrong" title="Stop, and write to us.">
        <div className="lab-grid">
          <article>
            <h3>Someone sends you payment details</h3>
            <p className="lab-muted">
              The Lab&rsquo;s UPI ID and QR for programme fees appear only on this page. If they
              reach you by message, phone or social media, do not pay. Email {contactEmail} and we
              will check.
            </p>
          </article>
          <article>
            <h3>The payment is pending or failed</h3>
            <p className="lab-muted">
              Do not pay again, even if money seems to be stuck. Wait for your bank or payment app
              to update the payment, then email us the transaction reference.
            </p>
          </article>
          <article>
            <h3>You paid twice, or the wrong amount</h3>
            <p className="lab-muted">
              Email us the date, amount and transaction reference. The extra amount goes back to the
              account it came from.
            </p>
          </article>
        </div>
        <p className="lab-small">
          Never share a UPI PIN, OTP, card number or password. The Lab will never ask for one, and
          you never need to enter a PIN to receive a refund. If you have been tricked into paying,
          call 1930 or report it at cybercrime.gov.in straight away.
        </p>
        <Link href="/learning-lab/policies/refunds" className="lab-text-link">
          Refunds and cancellations →
        </Link>
      </LabSection>
    </>
  );
}

function DoNotPay({ kind, contactEmail }: { kind: ClosedKind; contactEmail: string }) {
  const { title, text } = closedMessages[kind];
  return (
    <LabSection>
      <div className="lab-split">
        <div>
          <h2>{title}</h2>
          <p className="lab-lead">{text}</p>
          <p className="lab-small">
            The QR on the support page is only for voluntary contributions. Do not use it for a
            programme fee.
          </p>
          <p>
            Email{" "}
            <a href={`mailto:${contactEmail}`} className="lab-text-link">
              {contactEmail}
            </a>
          </p>
        </div>
        <aside className="lab-callout">
          <h3>What you can use for free</h3>
          <p>{labFreeLine}</p>
          <div className="lab-actions" style={{ marginTop: "0.8rem", alignItems: "center" }}>
            <Link href="/learning-lab/free-courses" className="lab-button">
              Explore the free courses →
            </Link>
            <Link href="/learning-lab/programmes" className="lab-text-link">
              See the programmes →
            </Link>
          </div>
        </aside>
      </div>
    </LabSection>
  );
}

function PayNow({
  offer,
  payment,
  company,
  contactEmail,
  checkedAt,
}: Omit<OpenState, "kind"> & { contactEmail: string; checkedAt: Date }) {
  const { slug, title, availability, offerDetails } = offer;
  const fee = feeText(availability.feeInr);
  const days = payment.replyWorkingDays;
  const paidEmail = `mailto:${contactEmail}?subject=${encodeURIComponent(`Learning Lab: fee paid for ${title}`)}&body=${encodeURIComponent("My name:\nAmount paid:\nDate and time:\nTransaction reference (UTR):\nName on the account I paid from:\n")}`;
  const details = [
    ["Start date", offerDate(availability.startsAt)],
    ["What the fee includes", offerDetails.taxDisplay],
    ["Cancellation and refunds", offerDetails.cancellationTerms],
  ];
  return (
    <>
      <LabSection
        id="pay"
        className="lab-band"
        eyebrow="Only if the Lab has confirmed your place in writing"
        title={`${title}: pay ${fee}`}
      >
        <div className="lab-split">
          <div className="lab-prose">
            <dl className="lab-offer-details">
              {[
                ["Amount to enter", fee],
                ["Payee name in your app", payment.payeeName],
                ["UPI ID", payment.upiId],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>
                    <strong>{label}</strong>
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <ol>
              <li>
                {payment.qr ? "Scan the QR, or type" : "Type"} the UPI ID into your payment app.
              </li>
              <li>Check that your app shows the payee name exactly as written here.</li>
              <li>Enter {fee}. Add your name and the programme in the payment note.</li>
              <li>
                Pay once. If money has left your account, do not pay again, even if your app says
                pending.
              </li>
              <li>
                <a href={paidEmail}>Email us the transaction reference</a>. Do not send a PIN, an
                OTP or a screenshot.
              </li>
            </ol>
            <p style={{ marginTop: "1rem" }}>
              Paying does not confirm your enrolment by itself. The Lab checks its bank record and
              replies with a receipt within {days} working {days === 1 ? "day" : "days"}.
            </p>
            <p className="lab-small">
              Fee checked on{" "}
              {checkedAt.toLocaleString("en-IN", {
                dateStyle: "long",
                timeStyle: "short",
                timeZone: "Asia/Kolkata",
              })}
              , India time. Reload this page just before you pay.
            </p>
          </div>
          {payment.qr && (
            <figure className="lab-donation-qr">
              <Image
                src={payment.qr.src}
                alt={`QR code to pay ${payment.payeeName}. The UPI ID is written beside it.`}
                width={payment.qr.width}
                height={payment.qr.height}
                unoptimized
              />
              <figcaption className="lab-small">
                Payee: {payment.payeeName}. The QR carries no amount, so enter {fee} yourself.
              </figcaption>
            </figure>
          )}
        </div>
      </LabSection>
      <LabSection eyebrow="Before you pay" title="What you are paying for.">
        <div className="lab-split">
          <div>
            <dl className="lab-offer-details">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt>
                    <strong>{label}</strong>
                  </dt>
                  <dd style={{ whiteSpace: "pre-line" }}>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="lab-small">
              The fee pays for the programme. A certificate still depends on the published
              requirements.
            </p>
            <Link href={`/learning-lab/programmes/${slug}`} className="lab-text-link">
              Read every detail of this programme →
            </Link>
          </div>
          <aside className="lab-callout">
            <h3>You are paying the company</h3>
            <p>
              {labLegalName}
              <br />
              CIN {company.cin}
            </p>
            <p className="lab-small">
              Registered office: {company.registeredOffice}
              <br />
              Phone: {company.telephone}
              <br />
              Email: {contactEmail}
              <br />
              Questions and complaints: {company.grievanceContact}
            </p>
          </aside>
        </div>
      </LabSection>
    </>
  );
}
