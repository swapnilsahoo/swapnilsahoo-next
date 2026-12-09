import type { Metadata } from "next";

import { Stramgt256Experience } from "./Stramgt256Experience";

const title = "STRAMGT 256: Strategic Management & International Business | 2-Year MBA";
const shareDescription =
  "Twenty linked sessions built around four cases—Tesla, Patagonia, Nvidia and “Amazon in 2026”—with a field project grounded in primary evidence.";
const shareImage = "/images/gallery/2-year-mba-strategic-management-closure-1.jpg";

export const metadata: Metadata = {
  title,
  description:
    "A co-taught, 3-credit PGDM course: 20 sessions from industry analysis and competitive advantage to corporate scope, acquisitions, alliances and competing across countries, each with an interactive study guide.",
  alternates: { canonical: "/teaching/2-year-mba/stramgt-256" },
  openGraph: {
    type: "website",
    title,
    description: shareDescription,
    url: "/teaching/2-year-mba/stramgt-256",
    images: [shareImage],
  },
  // A page-level card replaces the site-wide one, so the share preview shows the course.
  twitter: {
    card: "summary_large_image",
    title,
    description: shareDescription,
    images: [shareImage],
  },
};

export default function Stramgt256Page() {
  return <Stramgt256Experience />;
}
