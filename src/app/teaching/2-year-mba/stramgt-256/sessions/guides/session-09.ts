import type { SessionGuide } from "../sessionGuideTypes";

export const session09Guide = {
  number: "09",
  question:
    "When technology shifts, how should a firm formulate strategy so its innovation creates an advantage rivals cannot quickly close?",
  summary:
    "Technology creates advantage only when strategy decides where to apply it, which customers to win first and which competitive factors to rewrite. This session links creative destruction, adoption, innovation types and blue ocean logic to ask whether Nvidia’s lead in AI computing can be defended.",
  hook: "Technology is raw material; strategy decides what it becomes.",
  provocations: [
    "If Blockbuster could see streaming coming, why was protecting the stores its rational response rather than cannibalising them?",
    "If AMD can design competitive chips and TSMC will manufacture for anyone, what exactly is Nvidia selling that rivals cannot copy?",
  ],
  whyItMatters: [
    "Sessions 05–08 asked what makes a firm distinctive and how it positions against rivals, assuming a fairly stable game. Technology breaks that assumption. It can turn a valued asset into a liability, as streaming did to Blockbuster’s stores, and hand a small entrant the chance to redraw an industry.",
    "For a general manager, the hard choices concern application, not invention: which market to enter first, whether to cannibalise a profitable product, when to build an ecosystem. Get these right and a technical lead compounds; get them wrong and rivals or customers capture the innovation. Nvidia is the sharpest current test of whether a technology-led position can outlast the race to imitate it.",
  ],
  objectives: [
    "Explain how the path from idea to imitation defines the window in which an innovator earns returns.",
    "Distinguish incremental, radical, architectural and disruptive innovation, and predict each one’s threat to incumbents.",
    "Apply crossing-the-chasm logic to choose a beachhead segment for a new technology.",
    "Design a value curve with Kim and Mauborgne’s four actions to escape head-to-head competition.",
    "Evaluate whether Nvidia’s position rests on hardware, software, ecosystem or timing, and how long each can last.",
  ],
  coreIdeas: [
    {
      title: "Creative destruction and the innovation window",
      paragraphs: [
        "Joseph Schumpeter described capitalism as creative destruction: new combinations of technology and business model displace old ones and release capital and labour for more productive uses. For a firm, the implication is uncomfortable. Every advantage built on a technology is temporary. The question is how long the firm earns returns before imitation arrives.",
        "Rothaermel traces the path from idea to invention, to innovation (the first commercialisation), to imitation. Returns accrue in the window between innovation and imitation. Strategy works on both ends: commercialise faster, and slow imitation through patents, secrecy, complementary assets or switching costs. The right lever depends on whether rivals can observe what you did.",
      ],
      inPractice:
        "Coca-Cola keeps its formula a trade secret, since a patent would disclose it and expire. Netflix kept moving from DVD-by-mail to streaming to original programming, so imitators chased a moving target.",
    },
    {
      title: "Applying technology: adoption is a social process",
      paragraphs: [
        "A better technology does not win on merit alone. Industries move through introduction, growth, shakeout, maturity and decline, and the basis of competition shifts with them: product innovation and standards matter early, process efficiency and cost later. Adoption spreads from innovators and early adopters to the early and late majority.",
        "Geoffrey Moore identified a chasm between early adopters, who buy a vision and tolerate rough edges, and the early majority, who buy proven, complete solutions and consult other pragmatists. Crossing it means narrowing focus: pick one segment, deliver the whole product, including software, service and partners, and win it decisively before expanding.",
      ],
      inPractice:
        "Researchers adopted Nvidia GPUs for deep learning while writing much of their own code. The growing stack of CUDA libraries, tools and systems made the same hardware usable by enterprise teams that would never program a chip directly.",
    },
    {
      title: "Innovation type predicts the incumbent’s exposure",
      paragraphs: [
        "Rothaermel’s markets-and-technology framework classifies innovations by whether they use new or existing technology and serve new or existing markets. Incremental innovation strengthens incumbents. Radical innovation builds new markets on new science. Architectural innovation reconfigures existing components for new markets. Disruptive innovation uses new technology to enter existing markets from below.",
        "The type matters because each attacks different assets. Henderson and Clark showed that architectural change defeats incumbents whose knowledge is embedded in how components connect. Clayton Christensen showed that disruptors begin with products the best customers reject, so listening closely to those customers is what blinds the incumbent.",
      ],
      inPractice:
        "Steel mini-mills began with low-grade reinforcing bar that integrated producers gladly abandoned. Each retreat upmarket looked rational for margins, until mini-mills reached the products that sustained the incumbents.",
    },
    {
      title: "Value innovation: rewriting the factors of competition",
      paragraphs: [
        "Kim and Mauborgne distinguish red oceans, where firms fight for existing demand on agreed factors, from blue oceans, where a firm creates uncontested demand. Their central move is value innovation: pursuing differentiation and low cost together by changing what the industry competes on, rather than accepting the trade-off examined in Session 08.",
        "The four actions make this concrete. Which factors the industry takes for granted can be eliminated? Which can be reduced well below the standard, raised well above it, or created? Plot the answer on a strategy canvas. A distinct, focused curve signals a new position; a curve that tracks rivals signals a red ocean.",
      ],
      inPractice:
        "Cirque du Soleil, Kim and Mauborgne’s signature example, dropped star performers and animal acts and added theatrical themes and artistic music. It drew adults who had stopped going to circuses, at a cost structure traditional circuses did not share.",
    },
    {
      title: "Ecosystems turn a lead into a position",
      paragraphs: [
        "A pipeline firm creates value by making and selling a product. A platform creates value by connecting groups whose participation makes it more valuable to each other. When developers build for a platform because users are there, and users choose it because software is there, network effects and switching costs can outlast any single product generation.",
        "The boundary condition matters. Such defences hold only while complementary assets stay specific to the platform. If customers are large enough to fund alternatives, or a portable software layer emerges, the ecosystem weakens. Ask who controls the layer that is hardest to replace, and whether customers have reason to replace it.",
      ],
      inPractice:
        "Nvidia competes with AMD and with custom chips from cloud providers such as Google. Its defence is less any single chip than CUDA, its libraries and the developers trained on them; efforts to make AI software hardware-agnostic target exactly that layer.",
    },
  ],
  framework: {
    title: "Innovation types and the incumbent’s exposure",
    intro:
      "Classify an innovation by its technology and market before deciding how to attack or defend.",
    columns: ["Type", "Technology and market", "Example", "Strategic implication"],
    rows: [
      [
        "Incremental",
        "Existing technology, existing market",
        "Successive razor generations adding blades",
        "Favours incumbents; compete on execution, cost and steady improvement.",
      ],
      [
        "Radical",
        "New technology, new market",
        "Biotechnology firms such as Genentech built on recombinant DNA",
        "Complementary assets and alliances decide who captures value.",
      ],
      [
        "Architectural",
        "Existing components reconfigured for a new market",
        "Sony Walkman; GPUs repurposed for general computing through CUDA",
        "Incumbents miss it because their knowledge is organised around the old architecture.",
      ],
      [
        "Disruptive",
        "New technology entering an existing market from below",
        "Steel mini-mills; digital photography against film",
        "Best customers reject it at first; a separate unit and willingness to cannibalise help.",
      ],
    ],
  },
  caseLens: {
    title: "Nvidia, Inc. in 2024 and the Future of AI",
    context: [
      "Nvidia began designing graphics processors for PC gaming. Graphics need many parallel calculations, so its chips suited other parallel workloads, and it built CUDA, a programming platform that let developers use GPUs for general computation. When deep learning took off, researchers trained neural networks on Nvidia hardware, and generative AI turned the data-centre business into the centre of the firm.",
      "Nvidia designs chips but relies on foundries such as TSMC to make them, and has added networking and full systems. Cloud customers are developing their own AI chips, AMD competes directly, and export controls constrain sales to China.",
    ],
    prepare: [
      "Classify Nvidia’s move from gaming graphics to AI computing with the markets-and-technology framework. Which capabilities carried over and which had to be built?",
      "Draw the strategy canvas for AI accelerators. Where does Nvidia’s curve depart from AMD’s and from in-house cloud chips, and which departures could a rival copy fastest?",
      "Its largest customers are building substitutes. Should Nvidia treat them as partners, rivals or both, and what does each stance cost?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Firms escape bloody competition for existing demand by creating uncontested market space. Value innovation, pursuing differentiation and low cost together, matters more than technology for its own sake.",
      readFor:
        "Extract the red–blue distinction and the logic of value innovation. Then test it: draw Nvidia’s value curve against rivals and ask whether a blue ocean created by technology stays blue once imitation begins.",
    },
  ],
  discussion: [
    "Was Nvidia’s AI position deliberate strategy or a long bet that paid off, and does the answer change how you would defend it?",
    "Blockbuster’s managers were not fools. What would they have had to give up to answer Netflix in time, and who inside the firm would have resisted?",
    "Should Nvidia open its software to rival hardware to widen AI adoption, or keep CUDA tied to its chips and accept the incentive that gives customers to build alternatives?",
    "If value innovation breaks the differentiation–low-cost trade-off, is Porter wrong, or is the claim really about timing?",
  ],
  pitfalls: [
    {
      trap: "Treating the best technology as the winning strategy.",
      better:
        "Ask who controls complementary assets and standards; superior technology often loses to the more complete offer.",
    },
    {
      trap: "Launching a new technology to every segment at once to maximise reach.",
      better:
        "Win one beachhead with a whole product, then use its references to enter adjacent segments.",
    },
    {
      trap: "Calling any new product a blue ocean.",
      better:
        "Check the strategy canvas: a blue ocean needs a distinct value curve and new demand, not a better score on rivals’ factors.",
    },
  ],
  takeaways: [
    "A technological advantage is a window between innovation and imitation; strategy lengthens it or exploits it quickly.",
    "New technologies reach the mainstream through focused segments and whole products, not raw performance.",
    "Value innovation changes the factors of competition, easing the cost–differentiation trade-off until rivals redraw their curves.",
    "Ecosystems and switching costs defend a lead only while the hardest-to-replace layer remains yours.",
  ],
  bridge: {
    from: "Session 08 showed how firms choose between low cost and differentiation within an industry’s existing factors of competition. Session 09 asks how technology and value innovation rewrite those factors.",
    to: "Session 10 moves from business to corporate strategy: which businesses a firm should own, how synergy and core competencies justify scope, and how transaction costs set the firm’s boundaries.",
  },
} satisfies SessionGuide;
