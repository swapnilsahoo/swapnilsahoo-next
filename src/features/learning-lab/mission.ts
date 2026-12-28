export const labMission = {
  purpose: "Making learning freely accessible to everyone",
  promise: "Learn freely. Think independently. Build your future.",
} as const;

/**
 * Purpose, mission, vision and values of Swapnil Sahoo Learning Lab Private Limited, written
 * at the founder's request on 27 November 2026. They build on the founder's own lines above
 * and on the knowing–doing gap in entrepreneurship-journey.ts. docs/learning-lab/services-and-purpose.md
 * records the reasoning; keep the claims within what the Lab offers today.
 */
export const labPurpose = {
  headline: "Make learning free. Help people act on it.",
  statement:
    "Swapnil Sahoo Learning Lab Private Limited exists to make learning freely accessible to everyone, and to help people turn what they learn into action.",
  why: "Courses, books and startup advice are everywhere. Turning them into action is the hard part. We start with entrepreneurship: the gap between knowing entrepreneurship and doing it.",
  pillars: [
    {
      label: "Purpose",
      question: "Why we exist",
      text: "To make learning freely accessible to everyone, and to help people turn what they learn into action.",
    },
    {
      label: "Mission",
      question: "What we do now",
      text: "Help aspiring entrepreneurs aged 18 and over move from knowing entrepreneurship to doing it, with free tools, short courses, a 14-day customer experiment and a seven-module journey from startup idea to venture growth.",
    },
    {
      label: "Vision",
      question: "Where we are going",
      text: "Free, practical learning from school to doctoral study, across entrepreneurship, management, engineering and research.",
    },
  ],
  values: [
    {
      title: "Free as much as possible",
      text: "Our courses, tools and founder feedback are free, and we want to keep learning free of cost as much as possible. Voluntary support helps, and never buys a place, feedback or a certificate.",
    },
    {
      title: "Learning by doing",
      text: "Understand, apply, question, act. Each resource ends in something you do, not only something you read.",
    },
    {
      title: "Evidence over opinion",
      text: "Count what people do, not what they say. We hold our own ideas to the same test.",
    },
    {
      title: "Honest promises",
      text: "We say what is open, what is planned and what we cannot promise. No funding, job, business success or certificate is guaranteed.",
    },
    {
      title: "Independent thinking",
      text: "We help you reason for yourself. AI is a tool; human judgement stays responsible.",
    },
  ],
} as const;

/**
 * The founder's own statement of the company's purpose, supplied on 28 December 2026 from the
 * founder's public profile. The wording is the founder's; only small slips were corrected.
 * It describes aims as well as work done so far, so the page links to what is open today.
 */
export const labFounderPurpose = {
  paragraphs: [
    "The children of the 2020s have been born directly into the age of iPhones, Netflix and Google. It is impractical to make them sit in front of a blackboard or a Zoom class, expecting them to remember irrelevant information. Can an edtech do something about this? We plan to create a metaverse of learning. We want to provide a service that taps the market demand for online tutoring services, AI, cybersecurity, a few MBA core courses and computer science education. We aspire to build an online community for school students and graduates studying subjects relevant to the need of the hour (for example, AI in 2021–28).",
    "Education is undergoing a generational change, and we plan to be at the forefront of building products that will accelerate this shift. We are developing AI tools that aim to help people make complex life decisions, such as which college to attend and which major to choose. We want to help K-12 government district schools maximise student outcomes with limited resources, whether human resources or products, by making sure that every dollar or rupee is aligned with activities that are effective for students.",
  ],
  commitments: [
    "We founded Swapnil Sahoo Learning Lab Private Limited to provide free entrepreneurship education to college students in India. Gradually, the Learning Lab is intended to be a platform for live-taught online education, from K-12 to corporate. We want to make it free of cost as much as possible.",
    "We developed a 14-day online guide to help students engage with potential customers and test business ideas.",
    "We aim to create additional resources in strategy and management to further support aspiring entrepreneurs.",
    "We foster partnerships with students and faculty to ensure the accessibility and sustainability of educational resources.",
  ],
} as const;

export const educationPathways = [
  {
    id: "school-learning",
    title: "School Learning",
    status: "Planned",
    scope:
      "KG 1 through Class 12: literacy, numeracy, scientific curiosity and independent thinking.",
    today:
      "A structured school-learning pathway is not available yet. The current adult pilot and account services are not for children.",
    href: "/learning-lab/purpose#school-learning",
    action: "Read the school-learning plan",
  },
  {
    id: "engineering",
    title: "Engineering",
    status: "Planned",
    scope:
      "B.Tech-level learning in computer science and electronics, connecting concepts with practical projects.",
    today:
      "A complete engineering pathway is planned. Existing introductory applied-AI exercises are open today; they are not a B.Tech curriculum.",
    href: "/learning-lab/purpose#engineering",
    action: "Read the engineering plan",
  },
  {
    id: "management",
    title: "Management",
    status: "Resources available · pathway expanding",
    scope:
      "Build the knowledge, analytical skills and managerial judgement associated with a two-year MBA.",
    today:
      "Start with the published strategy teaching sessions, case practice, applied-AI lessons and business tools. Coverage is growing; this is not yet a complete MBA curriculum.",
    href: "/teaching/2-year-mba",
    action: "Explore management resources",
  },
  {
    id: "research-entrepreneurship",
    title: "Research & Entrepreneurship",
    status: "Resources available · pathway expanding",
    scope:
      "Research methods and doctoral-level learning in strategy and entrepreneurship, alongside practical venture exploration.",
    today:
      "Research-methods resources and entrepreneurship exercises are open. A comprehensive doctoral-level pathway remains a long-term goal.",
    href: "/research/phd-coursework",
    action: "Explore research resources",
  },
] as const;
