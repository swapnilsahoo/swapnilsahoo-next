import type { InteractivePack } from "./interactiveTypes";

export const session16Pack = {
  number: "16",
  firstPrinciples: [
    {
      premise:
        "A buyer pays for a firm’s expected cash flows in advance, and competing bidders push the price towards their own estimates of its value.",
      implication:
        "Value goes to whoever holds the scarce asset; an acquirer profits only by realising value that other bidders cannot.",
    },
    {
      premise:
        "Combining two firms changes nothing unless it changes costs, customers’ willingness to pay or competitive behaviour.",
      implication:
        "Every deal needs a named mechanism; “synergy” without one is a justification for a price, not a strategy.",
    },
    {
      premise:
        "Managers decide on deals but bear only part of their cost, while their pay and status tend to grow with firm size.",
      implication:
        "Some acquisitions serve managers rather than owners, so governance must tie deal decisions to shareholder returns.",
    },
    {
      premise:
        "Investors can diversify their own portfolios cheaply, and markets can supply most resources through contracts.",
      implication:
        "Buy only when ownership achieves what contracts and portfolios cannot, such as protecting tacit knowledge or denying rivals a resource.",
    },
  ],
  socratic: [
    {
      question:
        "A target is worth the same to every possible buyer, and several firms bid for it. What price does it sell for, and who keeps the value?",
      hint: "Think about what happens to the price when bidders share the same information and the same synergies.",
      reasoning:
        "Bidding drives the price close to the target’s value to the bidders, so the seller keeps the gain and the winner earns roughly nothing. If the winner pays more, it loses. This is the mechanism behind the evidence that target shareholders gain and acquirers on average do not: in a competitive market for corporate control, sellers capture the expected gains.",
    },
    {
      question:
        "Now suppose one bidder can make the target worth far more because of an asset only it owns. What changes?",
      hint: "What is the most any rival bidder will be willing to pay?",
      reasoning:
        "Rivals still value the target at its common value, so the unique bidder can win at slightly above that price and keep the difference. Value capture comes from a complementarity rivals lack, which is VRIO logic applied to a deal. Without such an asset, the acquirer is just another bidder in an auction it can win only by overpaying.",
    },
    {
      question: "Why, then, do acquirers so often pay more than their own synergies justify?",
      hint: "Consider who estimates the synergies, who is paid on completion and how auction winners are selected.",
      reasoning:
        "Three forces push prices up. Managers may gain pay and prestige from size, an agency problem. Overconfident executives overestimate their ability to improve the target, Roll’s hubris hypothesis. And in an auction the winner is the bidder with the most optimistic estimate, so even honest errors produce overpayment: the winner’s curse. Advisers paid on completion add pressure to close.",
    },
    {
      question:
        "Amazon wanted warehouse robotics. It could license, build or buy Kiva. What made buying better than the other two routes?",
      hint: "Ask what Amazon could do as an owner that it could not do as a customer.",
      reasoning:
        "As a customer, Amazon would have shared Kiva’s robots with rival retailers, so any cost advantage would not be unique. Building would have taken years. Owning Kiva secured the capability and allowed Amazon to stop outside sales, turning a purchasable input into a proprietary advantage. Buying is justified when ownership changes who else gets the resource, not merely who supplies it.",
    },
    {
      question:
        "When might a dominant firm’s capability-driven acquisition be the wrong move even if its motive is sound?",
      hint: "Look beyond the two firms: regulators, the target’s people and the option to ally.",
      reasoning:
        "When regulators may block or condition the deal, when the value lies in people likely to leave after integration, or when an alliance captures most of the benefit without the premium. Amazon’s abandoned iRobot deal shows that antitrust risk now belongs in the valuation. A sound motive does not make a sound deal; price, retention and feasibility must also hold.",
    },
  ],
  simulation: {
    title: "The Quick-Commerce Bid",
    role: "You lead corporate development at Sampada Retail, an Indian grocery and household goods chain.",
    brief:
      "Sampada Retail runs several hundred supermarkets across western and southern India, with strong supplier terms and popular private-label brands. Quick commerce, delivery within minutes from dark stores, is drawing urban customers away, and Sampada has no serious app capability. ZipBasket, a venture-backed startup, has a well-regarded app, a dark-store network in four cities and a strong engineering team. It is burning cash and exploring a sale. Two global platforms are also circling. Your board expects a recommendation on whether, how and at what price to act.",
    rounds: [
      {
        situation:
          "Before any price discussion, your chief executive asks for the deal logic. The board wants one motive stated clearly. Bankers have produced a synergy slide listing procurement savings, cross-selling and “digital transformation”. You must decide which case to put forward and how it can be tested after closing.",
        options: [
          {
            choice:
              "Lead with procurement savings: Sampada’s supplier terms applied to ZipBasket’s growing volumes.",
            outcome:
              "The savings are real but modest, and any large grocer could offer similar terms, so rival bidders can price them in too. You will hand this synergy to the seller through the premium. The board gets a defensible number but no reason why Sampada should win.",
            points: 1,
            principle: "Synergies every bidder can realise go to the seller",
          },
          {
            choice:
              "Frame it as capability access: app and dark-store know-how Sampada cannot build quickly, combined with private labels rivals lack.",
            outcome:
              "This names what Sampada uniquely brings and what it cannot build in time. It tells you how much more Sampada can pay than rivals, and which assets, especially the engineers, must be retained for the motive to hold after closing.",
            points: 3,
            principle: "Value capture requires a complementarity rival bidders lack",
          },
          {
            choice:
              "Present every synergy on the slide together to maximise the headline value and keep the board enthusiastic.",
            outcome:
              "The headline rises and with it the price you feel able to pay. Vague items such as “digital transformation” cannot be audited later, and the deal becomes a growth story rather than a mechanism. You have prepared the board for hubris.",
            points: 0,
            principle: "Unnamed synergies justify prices, not strategy",
          },
        ],
      },
      {
        situation:
          "Bidding opens. One global platform offers well above your estimate of ZipBasket’s standalone value plus the synergies only Sampada can realise. ZipBasket’s founders say they prefer Sampada but need a matching offer within a week. Your chief executive fears losing quick commerce to the platform for good.",
        options: [
          {
            choice:
              "Match the platform’s offer, because losing ZipBasket to a rival is too dangerous.",
            outcome:
              "You win the auction and transfer more than the expected synergies to ZipBasket’s investors. The winner’s curse applies: you won because you were willing to pay the most. Pre-emption has value only if the price leaves Sampada better off than losing.",
            points: 0,
            principle: "Pre-emption at any price invites the winner’s curse",
          },
          {
            choice:
              "Hold to your walk-away price and, if outbid, pursue an alliance or build with hired talent.",
            outcome:
              "You may lose ZipBasket, but you keep the capital and your options. A delivery partnership or a focused hiring programme can capture much of the capability without the premium. Discipline stops competition for the target from transferring your shareholders’ value to the seller.",
            points: 3,
            principle: "Walk-away prices protect acquirer shareholder value",
          },
          {
            choice:
              "Offer a slightly higher price paid in Sampada shares to soften the cash impact.",
            outcome:
              "Paying in shares does not change how much value you transfer; it spreads the overpayment across your own shareholders through dilution. It may also signal that management thinks Sampada’s shares are richly valued. The underlying overpayment remains.",
            points: 1,
            principle: "The form of payment does not change value transferred",
          },
        ],
      },
      {
        situation:
          "The platform withdraws and you acquire ZipBasket at your walk-away price. Within a month, Sampada’s operations team proposes folding ZipBasket into the group IT department and moving its engineers onto Sampada’s pay scales and approval processes to capture cost savings quickly.",
        options: [
          {
            choice:
              "Approve full absorption now to realise cost savings and show the board quick results.",
            outcome:
              "Savings appear on paper, but the engineers you paid for start leaving and app releases slow. The capability motive collapses: you bought tacit know-how, then dismantled the conditions that produced it. The deal joins the list of acquisitions that failed in integration.",
            points: 0,
            principle: "Capability deals fail when integration destroys the capability",
          },
          {
            choice:
              "Keep ZipBasket autonomous with retention packages, integrating only sourcing and private-label supply.",
            outcome:
              "Engineers stay, the app keeps improving, and Sampada’s private labels and supplier terms flow into ZipBasket’s dark stores. You integrate where the complementarity lies and protect what you bought, while post-deal reviews check whether the promised mechanism shows up in margins.",
            points: 3,
            principle: "Integrate only where the stated motive requires it",
          },
          {
            choice:
              "Run ZipBasket entirely separately, with no shared sourcing, to avoid any disruption.",
            outcome:
              "The talent stays, but Sampada never realises the complementarity that justified the price. ZipBasket remains a cash-burning startup owned by a grocer. Without integration where it matters, you paid a premium for an asset any financial investor could have held.",
            points: 1,
            principle: "Unrealised complementarity means the premium bought nothing",
          },
        ],
      },
    ],
    debrief:
      "Each round tested a different part of the session. Round one asked you to name a motive that creates value Sampada can capture, not a synergy every bidder shares. Round two asked whether you would let competition for the target transfer that value to the seller; the walk-away price, not fear of losing, should decide. Round three showed that a capability motive survives only if integration protects the people and routines you paid for. Strong acquirers stay disciplined about motive, price and integration together.",
  },
  quiz: [
    {
      stem: "A deal is announced. The target’s shares rise sharply, the acquirer’s fall slightly and the combined value of the two rises a little. What is the best interpretation?",
      options: [
        "The deal destroys value overall",
        "The acquirer has captured most of the synergies",
        "The deal creates some value, but the premium transfers it to target shareholders",
        "The market mispriced the target before the announcement",
      ],
      answer: 2,
      explanation:
        "A rise in combined value means the market expects some value creation; the target’s gain and the acquirer’s loss show the premium hands it to the seller. This matches the typical pattern in the evidence Kaplan reviews. The tempting answer, overall value destruction, ignores that combined value went up.",
    },
    {
      stem: "A conglomerate chief executive proposes buying an unrelated firm because it will make group earnings less volatile. Why is this a weak motive from shareholders’ point of view?",
      options: [
        "Shareholders can diversify their own portfolios more cheaply than the firm can",
        "Earnings volatility never affects a firm’s cost of borrowing",
        "Unrelated acquisitions are always blocked by regulators",
        "Stable earnings reduce the chief executive’s incentive to work hard",
      ],
      answer: 0,
      explanation:
        "Investors can hold both firms directly without paying an acquisition premium, so corporate diversification adds little for them while it may protect managers whose jobs depend on stable results. The claim about borrowing costs overstates: volatility can matter for debt, but rarely enough to justify a premium.",
    },
    {
      stem: "Three bidders value a target similarly on a standalone basis. Which bidder is most likely to create value for its own shareholders by winning?",
      options: [
        "The bidder with the largest balance sheet",
        "The bidder willing to pay the highest premium",
        "The bidder whose advisers estimate the largest synergies",
        "The bidder owning a complementary asset rivals cannot replicate",
      ],
      answer: 3,
      explanation:
        "Only a unique complementarity lets a bidder win while paying less than its own valuation of the target. The highest bidder is tempting, but it often wins because it overestimated value, the winner’s curse, which makes it the least likely to capture value for its shareholders.",
    },
    {
      stem: "Amazon bought Kiva Systems and stopped selling Kiva’s robots to other retailers. Which motive best explains buying the firm rather than remaining one of its customers?",
      options: [
        "Reducing earnings volatility across Amazon’s businesses",
        "Securing a capability and denying it to rivals",
        "Entering a new geographic market quickly",
        "Gaining tax advantages from Kiva’s losses",
      ],
      answer: 1,
      explanation:
        "As a customer, Amazon would have shared Kiva’s robots with rivals. Ownership turned a purchasable input into a proprietary fulfilment advantage, combining capability access with pre-emption. Market entry is a tempting answer because it explains many deals, but Kiva gave Amazon no new geography.",
    },
    {
      stem: "M&A activity in an industry surges soon after deregulation. Which explanation is most consistent with the evidence on merger waves?",
      options: [
        "Managers imitate each other, so waves reflect fashion alone",
        "Deregulation lowers premiums, making every deal profitable",
        "The shock changes the efficient industry structure, and firms redraw their boundaries through deals",
        "Regulators encourage mergers to reduce the number of firms they supervise",
      ],
      answer: 2,
      explanation:
        "The shock explanation holds that deregulation, technology and financing changes alter efficient firm size and scope, prompting consolidation. Imitation is tempting because herding can amplify waves and lower standards, but on its own it does not explain why waves cluster in industries that experienced shocks.",
    },
  ],
  badge: {
    name: "Deal Discipline",
    description:
      "You can separate value-creating deal motives from value transfers and managerial ambition, and defend a walk-away price.",
  },
} satisfies InteractivePack;
