import type { InteractivePack } from "./interactiveTypes";

export const session09Pack = {
  number: "09",
  firstPrinciples: [
    {
      premise:
        "Profits attract imitation: any rent a firm earns signals to rivals and entrants that the activity is worth copying.",
      implication:
        "A technology lead is a window, so strategy must plan both how to exploit it quickly and how to slow imitation.",
    },
    {
      premise:
        "Organisations are built around their current business; routines, incentives and customers reward doing more of what already works.",
      implication:
        "Incumbents underinvest in innovations that threaten existing revenue, giving entrants room to start where incumbents will not follow.",
    },
    {
      premise:
        "Buyers adopt by comparing a new offer with existing alternatives and the risk of switching, not by judging technical merit in isolation.",
      implication:
        "Diffusion depends on whole products, references and switching costs, so commercialisation choices matter as much as invention.",
    },
    {
      premise:
        "Buyers judge value across many factors, and rivals usually copy one another’s choice of which factors to compete on.",
      implication:
        "Changing which factors matter can create demand without head-to-head competition, until rivals redraw their own curves.",
    },
  ],
  socratic: [
    {
      question:
        "Blockbuster had stores, a brand and cash; Netflix had a mail-order service. Why did the stronger firm lose?",
      hint: "Ask what happened to the value of the stores once demand moved online.",
      reasoning:
        "Blockbuster’s assets were specific to physical rental, and its revenue model depended on them. Once broadband made on-demand access practical, those assets became costs, and responding meant cannibalising its own profit. Netflix had no stores to protect. Strength measured in the old game became weakness in the new one: advantage is always relative to a technology.",
    },
    {
      question:
        "If every technological advantage is eventually imitated, what can a firm actually control about its returns?",
      hint: "Think about the time between first commercialisation and effective imitation.",
      reasoning:
        "It controls the length and use of the window between innovation and imitation. It can commercialise faster, protect through patents or secrecy, build complementary assets and raise switching costs. It can also keep innovating so imitators chase a moving target. Sustained advantage under technological change is a sequence of temporary advantages, deliberately renewed.",
    },
    {
      question:
        "Nvidia’s gaming chips became AI chips. Was that a new technology, a new market, or both, and why does the classification matter?",
      hint: "Separate the hardware principle from the customers and uses it came to serve.",
      reasoning:
        "Parallel processing already existed; the new element was the market for general computation and then AI, opened by CUDA. That looks architectural: existing components reconfigured for new uses. It matters because firms whose knowledge was organised around a different architecture, such as CPU makers, found their strengths did not transfer, so their response was slower.",
    },
    {
      question:
        "Researchers embraced GPUs early. Why would a mainstream enterprise still hesitate, and what had to be built before it would buy?",
      hint: "Pragmatists buy solutions and references, not potential.",
      reasoning:
        "Early adopters tolerate complexity because they want the capability; the early majority wants proven, complete solutions and peers who have succeeded. Libraries, tools, systems and partners turned raw chips into a whole product. Crossing the chasm this way also built switching costs, because code and skills accumulated on Nvidia’s platform.",
    },
    {
      question:
        "Can a blue ocean stay blue once rivals see the new value curve and the profits it earns?",
      hint: "Which parts of the curve are visible, and which rest on hard-to-copy assets?",
      reasoning:
        "Not indefinitely. A visible value curve invites imitation, so blue oceans turn red unless the curve rests on assets rivals cannot quickly assemble, such as ecosystems, data or accumulated learning. Nvidia tests this boundary: customers and rivals are building chips and portable software precisely to redraw the curve. The defence is renewing the curve, not freezing it.",
    },
  ],
  simulation: {
    title: "From Lab Darling to Factory Standard",
    role: "You lead Drishti Edge Systems, a fictional Pune start-up making AI vision modules for factories.",
    brief:
      "Drishti Edge Systems designs compact AI vision modules that run defect-detection models on the factory floor without sending images to the cloud. University labs and a few automation enthusiasts love the hardware and write their own models. Revenue is small, cash covers about eighteen months, and larger chip and camera suppliers are watching. Indian manufacturing offers a large prize: many mid-sized auto-component, pharmaceutical-packaging and textile plants still inspect parts by eye. Your board wants a strategy that turns a clever device into a durable business rather than a feature someone else absorbs.",
    rounds: [
      {
        situation:
          "Sales stall once the enthusiasts have bought. A large auto-component maker likes your demo, but its plant head says the firm has no data scientists and asks who will train models, mount cameras and fix faults on the night shift. Engineering wants to release a faster chip; sales wants a nationwide price cut.",
        options: [
          {
            choice:
              "Ship the faster chip; superior performance will eventually convince mainstream buyers.",
            outcome:
              "Enthusiasts upgrade, but the plant head’s problem is untouched. Mainstream buyers still face installation, training and support risk, so sales stay flat while engineering spend rises. You have deepened your appeal to the segment you already own.",
            points: 1,
            principle: "Performance alone does not cross the chasm.",
          },
          {
            choice:
              "Focus on auto-component inspection with pre-trained models, an integrator partner for installation and a service contract.",
            outcome:
              "Narrow focus lets you build a whole product for one pragmatist segment. Reference plants talk to peers in the same supplier networks, shortening sales cycles. Each installation adds labelled defect data that improves models for the next customer.",
            points: 3,
            principle: "Cross the chasm with a beachhead and whole product.",
          },
          {
            choice:
              "Cut prices nationwide across every industry to grab share before larger rivals move.",
            outcome:
              "Lower prices do not remove the real barrier, implementation risk. Scattered customers need different models, so support costs climb and cash burns faster. Larger rivals can outlast a price war you cannot afford.",
            points: 0,
            principle: "Price cuts cannot substitute for a complete offering.",
          },
        ],
      },
      {
        situation:
          "Two years on, you lead in auto-component inspection. A global camera supplier launches a cheaper module with comparable raw accuracy and courts your integrator partners. Customers like your service, but procurement teams now ask why they should keep paying more for what looks like the same hardware.",
        options: [
          {
            choice:
              "Open a model library and tools so integrators and plant engineers build and share inspection models on your platform.",
            outcome:
              "Integrators invest in skills specific to your platform, and plants accumulate trained models they would lose by switching. Each new model makes the platform more valuable to the next plant. The rival can copy the module but not the installed base of models and partners.",
            points: 3,
            principle: "Ecosystems and switching costs slow imitation.",
          },
          {
            choice:
              "Match the rival’s price and specifications and defend share in a straight hardware fight.",
            outcome:
              "You keep some accounts but margins collapse, and the comparison stays on the rival’s terms of price and accuracy. A better-funded competitor wins that contest over time. Nothing you own is harder to copy after the fight than before it.",
            points: 1,
            principle: "Hardware-only advantage erodes under imitation.",
          },
          {
            choice:
              "Sell the hardware business to the camera supplier and become an inspection consultancy.",
            outcome:
              "You realise cash but hand the rival your customers and the learning that comes with them. Without a product, you lose the data feedback loop that improved your models. The exit locks in the rival’s advantage rather than escaping it.",
            points: 0,
            principle: "Ceding complementary assets surrenders an innovation’s value.",
          },
        ],
      },
      {
        situation:
          "Expanding beyond auto, you find pharmaceutical-packaging plants comparing vendors on resolution, frame rate and hardware price, where large suppliers dominate. Many smaller plants buy no machine vision at all, because capital budgets are tight and validation paperwork for regulators feels daunting.",
        options: [
          {
            choice: "Build a premium module that beats incumbents on resolution and frame rate.",
            outcome:
              "You enter on factors the incumbents defined and fund an expensive arms race. A few large plants buy, but the many smaller non-customers stay out. Your value curve looks like theirs, only higher and costlier.",
            points: 1,
            principle: "Competing on rivals’ factors keeps you in a red ocean.",
          },
          {
            choice: "Offer deep discounts on the existing module to pharmaceutical plants.",
            outcome:
              "Discounts change price but not the reasons small plants stay out: capital approval and validation burden. Incumbents answer with their own discounts, so margins shrink while the market stays the same size.",
            points: 0,
            principle: "Discounting is not value innovation.",
          },
          {
            choice:
              "Eliminate upfront hardware purchase, reduce resolution to what defects require, raise compliance support and create pay-per-batch pricing.",
            outcome:
              "The four actions redraw the value curve for non-customers. Small plants avoid capital spending, validation risk falls, and costs stay low because you skip the specification race. Demand appears where none existed, and equipment-selling incumbents find the model awkward to copy.",
            points: 3,
            principle: "Value innovation creates new demand through the four actions.",
          },
        ],
      },
    ],
    debrief:
      "Each round tested a different route from technology to advantage. In round one the barrier was risk, not performance, so a focused beachhead and whole product crossed the chasm. In round two a rival imitated the hardware, so durable advantage had to come from an ecosystem of models, partners and switching costs. In round three, competing on incumbents’ factors meant a red ocean; the four actions redrew the value curve and reached non-customers. Nvidia’s trajectory follows the same arc at far larger scale.",
  },
  quiz: [
    {
      stem: "A firm’s new product is easy to reverse-engineer once on sale, and patents would be weak. Which approach best extends its returns?",
      options: [
        "File broad patents anyway and rely on litigation to deter copiers",
        "Commercialise fast and build complementary assets and switching costs imitators lack",
        "Delay launch until the technology is fully perfected",
        "Keep prices high to recover R&D costs before imitation",
      ],
      answer: 1,
      explanation:
        "Returns accrue between innovation and imitation. When secrecy and patents are weak, speed plus assets rivals cannot copy alongside the product, such as distribution, service and an installed base, extend the window. Weak patents are tempting, but they invite costly litigation without actually blocking imitators.",
    },
    {
      stem: "Integrated steel makers ceded low-margin reinforcing bar to mini-mills, then gradually lost higher grades too. Which explanation best fits?",
      options: [
        "Mini-mills held superior patents on steelmaking",
        "Integrated mills ignored what their customers wanted",
        "Reinforcing bar was an architectural innovation",
        "Each retreat upmarket was rational for margins, so incumbents ceded ground until disruption reached their core",
      ],
      answer: 3,
      explanation:
        "This is Christensen’s disruption logic: incumbents follow their best customers and higher margins, so leaving the low end looks sensible each time. The tempting answer, ignoring customers, gets it backwards; the incumbents listened to their most profitable customers too closely.",
    },
    {
      stem: "A start-up’s device thrills early adopters, but mid-sized firms refuse to buy. What should it do first?",
      options: [
        "Pick one segment and deliver a complete solution that creates references",
        "Add the features early adopters keep requesting",
        "Launch in every industry vertical to maximise reach",
        "Cut price below cost to buy market share",
      ],
      answer: 0,
      explanation:
        "Pragmatists buy proven, complete solutions endorsed by peers, so a single beachhead builds references and the whole product. Adding enthusiast features is tempting because those customers are vocal, but it deepens appeal to a segment already won and leaves the chasm unbridged.",
    },
    {
      stem: "A budget hotel chain plots its strategy canvas and finds its value curve tracks rivals on every factor, just slightly lower. What does this most likely indicate?",
      options: [
        "A blue ocean built on low cost",
        "Successful value innovation",
        "A red ocean position competing on rivals’ factors",
        "A disruptive innovation",
      ],
      answer: 2,
      explanation:
        "A curve that mirrors rivals at a lower level means competing on agreed factors, the mark of a red ocean. Calling low cost a blue ocean is tempting, but value innovation requires changing the factors by eliminating, reducing, raising and creating, which opens new demand.",
    },
    {
      stem: "A dominant platform’s advantage rests on developers’ code and skills tied to its proprietary software. Which rival move most directly threatens that advantage?",
      options: [
        "A competitor launching a somewhat faster chip",
        "A widely adopted software layer that runs the same code on any vendor’s hardware",
        "A rival cutting its prices",
        "A new entrant raising venture capital",
      ],
      answer: 1,
      explanation:
        "Switching costs come from code and skills specific to the platform; a portable software layer removes them, letting customers choose hardware on price and performance. A faster chip is tempting, but without portability customers face rewriting costs that blunt a modest performance edge.",
    },
  ],
  badge: {
    name: "Value Curve Architect",
    description:
      "Shows you can turn a technology into a defensible position by choosing segments, ecosystems and value curves deliberately.",
  },
} satisfies InteractivePack;
