import Link from "next/link";
import { labFreeLine, labSupportLimits } from "../config";
import { manualPaymentLinks } from "../manual-payment";

export function ManualPaymentInstructions() {
  return (
    <section className="lab-callout" aria-labelledby="free-learning-title">
      <h2 id="free-learning-title">No course payment is required.</h2>
      <p>{labFreeLine}</p>
      <div className="lab-actions">
        <Link href={manualPaymentLinks.courses} className="lab-button">
          Explore the free courses →
        </Link>
        <Link href={manualPaymentLinks.support} className="lab-text-link">
          Voluntarily support the Lab →
        </Link>
      </div>
      <p className="lab-small">{labSupportLimits}</p>
    </section>
  );
}
