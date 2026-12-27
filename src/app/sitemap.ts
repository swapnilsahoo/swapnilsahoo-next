import type { MetadataRoute } from "next";

import { researchBranches } from "@/features/research/data/researchAgenda";
import { blogPosts } from "@/features/writing/data/catalog";
import { programmes } from "@/features/learning-lab/programmes";
import { labPolicies } from "@/features/learning-lab/policies";
import { freeCourses } from "@/features/learning-lab/free-courses";
import { catalogueResources, learningPaths } from "@/features/learning-lab/catalogue";
import { getPublishedWeeklyNotes, weeklyNotesPath } from "@/features/learning-lab/weekly-notes";
import { toolkitPath, toolkitTools } from "@/features/learning-lab/founder-toolkit";
import { labProductsPath } from "@/features/learning-lab/products";
import { entrepreneurshipJourneyPath } from "@/features/learning-lab/entrepreneurship-journey";
import { labServicesPath } from "@/features/learning-lab/services";
import { sessionGuides as stramgt256SessionGuides } from "@/app/teaching/2-year-mba/stramgt-256/sessions/guides";
import { sessions as stramgt256Sessions } from "@/app/teaching/2-year-mba/stramgt-256/stramgt256CourseData";

export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.swapnilsahoo.com";

const researchBranchRoutes = researchBranches.map((branch) => ({
  path: `/research/${branch.slug}`,
  changeFrequency: "monthly" as const,
  priority: 0.82,
}));

