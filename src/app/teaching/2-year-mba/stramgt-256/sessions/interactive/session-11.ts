import type { InteractivePack } from "./interactiveTypes";

export const session11Pack = {
  number: "11",
  firstPrinciples: [
    {
      premise:
        "Specialist suppliers serving many buyers spread fixed costs widely and face competitive pressure that keeps them efficient.",
      implication:
        "The market is the default; integration must justify giving up scale and competitive discipline.",
    },
    {
      premise:
        "Once one party sinks an investment useful only in a specific relationship, the other gains bargaining power to renegotiate terms.",
      implication:
        "Where specific investments are essential, ownership or credible long-term commitments protect the incentive to invest.",
    },
    {
      premise:
        "Knowledge gained by doing an activity is partly tacit and hard to transfer through contracts.",
      implication:
        "A firm may need to own a stage to build the capabilities and learning that drive its advantage.",
    },
    {
      premise: "Owned assets are fixed commitments, while technologies and demand keep changing.",
      implication:
        "Integration trades flexibility for control, so its value falls as uncertainty and the pace of change rise.",
    },
  ],
  socratic: [
    {
      question:
        "Why would a firm ever make something it could buy from a supplier who makes it more cheaply?",
      hint: "Think about what the purchase price alone leaves out.",
      reasoning:
        "Price is not the whole cost. Buying also involves searching, negotiating, monitoring and enforcing, plus the risk that the supplier behaves opportunistically. When those transaction costs are small, buying wins because the specialist’s scale and competition keep it efficient. Making pays only when the hidden costs of using the market, or the benefits of owning the activity, exceed the supplier’s production-cost advantage.",
    },
    {
      question:
        "Under what conditions do those hidden costs of buying become large enough to matter?",
      hint: "Consider what happens after one side has invested in assets tailored to the other.",
      reasoning:
        "They grow when assets are relationship-specific, when few alternative partners exist and when transactions are frequent and uncertain. After a party sinks a specific investment, the counterparty can renegotiate because the investor has nowhere else to go. Anticipating this holdup, firms underinvest or write costly contracts. Integration removes the counterparty and restores the incentive to invest.",
    },
    {
      question:
        "If integration solves holdup, why don’t firms integrate every stage of their value chain?",
      hint: "What does a captive unit lose that an outside supplier still has?",
      reasoning:
        "A captive unit no longer competes for business, so cost and quality can drift. Ownership raises fixed costs and locks the firm into technology and capacity that may become obsolete. It can turn customers or suppliers into rivals and attract regulators. Integration pays only where the market failure it fixes outweighs these governance costs.",
    },
    {
      question:
        "Amazon designs its own chips for AWS but relies on outside foundries to make them. What logic explains where it drew that boundary?",
      hint: "Separate the stage that shapes performance from the stage that rewards massive scale.",
      reasoning:
        "Chip design shapes how AWS services perform and what they cost, and builds capability rivals cannot easily buy, so owning it supports differentiation and learning. Fabrication demands enormous capital and scale that a specialist foundry spreads across many customers, so buying it preserves efficiency and flexibility. Amazon owns the knowledge-intensive interface and buys the scale-intensive stage: a targeted boundary, not full ownership.",
    },
    {
      question:
        "When might the learning motive for integration become a trap rather than a source of advantage?",
      hint: "Ask what happens when the learning is not unique or the technology shifts.",
      reasoning:
        "Learning justifies ownership only if the knowledge is valuable, hard to acquire through the market and relevant to future advantage. If rivals can buy the same capability from specialists, or the technology standardises so that today’s learning loses value, the firm bears fixed costs without a lasting edge. Managers can also cite learning to rationalise expansion. Taper arrangements test whether the learning is real before full commitment.",
    },
  ],
  simulation: {
    title: "Kesari’s Boundary Choices",
    role: "You lead corporate strategy at Kesari Appliances, a mid-sized Indian maker of fans and air coolers.",
    brief:
      "Kesari Appliances sells fans and air coolers across north and west India through distributors, dealers and online marketplaces. It buys motors from three outside suppliers and assembles in two plants. Margins are under pressure from larger national brands, and a tightening energy-efficiency standard is pushing the industry towards brushless DC (BLDC) motors, a technology still evolving fast. The board wants to know which stages of the value chain Kesari should own over the next five years. Capital is limited, and the founder favours bold moves.",
    rounds: [
      {
        situation:
          "All three suppliers make standard induction motors cheaply, but only one has strong BLDC expertise, and it also supplies Kesari’s largest rival. Kesari’s engineers want to co-design the motor, controller and blade together to win on efficiency. The founder proposes buying a motor factory outright to secure supply.",
        options: [
          {
            choice: "Buy a motor factory and produce all motors in-house, both induction and BLDC.",
            outcome:
              "Kesari gains control but takes on heavy fixed costs in commodity induction motors that suppliers make more cheaply, and locks into a factory just as BLDC technology shifts. Capital is drained from product and channel priorities.",
            points: 1,
            principle: "Integration costs: fixed commitments and lost flexibility.",
          },
          {
            choice:
              "Build an in-house BLDC design and controller team, keep buying induction motors, and contract BLDC production with two suppliers.",
            outcome:
              "Kesari owns the interdependent design interface where learning matters, keeps market discipline for commodity motors and reduces dependence on the rival-linked supplier. Commitment stays modest while a scarce capability grows inside the firm.",
            points: 3,
            principle: "Own the capability-critical interface; buy the scale-intensive stage.",
          },
          {
            choice: "Keep buying all motors from the BLDC specialist under a one-year contract.",
            outcome:
              "Costs stay low today, but Kesari depends on a supplier that also serves its rival, learns nothing about the core technology and has little leverage as designs become motor-specific. Holdup risk rises with every custom specification.",
            points: 0,
            principle: "Small-numbers bargaining and holdup risk.",
          },
        ],
      },
      {
        situation:
          "A year on, Kesari’s BLDC fans win strong reviews, but complaints about installation and after-sales service are dragging down ratings. Dealer service quality varies widely. A multi-brand service platform offers to handle installation and repairs for Kesari. A consultant instead proposes fifty company-owned stores with attached service centres.",
        options: [
          {
            choice: "Open fifty company-owned stores with service centres across the region.",
            outcome:
              "Kesari gains customer contact but takes on rent, staff and inventory in an infrequently bought category. Dealers, now facing a competitor, push rival brands. Fixed costs rise faster than sales, and channel conflict erodes reach.",
            points: 1,
            principle: "Forward integration can create channel conflict and fixed costs.",
          },
          {
            choice:
              "Contract the service platform, but own service standards, technician training, customer data and the booking interface.",
            outcome:
              "Kesari controls the customer interface and quality standard where its reputation is formed, while the platform’s multi-brand scale keeps cost per visit low. Dealer relationships stay intact, and every service ticket feeds Kesari’s product learning.",
            points: 3,
            principle: "Quasi-integration: control the customer interface without full ownership.",
          },
          {
            choice: "Leave service to dealers and concentrate on product engineering.",
            outcome:
              "Kesari avoids new costs, but the failure eroding its brand stays with partners who have little incentive to fix it. Ratings keep slipping and the efficiency advantage built in round one is diluted at the final handoff.",
            points: 0,
            principle: "Ignoring a market failure at a critical handoff.",
          },
        ],
      },
      {
        situation:
          "BLDC motors are now standardising, and several suppliers offer them at falling prices. Kesari’s design team proposes building a full motor line to capture supplier margin, citing the learning accumulated so far. It also suggests selling surplus motors to other appliance brands to fill capacity.",
        options: [
          {
            choice:
              "Build a full motor line, capture the supplier margin and sell surplus motors to other brands.",
            outcome:
              "As the technology standardises, specialists gain scale Kesari cannot match, and selling to rivals invites distrust. Kesari takes on fixed costs just as its learning advantage fades, turning a capability into a commodity business.",
            points: 0,
            principle: "Integrating a stage after it commoditises.",
          },
          {
            choice:
              "Taper: make a small share of premium motors in-house and buy most volume from competing suppliers.",
            outcome:
              "Kesari keeps a cost benchmark and design know-how for premium models, while supplier competition drives down volume prices. Commitment stays proportionate to the learning value that remains, and the in-house line gives credible leverage in negotiations.",
            points: 3,
            principle: "Taper integration as benchmark and fallback.",
          },
          {
            choice:
              "Disband the design team and buy complete motors and controllers off the shelf.",
            outcome:
              "Costs fall in the short run, but Kesari loses the ability to co-design premium products and to judge supplier quality. It drifts towards being a pure assembler competing on price against larger brands.",
            points: 1,
            principle: "Over-outsourcing erodes core capability.",
          },
        ],
      },
    ],
    debrief:
      "The strongest path treated each stage as a separate boundary decision. Kesari owned what shaped its advantage and could not be bought well, motor design and the service interface, and bought what specialists do at greater scale. Full integration loaded it with fixed costs and channel conflict; full outsourcing exposed it to holdup and hollowed out learning. As BLDC technology standardised, the value of ownership fell, so taper integration kept a benchmark without a heavy commitment. Boundaries should move as the industry evolves.",
  },
  quiz: [
    {
      stem: "A packaging firm must build a plant beside a single beverage bottler, with lines customised to that bottler’s container shapes. Which consideration most strongly favours integration or a long-term contract?",
      options: [
        "Economies of scale at the packaging firm",
        "Volatile consumer demand for beverages",
        "Holdup once the packaging firm’s specific investment is sunk",
        "The packaging firm’s weak brand recognition",
      ],
      answer: 2,
      explanation:
        "The plant is relationship-specific: once built, it has little value elsewhere, so the bottler can push prices down, and anticipating that, the supplier underinvests. Ownership or long-term commitment solves this. Scale economies are the tempting distractor, but they point the other way, favouring purchase from a specialist serving many customers.",
    },
    {
      stem: "Which situation most weakens the case for backward integration into a component?",
      options: [
        "The technology changes rapidly and many capable suppliers compete",
        "Only one supplier exists and it also serves your main rival",
        "The component must be co-designed closely with your product",
        "Your tooling for the component is useless to other buyers",
      ],
      answer: 0,
      explanation:
        "Rapid change makes owned assets prone to obsolescence, and a competitive supplier base removes holdup risk while supplying market discipline. Every other option strengthens the case for integration. The single-supplier option may look neutral, but small-numbers bargaining with a rival-linked supplier raises both holdup and supply-security risk.",
    },
    {
      stem: "A manufacturer produces a minority of a key input in-house and buys the rest from several suppliers. What is the main strategic benefit of this arrangement?",
      options: [
        "It eliminates supplier bargaining power entirely",
        "It guarantees the lowest possible input cost",
        "It avoids any fixed investment in production",
        "It provides a cost benchmark and fallback while retaining market discipline",
      ],
      answer: 3,
      explanation:
        "Taper integration shows the firm what the input really costs to make and gives a credible alternative if suppliers misbehave, while outsiders still compete for most volume. The tempting claim that it eliminates supplier power overstates the effect: leverage shifts towards the buyer, but suppliers keep some.",
    },
    {
      stem: "A software platform company opens its own retail stores mainly to observe how customers use its products and to gather direct feedback. Which motive for forward integration does this best illustrate?",
      options: [
        "Classic protection against holdup",
        "Learning and control of the customer interface",
        "Foreclosing rivals from distribution channels",
        "Securing scarce raw materials",
      ],
      answer: 1,
      explanation:
        "The rationale is knowledge gained at the point of use, a contemporary motive that goes beyond transaction-cost logic. Holdup protection tempts because stores require investment, but no relationship-specific asset is exposed to an opportunistic counterparty here; the firm could sell through retailers without being held up.",
    },
    {
      stem: "An e-commerce firm builds its own delivery network, then sells delivery capacity to outside sellers who also compete with its retail arm. Which cost of integration is most likely to surface?",
      options: [
        "Loss of economies of scale in delivery",
        "Inability to coordinate delivery scheduling",
        "Channel conflict as rival sellers distrust a competitor’s infrastructure",
        "Lower fixed costs that reduce operating leverage",
      ],
      answer: 2,
      explanation:
        "Selling capacity externally adds volume, but buyers who compete with the firm worry about data use and preferential treatment, which limits uptake. Loss of scale is the tempting distractor, yet external sales increase scale; the constraint is trust created by integration, not volume.",
    },
  ],
  badge: {
    name: "Boundary Architect",
    description:
      "Shows you can decide which value-chain stages to own, taper or buy, and defend the choice.",
  },
} satisfies InteractivePack;
