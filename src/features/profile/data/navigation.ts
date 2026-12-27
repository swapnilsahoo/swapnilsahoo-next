import { researchBranches } from "@/features/research/data/researchAgenda";
import type { NavDropdown, NavLink } from "@/features/profile/types";

export const aboutNavLink: NavLink = { label: "About", href: "/#about" };
export const learningLabNavLink: NavLink = { label: "Learning Lab", href: "/learning-lab" };

export const researchDropdown: NavDropdown = {
  label: "Research",
  href: "/research",
  items: [
    { label: "Publications", href: "/#publications" },
    { label: "Real-Time Publications Status", href: "/research/publications-status" },
    ...researchBranches.map((branch) => ({
      label: branch.shortTitle,
      href: `/research/${branch.slug}`,
    })),
  ],
};

export const phdDropdown: NavDropdown = {
  label: "PhD",
  href: "/#phd",
  items: [
    { label: "PhD Supervision", href: "/#phd" },
    {
      label: "Mandatory Coursework",
      href: "/research/phd-coursework",
      children: [
        {
          label: "Research Design Primer",
          href: "/research/phd-coursework/research-design-primer",
        },
        {
          label: "How to Read a Research Paper",
          href: "/research/phd-coursework/how-to-read-a-research-paper",
        },
      ],
    },
  ],
};

export const teachingDropdown: NavDropdown = {
  label: "Teaching",
  href: "/teaching",
  items: [
    {
      label: "Strategic Management",
      href: "/teaching",
      children: [
        {
          label: "STRAMGT 221: Strategy and Disruption",
          href: "/teaching/1-year-mba",
        },
        {
          label: "STRAMGT 206: Strategic Management",
          href: "/teaching/2-year-mba",
        },
        {
          label: "STRAMGT 256: Strategic Management & International Business",
          href: "/teaching/2-year-mba/stramgt-256",
        },
      ],
    },
    {
      label: "Karma Yoga",
      href: "/teaching/karma-yoga",
      children: [
        {
          label: "For B-Schools",
          href: "/teaching/karma-yoga/b-schools",
        },
        {
          label: "For India · Mehalchauri",
          href: "/teaching/karma-yoga/india",
        },
      ],
    },
    { label: "Business Simulation", href: "/teaching/business-simulation" },
    { label: "Executive MDPs", href: "/#mdp" },
  ],
};

export const placementsDropdown: NavDropdown = {
  label: "Placement Assistance",
  href: "/placements",
  items: [
    {
      label: "Personal Interview Preparation",
      href: "/placements/personal-interview-preparation",
    },
    {
      label: "Behavioral & Leadership Interview Questions",
      href: "/placements/behavioral-interview-questions",
    },
    {
      label: "Rigorous Industry Analysis",
      href: "/placements/industry-analysis",
    },
    {
      label: "Case Study Preparation",
      href: "/placements/case-study-preparation",
    },
    {
      label: "Case Frameworks",
      href: "/placements/case-frameworks",
    },
    {
      label: "Case Examples",
      href: "/placements/case-examples",
    },
    {
      label: "Case Interview Bank",
      href: "/placements/case-interview-bank",
    },
    {
      label: "Guesstimates",
      href: "/placements/guesstimates",
    },
    {
      label: "Logic & Puzzles",
      href: "/placements/logic-and-puzzles",
    },
    {
      label: "General Management Interviews",
      href: "/placements/general-management-interviews",
    },
    {
      label: "Product Management Interview Prep",
      href: "/placements/product-management-interview-prep",
    },
    {
      label: "Strategy & Entrepreneurship Interview Prep",
      href: "/placements/strategy-entrepreneurship-interview-prep",
    },
    {
      label: "Cracking Consulting Interviews",
      href: "/teaching/consulting-interviews",
    },
  ],
};

