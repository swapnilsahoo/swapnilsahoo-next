import type { InteractivePack } from "./interactiveTypes";

export const session04Pack = {
  number: "04",
  firstPrinciples: [
    {
      premise:
        "Customers buy outcomes, and many outcomes need several complementary products used together.",
      implication:
        "A firm’s value depends on complements it may not control, so strategy must cover partners, not just products.",
    },
    {
      premise:
        "Value created and value captured are different quantities; bargaining power and imitation decide the split.",
      implication:
        "Design the business model for capture, not just creation, or others will collect the value you generate.",
    },
    {
      premise: "In concentrated markets, each firm’s payoff depends on what its rivals choose.",
      implication:
        "Choose moves by anticipating responses; a plan that assumes passive rivals is a hope, not a strategy.",
    },
    {
      premise:
        "The future is unknowable to different degrees, and some commitments are costly to reverse.",
      implication:
        "Match commitment to uncertainty: bet big when you can shape outcomes, keep options open when you cannot.",
    },
  ],
  socratic: [
    {
      question:
        "An electric car with excellent range sits unsold because buyers worry about charging. Is the problem the car, the industry or something else?",
      hint: "Think about what the buyer is actually purchasing, and which pieces the carmaker does not supply.",
      reasoning:
        "The problem is a missing complement. Buyers purchase convenient mobility, which requires the car and charging together. Value is created by the system, so a firm whose product depends on scarce complements must either build them, persuade others to build them, or wait. Five forces analysis of the car industry alone would not reveal this constraint.",
    },
    {
      question:
        "If the carmaker builds the chargers itself, who captures the value they create, and what does it cost?",
      hint: "Compare control and margin against capital, speed and who else could use the chargers.",
      reasoning:
        "Building the complement gives control over quality and customer experience and can lock buyers in, so the firm captures more. The cost is capital, management attention and slower scaling than an open network. The business model choice is a trade-off between capture and the size of the market: proprietary complements can limit adoption, while open ones help rivals.",
    },
    {
      question:
        "An incumbent rival watches this entrant. What determines whether it responds quickly, slowly or not at all?",
      hint: "Consider what the rival wants, what it believes and what it is able to do.",
      reasoning:
        "Competitor analysis predicts responses from goals, assumptions, current strategy and capabilities. An incumbent that believes electric cars are a niche, earns its margins from existing models and depends on dealers will respond slowly. Mistaken assumptions are the entrant’s window; they also signal when the window will close, because assumptions shift once evidence becomes undeniable.",
    },
    {
      question:
        "The entrant announces a giant battery factory before demand exists. Why might that public commitment change rivals’ behaviour?",
      hint: "Ask whether the commitment is visible, costly to reverse and therefore believable.",
      reasoning:
        "A visible, irreversible investment signals that the entrant will compete at scale whatever rivals do. If rivals believe it, entering head-on looks less attractive, or they may choose to partner instead. Commitment works by removing the entrant’s own options; a promise that is cheap to abandon changes nothing because rivals discount it.",
    },
    {
      question: "When would that same irreversible commitment be a mistake?",
      hint: "Think about how much of the future the firm can actually see or shape.",
      reasoning:
        "Commitment pays when the firm faces a clear future or can shape it. Under true ambiguity, for example unknown technology or regulation, a big irreversible bet may lock in the wrong path. Courtney, Kirkland and Viguerie’s logic suggests options and no-regrets moves there, preserving the right to play until uncertainty resolves. The boundary condition is the level of residual uncertainty.",
    },
  ],
  simulation: {
    title: "Charging the Two-Wheeler Market",
    role: "You lead strategy at Tarani Motors, a fictional Indian electric two-wheeler maker.",
    brief:
      "Tarani Motors sells electric scooters in large Indian cities. Its product reviews well, but buyers in apartment blocks worry about charging, and delivery fleets need fast turnaround. Two larger rivals compete hard on price, and a petrol two-wheeler incumbent is weighing its own electric launch. Government incentives for electric vehicles exist but their future is uncertain. Tarani’s board wants a strategy that grows adoption and protects margins. You must decide how to handle the charging ecosystem, how to answer rivals and how much to commit under policy uncertainty.",
    rounds: [
      {
        situation:
          "Sales are stalling because buyers fear running out of charge. Battery-swapping stations could solve this, but nobody operates them at scale in your cities. A third-party operator would join if enough scooters used a compatible battery. Your engineers say a proprietary battery design gives slightly better performance.",
        options: [
          {
            choice:
              "Keep the proprietary battery and wait for charging to improve before expanding.",
            outcome:
              "The missing complement keeps buyers away. Performance gains are invisible when customers never buy. Rivals that solve charging take the urban fleet segment, and Tarani’s strong product stays a niche because the ecosystem bottleneck was never addressed.",
            points: 0,
            principle: "Missing complements cap value creation.",
          },
          {
            choice:
              "Adopt a compatible battery standard and co-invest with the operator in early swap stations along fleet routes.",
            outcome:
              "Tarani trades a little performance for a working ecosystem. Fleets adopt because swapping fits their routes, utilisation rises, and the operator expands. Tarani captures value through vehicle sales and a revenue share, while seeding the complement where adoption risk was highest.",
            points: 3,
            principle: "Manage co-innovation and adoption risk by seeding complements.",
          },
          {
            choice: "Build and run a fully proprietary swap network for Tarani scooters only.",
            outcome:
              "Customers get a reliable service and Tarani controls the experience, but capital and management attention are stretched thin. Coverage grows slowly, which limits adoption. Capture per customer is high, but there are too few customers to justify the network.",
            points: 1,
            principle: "Proprietary complements trade adoption for capture.",
          },
        ],
      },
      {
        situation:
          "One larger rival cuts scooter prices sharply. Its parent group has deep pockets and has said publicly that it wants market leadership. Your analysis shows its fleet offer is weak and its swap coverage thin. Your sales team wants to match the cut across all models immediately.",
        options: [
          {
            choice: "Match the price cut across every model and segment.",
            outcome:
              "The rival, committed to leadership and better funded, cuts again. Both firms lose margin in a classic prisoner’s dilemma, and Tarani runs short of cash for its ecosystem investments. Buyers learn to wait for discounts.",
            points: 0,
            principle: "Price wars destroy value when rivals are committed.",
          },
          {
            choice:
              "Hold list prices, bundle swap subscriptions for fleets and target segments where the rival is weak.",
            outcome:
              "Tarani avoids a war it cannot win and competes where its ecosystem advantage matters. Fleet customers value uptime more than sticker price. The rival’s cut wins some retail buyers, but Tarani’s margins and its most valuable segment hold.",
            points: 3,
            principle: "Use competitor analysis to choose where to fight.",
          },
          {
            choice: "Announce that Tarani will undercut any rival price, whatever it costs.",
            outcome:
              "The threat is not credible: rivals know Tarani is smaller and cash-constrained. When the rival tests the promise, Tarani either backs down and loses credibility or bleeds cash. Commitments only deter when rivals believe you can carry them out.",
            points: 1,
            principle: "Threats must be credible to change behaviour.",
          },
        ],
      },
      {
        situation:
          "The government is reviewing EV incentives. Outcomes could range from extension to sudden withdrawal, and battery chemistry is also shifting. A supplier offers Tarani a long-term exclusive cell contract at an attractive price if it commits to large volumes for several years.",
        options: [
          {
            choice: "Sign the large exclusive contract to lock in low costs.",
            outcome:
              "If incentives continue and the chemistry holds, the deal looks shrewd. If incentives fall or a better chemistry emerges, Tarani is locked into volumes and technology it cannot use. The bet ignored that the range of futures was wide.",
            points: 1,
            principle: "Big bets suit clear futures, not wide ranges.",
          },
          {
            choice: "Refuse all supplier commitments until the policy review concludes.",
            outcome:
              "Tarani avoids lock-in but loses supply priority and cost advantages while rivals secure capacity. Waiting is itself a choice, and here it surrenders position without buying much information, because the policy review will not settle the chemistry question.",
            points: 1,
            principle: "Pure waiting forgoes options and no-regrets moves.",
          },
          {
            choice:
              "Sign a smaller contract with options to scale and switch chemistry, and cut costs in ways valuable under any policy.",
            outcome:
              "Tarani secures supply for current demand, keeps the right to expand if incentives continue, and can switch if technology shifts. Cost reductions pay off in every scenario. The portfolio matches the level of uncertainty instead of betting on one future.",
            points: 3,
            principle: "Match posture and moves to the level of uncertainty.",
          },
        ],
      },
    ],
    debrief:
      "Each round tested a lens that the five forces leave out. Round 1 was an ecosystem problem: value depended on a complement nobody supplied, and seeding it with partners beat both waiting and full ownership. Round 2 required competitor analysis and game logic: a committed, richer rival makes a price war a trap and an empty threat useless. Round 3 asked you to match commitment to uncertainty, combining options and no-regrets moves when the future spans a wide range.",
  },
  quiz: [
    {
      stem: "A firm launches a product customers love, yet its profits stay thin because an independent app store collects most of the revenue from the experience. Which lens best diagnoses the problem?",
      options: [
        "Threat of new entrants",
        "Rivalry among existing competitors",
        "Business model: value creation versus value capture",
        "Operational effectiveness",
      ],
      answer: 2,
      explanation:
        "The firm creates value but a complementor captures it, which is a business-model capture problem. Rivalry is tempting, but the scenario names no rival undercutting the firm; the margin flows to a partner in the ecosystem. Fixing it requires rethinking how the firm charges or controls the complement.",
    },
    {
      stem: "A medical-device maker’s new product requires hospitals to retrain staff, insurers to approve reimbursement and software vendors to update systems. The device is ready. What is the main strategic risk?",
      options: [
        "Ecosystem co-innovation and adoption-chain risk",
        "High supplier power over components",
        "Weak threat of substitutes",
        "Low barriers to entry",
      ],
      answer: 0,
      explanation:
        "Success depends on several independent parties innovating and adopting, so the probabilities multiply. Supplier power is tempting because outside parties are involved, but the issue is not who can raise prices; it is whether others will act at all. Managing this needs partner incentives and sequencing.",
    },
    {
      stem: "An entrant is choosing between two markets. In one, the leading incumbent earns most of its profit there and its managers believe the segment is strategic. In the other, the leader sees the segment as peripheral. What does competitor analysis suggest?",
      options: [
        "Enter the first market because it is more profitable",
        "Avoid both, since incumbents always retaliate",
        "Enter both simultaneously to spread risk",
        "Enter the second market, where retaliation is less likely",
      ],
      answer: 3,
      explanation:
        "Competitor analysis predicts response from goals and assumptions. A rival that treats a market as core will fight hard; one that sees it as peripheral will respond slowly. The first market may be tempting for its profit pool, but expected retaliation can erase that advantage for an entrant.",
    },
    {
      stem: "A firm publicly announces it will build a large plant regardless of what rivals do, and signs non-cancellable contracts to do so. Why might this deter a rival from entering?",
      options: [
        "It shows the firm has superior technology",
        "It is a visible, irreversible commitment that makes the firm’s aggressive response credible",
        "It lowers buyer power in the industry",
        "It reduces the rival’s operating costs",
      ],
      answer: 1,
      explanation:
        "Commitment changes the game when it is visible, costly to reverse and therefore credible. The tempting answer is technology, but the announcement says nothing about capability; it changes the rival’s expectations of what the firm will do, which alters the rival’s payoff from entering.",
    },
    {
      stem: "A company faces a market whose regulation, technology and demand are all undefined, with no clear way to list plausible scenarios. Following Courtney, Kirkland and Viguerie, which approach fits best?",
      options: [
        "Commit fully to the most likely forecast",
        "Ignore uncertainty and focus on cost efficiency",
        "Use options and no-regrets moves, or try to shape the market if able",
        "Wait until the market is clear before acting at all",
      ],
      answer: 2,
      explanation:
        "This is true ambiguity, the highest level of uncertainty. A single forecast is meaningless, so big bets on it are dangerous. Waiting is tempting, but it surrenders position; small options, no-regrets moves or, for powerful players, shaping strategies preserve the right to play while learning.",
    },
  ],
  badge: {
    name: "Arena Game Master",
    description:
      "Shows you can map ecosystems, anticipate rivals and match strategic commitment to uncertainty.",
  },
} satisfies InteractivePack;
