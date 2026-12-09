import type { SessionGuide } from "../sessionGuideTypes";

export const session16Guide = {
  number: "16",
  question:
    "When does buying another firm create more value for your shareholders than building, allying or walking away?",
  summary:
    "Mergers and acquisitions arrive in waves, reliably reward target shareholders and often disappoint acquirers. This session separates motives that create value from those that merely transfer it or serve managers, using Amazon’s acquisitions as the test bed.",
  hook: "Buying a firm is easy; buying value is not.",
  provocations: [
    "If target shareholders usually win when a deal is announced, who is paying them, and why do acquirers keep volunteering?",
    "Amazon could build almost anything; why did it buy Kiva, Whole Foods and One Medical instead?",
  ],
  whyItMatters: [
    "Acquisitions are the fastest and most expensive way to change what a firm is. One deal can add a capability, a customer base or a market position that would take a decade to build, and it can tie up capital, management attention and reputation for years. Boards often decide under time pressure, with advisers paid on completion and rivals circling.",
    "The evidence is uncomfortable. Sellers reliably gain; buyers on average gain little, and many famous deals were later written down or unwound. Whether you become an executive, adviser or investor, you need a disciplined way to ask whether a deal creates value, who will capture it and whose interests are really driving it.",
  ],
  objectives: [
    "Explain why M&A activity arrives in waves and link each wave to economic, technological or regulatory shocks.",
    "Distinguish value created by a combination from value transferred to target shareholders through the acquisition premium.",
    "Evaluate acquisition motives against building and allying, separating economic logic from managerial self-interest and hubris.",
    "Apply a motive test to Amazon’s acquisitions to judge which deals strengthened its advantage and why.",
  ],
  coreIdeas: [
    {
      title: "Why deals arrive in waves",
      paragraphs: [
        "M&A activity is not spread evenly over time. It comes in waves: horizontal consolidation in the United States around the turn of the twentieth century, conglomerates in the 1960s, hostile takeovers and leveraged buyouts in the 1980s, and large technology and telecom deals at the end of the 1990s. Each wave had a different dominant logic, a first clue that deals respond to conditions rather than to timeless managerial wisdom.",
        "The leading explanation, which Kaplan’s review supports, is shocks. Deregulation, new technology and changes in financing alter the best structure for an industry, and firms redraw their boundaries through mergers. High share prices and cheap credit add fuel. When everyone is buying, ask whether the shock justifies the deal or whether the wave is simply lowering standards.",
      ],
      inPractice:
        "Indian telecoms consolidated sharply after a new entrant’s low-price strategy collapsed margins. Vodafone India and Idea Cellular merged, and several smaller operators exited or sold spectrum: a shock reshaped the efficient industry structure, and deals followed.",
    },
    {
      title: "Successful for whom?",
      paragraphs: [
        "Ask whether mergers succeed and you must first ask: for whom? Announcement studies show a consistent pattern. Target shareholders receive a premium and gain substantially. Acquirer shareholders, on average, gain little or nothing, and many lose. Combined value tends to rise modestly, so deals on average create some value but hand most of it to sellers.",
        "The mechanism is competition for targets. If several bidders can realise similar synergies, bidding pushes the price up until the buyer’s gain disappears, and the winner is often the bidder who overestimated most: the winner’s curse. An acquirer captures value only when it holds something rivals lack, such as a unique complementary asset or private insight. That is VRIO logic applied to the deal itself.",
      ],
      inPractice:
        "AOL and Time Warner combined at the peak of the dot-com boom, took one of the largest write-downs in corporate history and later separated. Disney’s purchase of Pixar paired a scarce creative capability with Disney’s characters and distribution, a fit few bidders could match.",
    },
    {
      title: "Motives that create economic value",
      paragraphs: [
        "The textbook motives reduce to one test: does the combination raise customers’ willingness to pay or lower costs beyond what the two firms could achieve separately or by contract? Legitimate motives include access to new markets and distribution, access to capabilities that are slow to build, economies of scale and scope, and pre-empting a rival.",
        "Each motive has a cheaper alternative. Market access can often be rented through an alliance; a capability can sometimes be licensed or built. Buying is justified when the resource is tacit and embedded in people and routines, when contracts cannot protect your investment, or when ownership denies the resource to competitors.",
      ],
      inPractice:
        "Amazon bought Kiva Systems, a warehouse robotics maker, and stopped selling its robots to outside retailers. The deal combined capability access with pre-emption: Amazon gained a fulfilment advantage and rivals lost a ready supplier.",
    },
    {
      title: "Motives that serve managers, not owners",
      paragraphs: [
        "Some deals serve the people who approve them. Pay, prestige and job security rise with firm size, so managers may build empires: an agency problem. Diversifying to reduce risk is another weak motive, because shareholders can diversify their own portfolios more cheaply. Roll’s hubris hypothesis adds that overconfident executives believe they can run targets better and overpay as a result.",
        "These motives arrive dressed as strategy. Synergy estimates are built to justify a price already agreed in spirit, and walking away feels like losing. Governance, from Session 15, is the defence: independent boards, walk-away prices set in advance, post-deal audits and pay tied to returns on capital rather than size.",
      ],
      inPractice:
        "Daimler-Benz and Chrysler was presented as a merger of equals with large synergies. Cultural clashes and weak integration followed, and Daimler later sold Chrysler. The deal remains a standard warning about premiums justified by synergy optimism.",
    },
  ],
  framework: {
    title: "The acquisition motive test",
    intro:
      "Run every proposed deal through its motive, the condition under which it creates value, its cheaper alternative and its warning sign.",
    columns: ["Motive", "Creates value when", "Cheaper alternative", "Warning sign"],
    rows: [
      [
        "Market access",
        "Distribution, licences or customer trust cannot be rented on acceptable terms",
        "Alliance, joint venture or distribution contract",
        "Premium exceeds the cost of building presence over time",
      ],
      [
        "Capability access",
        "The capability is tacit, embedded in people and slow to build",
        "Licensing, hiring or internal development",
        "Key people leave soon after closing",
      ],
      [
        "Scale and scope economies",
        "Combined costs fall or shared assets serve both businesses",
        "Outsourcing or shared-service contracts",
        "Synergies are counted but no one owns their delivery",
      ],
      [
        "Pre-empting rivals",
        "Ownership denies a competitor a critical resource",
        "Exclusive contract or minority stake",
        "Price set by fear of losing, not by value",
      ],
      [
        "Risk diversification or size",
        "Rarely, if ever, for shareholders",
        "Shareholders’ own portfolios; returning cash",
        "Pay tied to size; no walk-away price; no post-deal audits",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon has grown through a long sequence of acquisitions rather than one defining deal. Its purchases span retail (Zappos, Whole Foods), fulfilment technology (Kiva Systems), entertainment (Twitch, MGM), smart-home devices (Ring) and healthcare (PillPack, One Medical). Some became core infrastructure; others remain open questions. Its attempt to buy iRobot was abandoned amid European regulatory opposition, a reminder that dominant platforms now face antitrust scrutiny of even modest deals.",
    ],
    prepare: [
      "Sort Amazon’s major acquisitions by motive: market access, capability, scale, pre-emption or option on a future business. Which dominates, and what does that reveal?",
      "For Kiva and Whole Foods, identify what Amazon held that rival bidders lacked. Could Amazon have captured value without it?",
      "Which deal could Amazon have replicated by building or allying? What did buying add: time, exclusivity or tacit know-how?",
      "Pick one acquisition you consider unproven. Is the weakness in motive, price or integration?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Kaplan reviews the financial economics evidence on M&A: activity comes in waves linked to economic, technological and regulatory shocks, and deals on average create value for combined shareholders, with target shareholders capturing most of the gains.",
      readFor:
        "Extract who gains from deals and how each study measures it. Use this to judge whether Amazon’s acquisitions fit the average pattern or needed unique advantages to reward Amazon’s own shareholders.",
    },
  ],
  discussion: [
    "If acquirers on average gain little, why do serial acquirers such as Amazon keep buying, and what separates a disciplined serial acquirer from a reckless one?",
    "Kiva could have sold robots to every retailer; Amazon chose exclusivity. Was denying rivals worth more than the outside revenue and innovation Amazon gave up?",
    "Should a board pay a price that leaves its shareholders no expected gain simply to stop a rival owning the target?",
    "Which Amazon acquisition could have been an alliance instead, and what would Amazon have lost by partnering?",
    "When regulators block deals by dominant platforms, does buying capabilities still make sense, or must such firms build?",
  ],
  pitfalls: [
    {
      trap: "Citing “synergy” without saying which costs fall or which customers pay more.",
      better:
        "Name the specific value driver, who owns it after closing and when it should appear in cash flows.",
    },
    {
      trap: "Judging a deal by whether it closed or by its first-day share price reaction.",
      better:
        "Ask whether acquirer shareholders gained net of the premium, over a horizon long enough to see integration.",
    },
    {
      trap: "Assuming strategic fit justifies any price.",
      better:
        "Set a walk-away price from standalone value plus synergies only you can realise, and let rivals win above it.",
    },
  ],
  takeaways: [
    "M&A arrives in waves triggered by shocks, so ask whether the shock or the herd is driving each deal.",
    "Deals on average create modest combined value, but competition for targets hands most of it to sellers.",
    "An acquirer captures value only through a complementarity or insight that rival bidders lack.",
    "Market access, capability access, scale and pre-emption are legitimate motives only when buying beats building or allying.",
    "Empire building, diversification for its own sake and hubris destroy value; governance and walk-away prices are the defence.",
  ],
  bridge: {
    from: "Session 15 asked how a multi-business corporation governs and manages its portfolio. Acquisitions are the most consequential way a portfolio changes, and governance decides whether they serve owners or managers.",
    to: "Session 17 turns to the alternative to buying: joint ventures and strategic alliances, which borrow resources without the premium, integration cost or irreversibility of an acquisition.",
  },
} satisfies SessionGuide;