export const entrepreneurshipDropdown: NavDropdown = {
  label: "Entrepreneurship",
  href: "/teaching/how-to-build-a-startup",
  items: [
    {
      label: "How to Build a Startup?",
      href: "/teaching/how-to-build-a-startup",
      children: [
        {
          label: "Building a Durable Advantage",
          href: "/teaching/building-a-durable-advantage",
        },
        {
          label: "Raising Money Without Losing the Company",
          href: "/teaching/raising-money",
        },
        {
          label: "Finding Product-Market Fit",
          href: "/teaching/product-market-fit",
        },
        {
          label: "Hiring Your First Five People",
          href: "/teaching/hiring-first-team",
        },
        {
          label: "Pitching and Storytelling",
          href: "/teaching/pitching-storytelling",
        },
      ],
    },
    { label: "The Entrepreneurship Shelf", href: "/teaching/reading-and-watching-list" },
  ],
};

export const aiDropdown: NavDropdown = {
  label: "AI Initiatives",
  href: "/ai-initiatives",
  items: [
    { label: "AI for Educators", href: "/ai-initiatives/ai-for-educators" },
    { label: "AI for Students", href: "/ai-initiatives/ai-for-students" },
    {
      label: "AI Mini Hackathon",
      href: "/ai-initiatives/ai-hackathon",
      children: [
        { label: "Side Quests · AI Viva Bot", href: "/ai-initiatives/ai-hackathon/side-quests" },
      ],
    },
  ],
};

export const secondaryNavLinks: NavLink[] = [{ label: "Press & Media", href: "/press" }];

export const moreDropdown: NavDropdown = {
  label: "More",
  href: "/#gallery",
  items: [
    { label: "Gallery", href: "/#gallery" },
    { label: "Writing", href: "/writing" },
    {
      label: "Spirituality",
      href: "/spirituality",
      children: [
        {
          label: "Bhagavad Gita · Complete Text",
          href: "/spirituality/bhagavad-gita",
        },
        {
          label: "Ramcharitmanas · Complete Word Study",
          href: "/spirituality/ramcharitmanas",
        },
        {
          label: "Authentic Hanuman Chalisa",
          href: "/spirituality/hanuman-chalisa",
        },
        {
          label: "Authentic Vishnu Sahasranama",
          href: "/spirituality/vishnu-sahasranama",
        },
        {
          label: "Authentic Lalita Sahasranama",
          href: "/spirituality/lalita-sahasranama",
        },
        {
          label: "Authentic Shiva Tandava Stotram",
          href: "/spirituality/shiva-tandava-stotram",
        },
        {
          label: "Authentic Chandogya Upanishad",
          href: "/spirituality/chandogya-upanishad",
        },
        {
          label: "Srimad Bhagavatam · Skandha 1",
          href: "/spirituality/srimad-bhagavatam",
        },
      ],
    },
    {
      label: "Holistic Wellbeing",
      href: "/holistic-wellbeing",
      children: [
        {
          label: "Mental Wellbeing",
          href: "/holistic-wellbeing/mental-wellbeing",
        },
      ],
    },
    {
      label: "Comics & Fiction",
      href: "/comics",
      children: [
        { label: "Spider-Man", href: "/comics#spider-man" },
        { label: "Superman", href: "/comics#superman" },
        { label: "He-Man", href: "/comics#he-man" },
      ],
    },
    {
      label: "Mythology",
      href: "/mythology",
      children: [
        {
          label: "Mahabharata (Original)",
          href: "/mythology#mahabharata-original",
        },
        {
          label: "Ramayana (Original)",
          href: "/mythology#ramayana-original",
        },
        {
          label: "Immortals · 17 profiles",
          href: "/mythology/immortals",
        },
      ],
    },
    { label: "Contact", href: "/#contact" },
  ],
};

/**
 * A wider catch-all "More" used only at the compact nav tier (roughly
 * 1024–1535px, between the phone hamburger and the full desktop row).
 * Keep Learning Lab directly visible; collect Placement Assistance,
 * Entrepreneurship, Press & Media, and the regular More items here.
 */
export const compactMoreDropdown: NavDropdown = {
  label: "More",
  href: moreDropdown.href,
  items: [
    {
      label: placementsDropdown.label,
      href: placementsDropdown.href,
      children: placementsDropdown.items,
    },
    ...entrepreneurshipDropdown.items,
    ...secondaryNavLinks,
    ...moreDropdown.items,
  ],
};
