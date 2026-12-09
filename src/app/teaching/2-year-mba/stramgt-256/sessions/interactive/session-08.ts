import type { InteractivePack } from "./interactiveTypes";

export const session08Pack = {
  number: "08",
  firstPrinciples: [
    {
      premise:
        "A customer buys only when perceived value exceeds price, and a firm survives only when price exceeds cost.",
      implication:
        "Advantage must be measured as the value–cost gap relative to rivals, not as price, revenue or market share alone.",
    },
    {
      premise:
        "Activities that raise perceived value, such as features, service and brand, usually cost money to perform.",
      implication:
        "Most firms face a trade-off, so a position needs a clear primary lever and activities aligned to it.",
    },
    {
      premise:
        "Rivals copy what is visible and separable faster than what is embedded in systems, routines and networks.",
      implication:
        "Durable positions rest on interlocking activities and complements, not on single features or one-off cost cuts.",
    },
    {
      premise: "Customers differ in what they value and how much they will pay for it.",
      implication:
        "Scope is a choice: serve the broad market, or tailor to a segment that broad rivals serve poorly.",
    },
  ],
  socratic: [
    {
      question:
        "Two water brands sell at very different prices and both earn healthy profits. What must be true about each one’s costs and customers?",
      hint: "Separate what the buyer will pay from what it costs to produce.",
      reasoning:
        "Profit per unit is price minus cost, and price is capped by willingness to pay. The cheap brand must have unusually low costs, perhaps a nearby source and efficient distribution. The expensive brand must have customers whose willingness to pay far exceeds its added costs, built on brand or perceived purity. Both have wide value–cost gaps achieved by opposite means, so price alone tells you nothing about advantage.",
    },
    {
      question:
        "If price only splits value between customer and firm, what must a firm do better than rivals to have an advantage?",
      hint: "Think about the total gap before it is split.",
      reasoning:
        "It must create a larger gap between willingness to pay and cost than rivals do. With a larger gap it can give customers more surplus and still keep more margin. It can widen the gap by raising V faster than C, which is differentiation, or by lowering C while holding V near rivals’, which is cost leadership. Porter’s generic strategies arrive as the only two levers the equation allows.",
    },
    {
      question: "Why can’t most firms pursue both levers at full strength and dominate everyone?",
      hint: "Consider what raising perceived value usually requires a firm to spend.",
      reasoning:
        "Value and cost tend to move together: features, service, brand and customisation cost money, while standardisation and scale limit variety. Pursuing both usually produces conflicting activities, leaving the firm costlier than the cost leader and less valued than the differentiator. That is Porter’s stuck in the middle. A position earns advantage when activities consistently reinforce one lever.",
    },
    {
      question:
        "Nvidia charges premium prices for chips TSMC manufactures. Where does the extra willingness to pay come from, and why haven’t rivals copied it?",
      hint: "Look beyond the chip to what developers have built around it.",
      reasoning:
        "Performance matters, but much of the value lies in complements: the CUDA platform, its libraries and tools, the developer habits built over many years, plus networking and full systems. More developers make the hardware more valuable to buyers, and more buyers attract developers. This cross-side network effect makes differentiation self-reinforcing, so a rival with a faster chip alone does not close the gap.",
    },
    {
      question:
        "When could a rival break the trade-off and beat an entrenched differentiator on both value and cost?",
      hint: "Ask which customers are over-served and what they would happily give up.",
      reasoning:
        "When the incumbent over-serves some customers, a rival can eliminate those features, lower cost and reinvest in what those customers newly value, which Kim and Mauborgne call value innovation. Cloud providers designing chips for their own workloads illustrate the threat: they need less generality. The boundary condition is that this usually wins specific segments; it rarely displaces a differentiator whose complements are valued across the market.",
    },
  ],
  simulation: {
    title: "Escaping the Middle at Brewlane",
    role: "You lead strategy at Brewlane Cafés, a mid-priced Indian coffee chain.",
    brief:
      "Brewlane Cafés runs a mid-sized chain of coffee shops across Indian metros, priced between international premium chains and app-based takeaway kiosks. For years the middle was comfortable. Now premium chains are opening smaller stores with loyalty apps, and kiosks sell acceptable coffee far more cheaply. Same-store sales are flat and margins are thinning. The board wants a defensible position within two years. You have customer research, café-level cost data and modest capital for refits, but not enough to outspend either rival group.",
    rounds: [
      {
        situation:
          "Research shows two customer groups. Commuters want speed and low prices, and increasingly use kiosks. Freelancers, students and remote workers stay for hours, rate Brewlane’s seating, power points and Wi-Fi above rivals’, and say they would pay more for guaranteed space. Premium chains are crowded at peak times. Your leadership team proposes three directions.",
        options: [
          {
            choice:
              "Cut menu prices close to kiosk levels, keeping the current café format and service to win back commuters.",
            outcome:
              "Commuter traffic rises briefly, but each cup still carries café rent, seating and staff costs that kiosks avoid. Price falls while cost stays put, so the wedge shrinks, and kiosks match the cut. Brewlane is now cheaper but not low-cost, more firmly stuck in the middle.",
            points: 0,
            principle: "Lowering price without lowering cost is not cost leadership.",
          },
          {
            choice:
              "Reposition as a focused differentiator for people who work from cafés, building on seating, power and reliable connectivity.",
            outcome:
              "This builds on value drivers customers already rate above rivals’ and that kiosks cannot offer. Willingness to pay rises in a segment premium chains serve poorly at peak hours. Brewlane gives up some commuter traffic, but its value–cost gap widens where it chooses to compete.",
            points: 3,
            principle: "Focused differentiation built on value drivers rivals cannot easily match.",
          },
          {
            choice:
              "Launch a premium single-origin menu and intensive barista training to match international chains on coffee quality.",
            outcome:
              "Costs rise at once, but customers still see the international chains as the quality benchmark and will not pay their prices at Brewlane. Value rises less than cost, and the firm fights on its rivals’ strongest ground with a weaker brand.",
            points: 1,
            principle: "Differentiation pays only when added value exceeds added cost.",
          },
        ],
      },
      {
        situation:
          "The work-café format succeeds in pilot stores. Refitting the rest strains cash, and finance proposes savings. Data show takeaway counters serve mostly commuters, many menu items rarely sell to the new segment, and workers’ busiest hours run from mid-morning to late afternoon. Which savings plan do you back?",
        options: [
          {
            choice:
              "Reduce Wi-Fi bandwidth and floor staff in seating areas, the two largest operating costs in the new format.",
            outcome:
              "Savings are immediate, but they hit the very attributes that justify the premium. Regulars notice slow connections and untidy tables, renewals fall and willingness to pay drops faster than cost. The wedge narrows from the value side.",
            points: 0,
            principle: "Cost cuts must not erode the drivers of differentiation.",
          },
          {
            choice:
              "Close commuter takeaway counters, trim rarely bought menu items and align staffing with the segment’s peak hours.",
            outcome:
              "These costs serve customers Brewlane no longer targets. Removing them lowers cost without touching what remote workers value, and frees cash for refits. The activity system becomes more coherent, with every remaining cost supporting the chosen position.",
            points: 3,
            principle: "Eliminate costs the target segment does not value.",
          },
          {
            choice:
              "Apply a uniform cost cut across every café and function so that no team bears an unfair burden.",
            outcome:
              "The plan is easy to communicate and saves money, but it treats value-creating and non-value costs alike. Some savings come from seating and service, some from unused activities. The wedge improves slightly at best, and the position grows less distinct.",
            points: 1,
            principle: "Cost discipline should follow the strategy, not spread evenly.",
          },
        ],
      },
      {
        situation:
          "Two years on, Brewlane’s work cafés are profitable. A premium chain announces work lounges in its larger stores, and a co-working operator starts selling day passes with free coffee. Investors urge rapid growth. You must decide how to defend and extend the position.",
        options: [
          {
            choice:
              "Open work cafés in every high-footfall commuter location nationwide to build scale before rivals do.",
            outcome:
              "Growth looks impressive, but many new sites suit commuters rather than long-stay workers. Utilisation falls, rent per occupied seat rises and the fit that made focus profitable weakens. Brewlane drifts back towards the broad middle it escaped.",
            points: 1,
            principle: "Focus fails when expansion outruns the segment’s fit.",
          },
          {
            choice:
              "Build hard-to-copy complements: a seat-booking membership app, employer-paid passes for hybrid staff and community events that grow with membership.",
            outcome:
              "Members gain switching costs from booked routines and a community that becomes more valuable as it grows. Employer-paid passes bring in members, more members justify more locations, and wider coverage attracts further employers. Rivals must assemble the whole system, not copy one feature.",
            points: 3,
            principle: "Complements and network effects make differentiation durable.",
          },
          {
            choice:
              "Cut membership prices sharply to undercut the premium chain and the co-working operator before they gain traction.",
            outcome:
              "Price cuts hand surplus to customers without changing cost or value. Rivals with deeper pockets match them, and Brewlane’s margin, the reward for its differentiation, shrinks. A value contest has become a price war Brewlane cannot win.",
            points: 0,
            principle: "Differentiators should not compete on price alone.",
          },
        ],
      },
    ],
    debrief:
      "Brewlane began stuck in the middle: costlier than kiosks and less valued than premium chains. Cutting price or adding expensive quality would have narrowed its wedge further. The winning path chose a segment where it already had value drivers rivals lacked, cut only the costs that segment did not value, and then deepened the position with complements and network effects that rivals must copy as a system. Each step widened V minus C relative to rivals, the test behind every generic strategy.",
  },
  quiz: [
    {
      stem: "A supermarket chain charges the same prices as rivals and offers comparable range and service, yet earns markedly higher margins than any of them. Which explanation best fits?",
      options: [
        "It is a differentiator, since higher margins signal a premium position",
        "It is a cost leader, holding value at parity on a lower cost base",
        "It is stuck in the middle but benefiting from temporary luck",
        "It is a focused differentiator serving a niche segment",
      ],
      answer: 1,
      explanation:
        "Same price and comparable value mean V and P match rivals’, so the extra margin must come from lower C: cost leadership priced at parity. The tempting distractor equates high margins with differentiation, but differentiation shows up as higher willingness to pay and usually higher prices, neither of which is present here.",
    },
    {
      stem: "A business hotel adds an expensive rooftop spa. Guests praise it in reviews, but room rates and occupancy are unchanged a year later. What has happened to its competitive position?",
      options: [
        "Its differentiation has strengthened because guests value the spa",
        "It has shifted from a broad to a focused scope",
        "It has become a cost leader through added scale",
        "Its value–cost gap has narrowed: cost rose without higher willingness to pay",
      ],
      answer: 3,
      explanation:
        "Differentiation is tested by willingness to pay, revealed in rates or occupancy. Neither moved while cost rose, so V minus C fell. Praise in reviews is the tempting signal, but liking a feature is not the same as paying more for it, and admired features can still destroy value.",
    },
    {
      stem: "Large buyers demand steep price cuts from every supplier in an industry where products are broadly comparable. Why is the cost leader typically best placed to withstand this pressure?",
      options: [
        "Its lower costs let it stay profitable at prices that leave rivals losing money",
        "Buyers avoid pressuring the largest supplier for fear of retaliation",
        "Its customers face higher switching costs than rivals’ customers do",
        "It can always raise prices later to recover lost margin",
      ],
      answer: 0,
      explanation:
        "Buyer power pushes price towards cost, and the firm with the lowest cost keeps a margin longest. Higher switching costs are tempting, but they protect differentiators with loyal customers; a cost leader offering parity value usually faces buyers who could switch easily, so its defence is cost itself.",
    },
    {
      stem: "Nvidia has long made its CUDA developer tools freely available while charging premium prices for its hardware. Which logic from two-sided markets best explains this choice?",
      options: [
        "Software is cheap to produce, so charging for it is pointless",
        "Free tools are expected by industry convention and carry no strategic purpose",
        "Developer adoption raises the hardware’s value to buyers, so subsidising developers supports the paying side",
        "Free tools signal low quality, so hardware is priced high to compensate",
      ],
      answer: 2,
      explanation:
        "Eisenmann, Parker and Van Alstyne argue platforms subsidise the side whose participation attracts the side that pays. More CUDA developers mean more software running on Nvidia chips, raising buyers’ willingness to pay. Low marginal cost is tempting, but it does not explain giving away an asset that could be charged for; cross-side effects do.",
    },
    {
      stem: "A firm makes premium parts for restoring vintage motorcycles and dominates that niche. Its board proposes entering the mass market for commuter-motorcycle parts. What is the strongest strategic concern?",
      options: [
        "Mass markets never yield profits for specialist firms",
        "Its tailored activities may not fit a segment where scale-driven cost leaders compete on price",
        "Vintage restorers will immediately stop buying from the firm",
        "Its niche customers will demand lower prices once it sells mass-market parts",
      ],
      answer: 1,
      explanation:
        "The firm’s advantage comes from tailoring to restorers’ needs. Commuter parts reward scale, standardisation and low cost, which its activities are not built for, so it risks being stuck in the middle. The first option is tempting but overstated: specialists can win in mass markets, just not with a niche activity system.",
    },
  ],
  badge: {
    name: "Wedge Strategist",
    description:
      "Shows you can diagnose how a firm widens its value–cost gap and judge whether rivals can close it.",
  },
} satisfies InteractivePack;
