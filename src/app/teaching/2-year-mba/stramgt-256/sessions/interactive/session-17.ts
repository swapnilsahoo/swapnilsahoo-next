import type { InteractivePack } from "./interactiveTypes";

export const session17Pack = {
  number: "17",
  firstPrinciples: [
    {
      premise:
        "Firms cannot build every capability quickly; time, tacit knowledge and path dependence limit what internal development can deliver within a competitive window.",
      implication:
        "When speed matters, a firm must look outside its boundaries, and the question becomes how to access resources, not only whether to develop them.",
    },
    {
      premise:
        "Ownership gives control but carries costs: a premium, integration effort and the risk of destroying what made the target valuable.",
      implication:
        "Acquisition is worth its cost only when the value depends on tight, continuous coordination that a contract or stake cannot secure.",
    },
    {
      premise:
        "Partners with separate owners pursue their own interests, and contracts cannot specify every contingency in uncertain, knowledge-intensive work.",
      implication:
        "The governance form must align incentives and protect against opportunism in proportion to how hard the relationship is to monitor.",
    },
    {
      premise: "Under uncertainty, the ability to wait, learn and then commit has economic value.",
      implication:
        "Small, reversible alliances can act as real options, letting a firm expand or exit once the uncertainty resolves.",
    },
  ],
  socratic: [
    {
      question:
        "Your firm needs a capability it lacks and a rival is two years ahead. Why not simply build it yourself?",
      hint: "Think about time, tacit knowledge and what a competitive window allows.",
      reasoning:
        "Internal development preserves control and avoids sharing rents, but it is slow and uncertain, especially when the capability rests on tacit knowledge and experience. If the window closes before the capability matures, control over a late capability is worth little. So building is best when time is available and the capability is core; otherwise the firm must consider borrowing or buying.",
    },
    {
      question:
        "If you must look outside, what decides whether a contract will do or whether you need to own the source?",
      hint: "Ask how closely the two organisations must work together day to day.",
      reasoning:
        "The deciding variable is interdependence. If the partners can work separately and pool results, a contract suffices. If one partner’s output feeds the other’s, shared stakes help coordinate. If the teams must adjust to each other continuously, the coordination costs across a boundary become high, and ownership may be justified. Dyer, Kale and Singh call these modular, sequential and reciprocal synergies.",
    },
    {
      question:
        "Suppose the interdependence is deep but the value sits in a small team of researchers. Does that change the case for acquiring?",
      hint: "What happens to people and culture after a takeover?",
      reasoning:
        "Yes. Soft assets such as talent, culture and know-how can walk out or wither under integration. An acquisition may pay a premium for value that disappears after closing. An equity alliance or joint venture can align incentives and give access while leaving the partner’s organisation intact, which is why firms often take stakes in creative or research-driven companies rather than buying them.",
    },
    {
      question:
        "Apply this to Amazon. Why might a stake in an AI model developer plus a cloud partnership suit it better than ownership?",
      hint: "Consider uncertainty, soft assets and regulatory exposure together.",
      reasoning:
        "Generative AI is highly uncertain, the value sits in researchers and their culture, and a full acquisition would attract antitrust attention. A minority stake plus a cloud and chip partnership gives Amazon exposure, demand for AWS and learning, while keeping the developer independent and the commitment reversible. The trade-off is less control and the risk that the partner also works with rivals.",
    },
    {
      question: "When would the same reasoning tell you to stop partnering and buy?",
      hint: "Think about what changes as uncertainty falls and rivals circle.",
      reasoning:
        "Once uncertainty resolves and the resource proves central, the option has done its job. If rivals compete to secure the same scarce resource, or the work becomes reciprocal and requires tight integration, the costs of shared control rise and pre-emptive ownership becomes valuable. The boundary condition is that the resource must survive integration; if it would not, a deeper stake may still beat a takeover.",
    },
  ],
  simulation: {
    title: "Charging Ahead: The Battery Partnership",
    role: "You lead strategy at Ilaya Mobility, a Pune-based maker of electric two-wheelers.",
    brief:
      "Ilaya Mobility sells electric scooters across western India and is growing fast, but it buys battery cells from importers at volatile prices and has no in-house cell chemistry expertise. Rivals are announcing local cell plants. Kaelis Energy, a fictional South Korean cell maker, wants to enter India and needs a partner with distribution, regulatory knowledge and assured demand. A small domestic battery-pack start-up is also for sale. Your board wants secure, lower-cost cells within three years without betting the company on an unproven technology.",
    rounds: [
      {
        situation:
          "Cell technology is evolving quickly, and the know-how sits with Kaelis’s engineers. Kaelis will not sell itself, but it is open to a contract or a joint venture. The start-up assembles packs but does not make cells. Choose your route.",
        options: [
          {
            choice: "Acquire the battery-pack start-up and build cell capability around it.",
            outcome:
              "You gain control quickly, but the start-up lacks the cell know-how you need. You pay a premium for assembly skills, integration absorbs management time, and the cell gap remains while rivals move ahead.",
            points: 1,
            principle: "Acquisition fits only when the target holds the needed resource.",
          },
          {
            choice:
              "Form a joint venture with Kaelis to build a local cell plant, with shared equity and a joint technical team.",
            outcome:
              "The work is sequential and the know-how is tacit, so shared ownership aligns incentives and gives your engineers access to Kaelis’s team. Commitment is meaningful but bounded, and Kaelis gains the Indian demand and distribution it lacks.",
            points: 3,
            principle: "Soft assets and uncertainty favour equity alliances over acquisition.",
          },
          {
            choice: "Sign a five-year cell supply contract with Kaelis at fixed prices.",
            outcome:
              "Prices stabilise, but you learn nothing about cell chemistry and remain dependent. Kaelis has little reason to share know-how, and when the technology shifts, you renegotiate from a weak position.",
            points: 1,
            principle: "Contracts suit modular work, not tacit knowledge transfer.",
          },
        ],
      },
      {
        situation:
          "Kaelis proposes a 50:50 joint venture. Its draft gives each side a board veto on all decisions, says nothing about how technology developed in the venture is owned, and contains no exit terms. Your legal team wants to sign quickly to beat a rival announcement.",
        options: [
          {
            choice: "Sign as drafted; trust and goodwill will settle disagreements later.",
            outcome:
              "The venture starts fast, but the first dispute over capacity expansion deadlocks the board. Ownership of improvements is contested, and with no exit route, neither side can resolve the impasse without costly litigation.",
            points: 0,
            principle: "Governance terms decide what happens when partners disagree.",
          },
          {
            choice:
              "Negotiate deadlock resolution, clear rights to jointly developed technology, staged milestones and pre-agreed buyout options before signing.",
            outcome:
              "Signing takes several weeks longer, but both sides know how disputes will be resolved and who owns what. Milestones tie further investment to results, and buyout options let either side expand or exit as uncertainty resolves.",
            points: 3,
            principle: "Design governance and exit before formation, not after conflict.",
          },
          {
            choice: "Insist on 51 per cent ownership and full operating control instead.",
            outcome:
              "Kaelis sees this as an attempt to absorb its technology and slows the talks. You may win control on paper, but a reluctant partner shares less know-how, undermining the reason for the venture.",
            points: 1,
            principle: "Control without partner commitment erodes alliance value.",
          },
        ],
      },
      {
        situation:
          "Two years in, the plant is running. Kaelis engineers have learned Indian supplier networks and regulatory routes quickly, but your engineers have absorbed little cell chemistry. Kaelis hints it may open its own plant once the venture’s initial term ends.",
        options: [
          {
            choice: "Restrict Kaelis’s access to your supplier and dealer information immediately.",
            outcome:
              "The relationship sours, Kaelis reciprocates by limiting technical access, and output suffers. You protect some information, but the venture’s joint value falls and Kaelis’s incentive to leave grows much stronger.",
            points: 1,
            principle: "Unilateral retaliation destroys relational value.",
          },
          {
            choice: "Exit the venture now and return to buying cells on the open market.",
            outcome:
              "You avoid further learning losses but walk away with little capability, a stranded investment and the same supply exposure you started with, while Kaelis keeps everything it learned about India.",
            points: 0,
            principle: "Exiting a learning race late forfeits the alliance’s purpose.",
          },
          {
            choice:
              "Appoint a dedicated alliance manager, embed more engineers in technical teams, and use the buyout option to increase your stake.",
            outcome:
              "You treat the imbalance as a learning race you can still win. Embedded engineers raise absorptive capacity, the alliance manager tracks learning goals, and a larger stake strengthens your claim on the plant if Kaelis leaves.",
            points: 3,
            principle: "Manage inter-partner learning actively after formation.",
          },
        ],
      },
    ],
    debrief:
      "Each round tested one part of the session. The first asked whether the resource you needed was tacit, uncertain and sequential, which pointed to a joint venture rather than a contract or a mismatched acquisition. The second showed that governance terms, especially deadlock rules, technology rights and exit options, decide how an alliance behaves under strain. The third framed post-formation management as a learning race: alliance value depends on what each partner absorbs, and a firm must build absorptive capacity rather than retreat or retaliate.",
  },
  quiz: [
    {
      stem: "A pharmaceutical firm wants a biotech start-up’s research platform. The value lies in a small team of scientists, and success of the platform is highly uncertain. By Dyer, Kale and Singh’s logic, what fits best?",
      options: [
        "Outright acquisition at a premium",
        "A non-equity licensing contract only",
        "An equity alliance with milestone-based options to expand",
        "Building an identical platform internally",
      ],
      answer: 2,
      explanation:
        "Soft assets and high uncertainty both argue against acquisition, which could drive away the scientists and pay for value that may not materialise. An equity alliance with milestones aligns incentives and keeps the commitment staged. Acquisition is tempting because it gives control, but control is worth little if the team leaves.",
    },
    {
      stem: "Two firms co-market products; each develops its own offering independently and they combine results only at the sales stage. Which governance form is usually enough?",
      options: [
        "A non-equity contractual alliance",
        "A 50:50 joint venture",
        "Full acquisition of one partner",
        "A cross-shareholding with board seats",
      ],
      answer: 0,
      explanation:
        "This is modular synergy: the partners work separately and pool outputs, so a contract can specify and monitor what each contributes. A joint venture may look safer, but it adds governance cost and rigidity that the low interdependence does not justify.",
    },
    {
      stem: "A firm’s alliance partner learns its distribution know-how faster than the firm learns the partner’s technology. Which concept best describes this risk?",
      options: [
        "Real options",
        "Modular synergy",
        "Economies of scope",
        "A learning race between partners",
      ],
      answer: 3,
      explanation:
        "Hamel described alliances in which partners compete to absorb each other’s skills; the faster learner gains bargaining power and may exit. Real options is tempting because alliances can be exited, but it describes the value of flexibility, not the asymmetry in learning.",
    },
    {
      stem: "Several rivals are bidding for the same scarce supplier of a critical component, and the component’s value is no longer in doubt. What does this most strongly favour?",
      options: [
        "A short-term supply contract",
        "Acquiring the supplier",
        "A minority stake to keep options open",
        "Waiting for prices to fall",
      ],
      answer: 1,
      explanation:
        "Low uncertainty and intense competition for a resource favour acquisition, because ownership pre-empts rivals and the option value of waiting has largely gone. A minority stake is tempting as a cheaper hedge, but it leaves the resource available to a competitor who buys it outright.",
    },
    {
      stem: "A joint venture is performing poorly. The partners agree on goals, resources are complementary, but every major decision stalls because each side holds a veto. Where is the problem most likely?",
      options: [
        "Partner selection",
        "Motive for the alliance",
        "Governance design",
        "Market uncertainty",
      ],
      answer: 2,
      explanation:
        "Compatible goals and complementary resources indicate sound partner selection and motive. Stalled decisions under mutual vetoes point to governance: the structure lacks deadlock resolution. Partner selection is tempting because conflict feels personal, but the facts show the partners fit; the rules for deciding do not.",
    },
  ],
  badge: {
    name: "Alliance Architect",
    description:
      "Can choose between building, borrowing and buying, and design alliance governance that holds under strain.",
  },
} satisfies InteractivePack;
