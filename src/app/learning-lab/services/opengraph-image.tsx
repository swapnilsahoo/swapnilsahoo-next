import { labShareCard, ogContentType, ogSize } from "@/features/learning-lab/og-card";

export const alt =
  "The services of Swapnil Sahoo Learning Lab, for adults aged 18 and over: free learning and tools, and proposed programmes.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return labShareCard(
    "What we offer, and who it is for.",
    "A 14-day venture experiment, a seven-module journey, free tools and courses, and a kit for E-Cells.",
    ["Free to start", "Adults 18+", "Online"]
  );
}
