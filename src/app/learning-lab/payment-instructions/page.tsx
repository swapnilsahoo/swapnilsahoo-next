import type { Metadata } from "next";
import { LabHero } from "@/features/learning-lab/components/LabShell";
import { ManualPaymentInstructions } from "@/features/learning-lab/components/ManualPaymentInstructions";
import { labPublicConfig } from "@/features/learning-lab/config";
import { programmePaymentState } from "@/features/learning-lab/server/payment";

// Rendered for every visit, so a changed or closed offer never leaves an old copy behind.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paying for a Programme",
  description:
    "How to pay a Learning Lab programme fee safely, and whether any programme is taking payments now.",
  alternates: { canonical: "/learning-lab/payment-instructions" },
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<{ code?: string | string[] }> };

export default async function PaymentInstructionsPage({ searchParams }: Props) {
  const { code } = await searchParams;
  const checkedAt = new Date();
  return (
    <>
      <LabHero
        eyebrow="Programme fees"
        title="Paying for a programme."
        description="Pay only after the Lab has confirmed your place in writing, and only with the details on this page."
      />
      <ManualPaymentInstructions
        state={await programmePaymentState(typeof code === "string" ? code : undefined, checkedAt)}
        contactEmail={labPublicConfig.businessEmail}
        checkedAt={checkedAt}
      />
    </>
  );
}
