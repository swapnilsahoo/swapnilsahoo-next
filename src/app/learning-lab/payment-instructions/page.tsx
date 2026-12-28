import type { Metadata } from "next";
import { LabHero, LabSection } from "@/features/learning-lab/components/LabShell";
import { ManualPaymentInstructions } from "@/features/learning-lab/components/ManualPaymentInstructions";

export const metadata: Metadata = {
  title: "Learning Is Free",
  description:
    "Everything the Learning Lab offers is free. Find free courses or learn about optional support for the Lab.",
  alternates: { canonical: "/learning-lab/payment-instructions" },
  robots: { index: false, follow: true },
};

export default function PaymentInstructionsPage() {
  return (
    <>
      <LabHero
        eyebrow="Free learning"
        title="Everything we offer is free."
        description="Start learning without paying a course fee. Voluntary contributions help sustain the Lab's infrastructure and services."
      />
      <LabSection className="lab-band">
        <ManualPaymentInstructions />
      </LabSection>
    </>
  );
}