const stramgt256SessionRoutes = stramgt256Sessions
  .filter((session) => stramgt256SessionGuides[session.number])
  .map((session) => ({
    path: `/teaching/2-year-mba/stramgt-256/sessions/${session.number}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

const writingPostRoutes = blogPosts.map((post) => ({
  path: `/writing/${post.slug}`,
  changeFrequency: "monthly" as const,
  priority: 0.7,
}));

const routes = [
  { path: "", changeFrequency: "monthly", priority: 1 },
  { path: "/digital-guide", changeFrequency: "monthly", priority: 0.65 },
  { path: "/learning-lab", changeFrequency: "monthly", priority: 0.85 },
  { path: entrepreneurshipJourneyPath, changeFrequency: "monthly", priority: 0.84 },
  { path: labServicesPath, changeFrequency: "monthly", priority: 0.84 },
  { path: toolkitPath, changeFrequency: "monthly", priority: 0.84 },
  ...toolkitTools.map((tool) => ({
    path: `${toolkitPath}/${tool.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  })),
  { path: labProductsPath, changeFrequency: "monthly", priority: 0.84 },
  { path: "/learning-lab/catalogue", changeFrequency: "monthly", priority: 0.82 },
  ...learningPaths.map((learningPath) => ({
    path: `/learning-lab/paths/${learningPath.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.78,
  })),
  { path: "/learning-lab/free-courses", changeFrequency: "monthly", priority: 0.82 },
  ...freeCourses.map((course) => ({
    path: `/learning-lab/free-courses/${course.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  })),
  { path: "/learning-lab/programmes", changeFrequency: "monthly", priority: 0.8 },
  ...programmes.map((programme) => ({
    path: `/learning-lab/programmes/${programme.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  })),
  ...[
    "for-colleges",
    "for-professionals",
    "founder",
    "resources",
    "faq",
    "contact",
    "support",
    "policies",
  ].map((slug) => ({
    path: `/learning-lab/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  })),
  ...labPolicies.map((policy) => ({
    path: `/learning-lab/policies/${policy.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.45,
  })),
  { path: "/research", changeFrequency: "monthly", priority: 0.9 },
  ...researchBranchRoutes,
  { path: "/research/publications-status", changeFrequency: "weekly", priority: 0.82 },
  { path: "/research/phd-coursework", changeFrequency: "monthly", priority: 0.82 },
  {
    path: "/research/phd-coursework/research-design-primer",
    changeFrequency: "monthly",
    priority: 0.78,
  },
  {
    path: "/research/phd-coursework/how-to-read-a-research-paper",
    changeFrequency: "monthly",
    priority: 0.78,
  },
  { path: "/teaching/1-year-mba", changeFrequency: "monthly", priority: 0.9 },
  { path: "/teaching/2-year-mba", changeFrequency: "monthly", priority: 0.9 },
  { path: "/teaching/2-year-mba/stramgt-256", changeFrequency: "monthly", priority: 0.9 },
  ...stramgt256SessionRoutes,
  { path: "/teaching/karma-yoga", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/teaching/karma-yoga/b-schools",
    changeFrequency: "monthly",
    priority: 0.88,
  },
  {
    path: "/teaching/karma-yoga/india",
    changeFrequency: "monthly",
    priority: 0.88,
  },
  { path: "/teaching/business-simulation", changeFrequency: "monthly", priority: 0.9 },
  { path: "/ai-initiatives/ai-hackathon", changeFrequency: "monthly", priority: 0.85 },
  { path: "/teaching/consulting-interviews", changeFrequency: "monthly", priority: 0.85 },
  { path: "/teaching/reading-and-watching-list", changeFrequency: "monthly", priority: 0.8 },
  { path: "/placements", changeFrequency: "monthly", priority: 0.8 },
  { path: "/placements/industry-analysis", changeFrequency: "monthly", priority: 0.78 },
  { path: "/placements/case-study-preparation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/spirituality", changeFrequency: "monthly", priority: 0.7 },
  {
    path: "/spirituality/bhagavad-gita",
    changeFrequency: "monthly",
    priority: 0.72,
  },
  {
    path: "/spirituality/ramcharitmanas",
    changeFrequency: "weekly",
    priority: 0.72,
  },
  {
    path: "/spirituality/hanuman-chalisa",
    changeFrequency: "monthly",
    priority: 0.72,
  },
  {
    path: "/spirituality/vishnu-sahasranama",
    changeFrequency: "monthly",
    priority: 0.72,
  },
  {
    path: "/spirituality/lalita-sahasranama",
    changeFrequency: "monthly",
    priority: 0.72,
  },
  {
    path: "/spirituality/shiva-tandava-stotram",
    changeFrequency: "monthly",
    priority: 0.72,
  },
  {
    path: "/spirituality/chandogya-upanishad",
    changeFrequency: "weekly",
    priority: 0.72,
  },
  {
    path: "/spirituality/srimad-bhagavatam",
    changeFrequency: "monthly",
    priority: 0.72,
  },
  { path: "/writing", changeFrequency: "weekly", priority: 0.75 },
  ...writingPostRoutes,
  { path: "/comics", changeFrequency: "monthly", priority: 0.7 },
  { path: "/mythology", changeFrequency: "monthly", priority: 0.7 },
  { path: "/mythology/immortals", changeFrequency: "monthly", priority: 0.72 },
  { path: "/press", changeFrequency: "monthly", priority: 0.75 },
  { path: "/holistic-wellbeing", changeFrequency: "monthly", priority: 0.7 },
  {
    path: "/holistic-wellbeing/mental-wellbeing",
    changeFrequency: "monthly",
    priority: 0.7,
  },
] as const;

// Catalogue targets are public, crawlable resources. Strip local exercise
// fragments and deduplicate against the main route list; no private Lab paths.
const resourceRoutes = catalogueResources
  .map((resource) => resource.href.split(/[?#]/)[0])
  .filter((href) => href.startsWith("/") && !href.startsWith("//"))
  .concat(
    Array.from({ length: 13 }, (_, index) => `/teaching/1-year-mba/session${index + 1}.html`)
  );

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = routes.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency,
    priority,
  }));
  const known = new Set(entries.map((entry) => entry.url));
  const campaignRoutes = [
    weeklyNotesPath,
    "/learning-lab/pilot",
    "/learning-lab/purpose",
    "/learning-lab/venture-experiment",
    ...getPublishedWeeklyNotes().map((note) => `${weeklyNotesPath}/${note.slug}`),
  ];
  for (const path of [...resourceRoutes, ...campaignRoutes]) {
    const url = `${siteUrl}${path}`;
    if (!known.has(url)) {
      entries.push({ url, changeFrequency: "monthly", priority: 0.7 });
      known.add(url);
    }
  }
  return entries;
}
