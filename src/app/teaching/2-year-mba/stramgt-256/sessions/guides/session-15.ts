import type { SessionGuide } from "../sessionGuideTypes";

export const session15Guide = {
  number: "15",
  question:
    "How should a multi-business corporation govern, fund and steer its businesses so strategy becomes performance?",
  summary:
    "Strategy fails more often in execution than in conception, and in a multi-business firm the corporate centre shapes execution through governance, capital allocation and performance management. This session examines what the centre should control, where it should put resources and how it should run each business without smothering it.",
  hook: "Strategy that never reaches the budget is only an opinion.",
  provocations: [
    "If Amazon’s corporate centre gave AWS and its newest ventures identical targets, review cycles and approval rights, which business would be harmed first, and why?",
    "When a strategy underperforms, how would you tell whether the plan was wrong or the organisation never executed it?",
  ],
  whyItMatters: [
    "Most strategy failures are not failures of analysis. Plans that look coherent in a board pack lose value as they pass through budgets, approvals, incentives and quarterly reviews, until the organisation is executing something other than what was chosen. In a multi-business corporation the losses multiply, because one corporate centre must govern businesses with different economics, clock speeds and capital needs.",
    "The skills here are the ones general managers are judged on: deciding which decisions the centre keeps and which it delegates, moving capital away from yesterday’s winners, and designing reviews that surface bad news early. Sessions 10–14 asked where the firm should compete. This session asks whether the organisation can deliver that choice.",
  ],
  objectives: [
    "Explain why value leaks between strategic plan and realised performance, using the logic of Mankins and Steele (2005).",
    "Distinguish strategic planning, strategic control and financial control as ways a corporate centre governs its businesses.",
    "Apply portfolio logic to decide where a multi-business firm should add, hold or withdraw capital.",
    "Design performance measures for a business unit that balance autonomy with accountability at its stage of development.",
    "Evaluate how Amazon governs businesses as different as retail, AWS, advertising, healthcare and satellite internet.",
  ],
  coreIdeas: [
    {
      title: "Value leaks between plan and performance",
      paragraphs: [
        "A strategy is a set of claims about how resources will become results. Each step between claim and result is a place where value can leak: unrealistic plans, resources that never arrive, vague accountability, slow detection of shortfalls. Mankins and Steele (2005) call this the strategy-to-performance gap and argue it persists partly because companies rarely track results against their plans.",
        "The gap matters because it corrupts learning. If results disappoint and nobody can say whether the plan or its execution failed, the next plan repeats the error. Their prescriptions follow: keep strategy simple and concrete, debate assumptions rather than forecasts, use a rigorous framework and common language, discuss resource deployments early, set clear priorities, monitor performance continuously and reward execution capability.",
      ],
      inPractice:
        "A division commits to a revenue target that assumes a new sales channel. Six months later revenue is short. Unless the review tracks whether the channel was built, staffed and funded as planned, the board cannot tell a flawed assumption from a stalled rollout.",
    },
    {
      title: "Governance: what the centre keeps",
      paragraphs: [
        "Chandler showed that as firms diversified, the multidivisional form separated strategic decisions at the centre from operating decisions in divisions. Goold and Campbell later distinguished three styles of corporate governance: strategic planning, where the centre shapes business strategies closely; strategic control, where it agrees plans and then monitors them; and financial control, where it sets financial targets and leaves strategy largely to the businesses.",
        "No style is best in general. Close involvement helps when businesses share resources and the centre understands their markets; it hurts when the centre lacks that knowledge or slows decisions. Financial control suits unrelated portfolios but can starve long-horizon investments. The board, in turn, must hold management to account for the whole portfolio, not only the headline business.",
      ],
      inPractice:
        "Berkshire Hathaway leaves its operating businesses largely to their own managers while the centre controls capital allocation. That suits a portfolio with few operating linkages; it would struggle where businesses must share technology, customers or infrastructure.",
    },
    {
      title: "Managing the portfolio means reallocating capital",
      paragraphs: [
        "A corporate portfolio is less a list of businesses than a stream of allocation decisions. The default is inertia: each unit receives roughly what it received last year, because budgets are negotiated incrementally and unit heads defend their share. Cash from mature businesses then props up weak ones while promising ones wait.",
        "Tools such as the BCG growth-share matrix imposed early discipline but treat businesses as independent. Better questions are whether each business can earn more than its cost of capital over a realistic horizon, whether the centre adds value to it, and whether another owner would do better. Exit is as much a portfolio decision as entry.",
      ],
      inPractice:
        "After Andy Jassy became chief executive, Amazon closed initiatives such as its physical bookstores and Amazon Care while continuing to fund AWS and Amazon Leo (formerly Project Kuiper). Each choice is a reallocation: capital released from one bet becomes available for another.",
    },
    {
      title: "Steering each business without smothering it",
      paragraphs: [
        "Within each business, implementation runs through structure, processes, incentives and people. The centre’s tools are targets, budgets, reviews and leadership appointments. Uniform tools are convenient but misleading: a mature business can be held to margins and cash, while an emerging one needs milestones that measure learning, such as adoption, unit economics or technical progress.",
        "Two failure modes recur. Over-control slows decisions and pushes risk upwards; under-control lets units drift from corporate priorities. Clear decision rights, few priorities and measures tied to the strategy rather than only the budget reduce both. Incentives matter because managers execute what they are measured and paid for.",
      ],
      inPractice:
        "Amazon has publicly described small autonomous teams, single-threaded leaders who own one initiative, and narrative memos read at the start of meetings. These are governance devices: they assign clear ownership and force assumptions into writing before resources are committed.",
    },
  ],
  framework: {
    title: "The implementation diagnostic",
    intro:
      "Use these levers to locate where value leaks between a corporation’s strategy and its results.",
    columns: ["Lever", "Diagnostic question", "Warning sign"],
    rows: [
      [
        "Governance style",
        "Does the centre’s involvement match each business’s relatedness and the centre’s own knowledge?",
        "Identical approvals and reviews for every business",
      ],
      [
        "Capital allocation",
        "Does capital move towards the best expected returns across units?",
        "Budgets track last year plus a negotiated increment",
      ],
      [
        "Targets and measures",
        "Do measures fit each business’s stage and strategy?",
        "New ventures judged by mature-unit returns",
      ],
      [
        "Performance reviews",
        "Are results tracked against the plan’s assumptions often enough to change course?",
        "Shortfalls discovered at year end",
      ],
      [
        "Decision rights and incentives",
        "Does each leader know what they own and gain from executing the strategy?",
        "Diffuse ownership; pay tied only to the budget",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon began as an online bookseller and now runs businesses with very different economics: online and physical retail, a third-party marketplace, logistics, Amazon Web Services, advertising, devices, media, primary care through One Medical and the Amazon Leo satellite network. Since Andy Jassy succeeded Jeff Bezos as chief executive, the company has closed some initiatives and kept funding others.",
      "Read the case as an implementation problem: which decisions sit with the centre, how capital moves between businesses, and how each business is measured and steered.",
    ],
    prepare: [
      "Map Amazon’s main businesses by capital intensity, time to profit and dependence on shared assets. Which need close central involvement?",
      "Which governance style describes how the centre treats AWS, and how it treats newer bets such as healthcare or satellites? Should they differ?",
      "Identify one exit and one continued investment. What criteria would justify each?",
      "Where could value leak between Amazon’s stated strategy and its results? Use Mankins and Steele’s rules to locate the leaks.",
      "Would Amazon’s businesses be worth more as separate companies? What would be lost?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Companies typically realise only part of the value their strategies promise. The loss comes from weak links between planning, resource allocation, performance tracking and accountability, and seven practical rules can narrow it.",
      readFor:
        "Extract the seven rules and the main causes of lost performance. Then test which rules Amazon’s governance satisfies, and where a diverse portfolio makes them harder to apply.",
    },
  ],
  discussion: [
    "Is Amazon’s breadth evidence of a capable corporate centre or of a portfolio no centre can govern well?",
    "Should AWS be judged on margins and cash while healthcare is judged on milestones, and who decides when a milestone business must start earning returns?",
    "If the centre must cut capital spending, would you protect the mature cash generator or the uncertain long-horizon bet, and what would you give up?",
    "When a business misses its plan, what evidence would show that the strategy, rather than its execution, was at fault?",
    "Does a strong founder-era culture substitute for formal governance, or does it hide risks the board should see?",
  ],
  pitfalls: [
    {
      trap: "Treating a missed target as an execution failure without checking whether the plan’s assumptions were realistic.",
      better:
        "Track results against the plan’s specific premises, not only its totals, to separate assumption errors from delivery errors.",
    },
    {
      trap: "Applying one governance style and one set of targets to every business in the portfolio.",
      better:
        "Match the centre’s involvement and the measures to each business’s economics, maturity and links with others.",
    },
    {
      trap: "Allocating capital by last year’s budget and each unit head’s negotiating strength.",
      better:
        "Fund businesses by expected returns and the centre’s ability to add value, and plan exits as seriously as entries.",
    },
  ],
  takeaways: [
    "Strategy creates value only when plans, resources, measures and incentives point the same way.",
    "The strategy-to-performance gap persists when nobody tracks results against the plan’s assumptions.",
    "A corporate centre must choose what it controls; the right style depends on portfolio relatedness and its own knowledge.",
    "Portfolio management is continual capital reallocation, including the discipline to exit.",
    "Each business needs measures suited to its stage: cash and margins for mature units, learning milestones for new bets.",
  ],
  bridge: {
    from: "Session 14 asked how a corporate parent adds value and manages linkages across businesses. That defined what the centre should do; this session asks how it gets done.",
    to: "Session 16 turns to mergers and acquisitions, the fastest and riskiest way to reshape a portfolio, and asks whether acquirers capture the value their deals promise.",
  },
} satisfies SessionGuide;
