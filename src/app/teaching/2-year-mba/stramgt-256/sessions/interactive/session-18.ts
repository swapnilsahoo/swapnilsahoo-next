import type { InteractivePack } from "./interactiveTypes";

export const session18Pack = {
  number: "18",
  firstPrinciples: [
    {
      premise:
        "A foreign firm starts at a disadvantage against local rivals who know customers, regulators and suppliers better.",
      implication:
        "Expansion abroad needs a firm-specific advantage strong enough to outweigh the costs of foreignness.",
    },
    {
      premise:
        "Value travels with difficulty when language, law, geography or income differ, and differently for each industry.",
      implication:
        "Choose markets by the distance that matters to your source of value, not by market size.",
    },
    {
      premise:
        "Scale economies reward sameness while customers reward fit; resources spent on one usually cannot serve the other.",
      implication:
        "Every multinational must decide what to standardise and what to localise, and organise accordingly.",
    },
    {
      premise:
        "Firms upgrade when pressured by demanding buyers, capable suppliers and intense rivals in their home environment.",
      implication:
        "Know which advantages depend on your home base, because those may weaken abroad.",
    },
  ],
  socratic: [
    {
      question:
        "A firm leads its home market. Why might a smaller local rival beat it abroad despite inferior resources?",
      hint: "Think about what the local rival knows and has that money cannot quickly buy.",
      reasoning:
        "The local rival holds knowledge of customers, relationships with regulators and suppliers, and brand trust. These are costs of foreignness for the entrant. So the entrant wins only if its own advantage, such as technology or scale, is large and transferable enough to outweigh that gap. Superior resources at home do not automatically translate into superior position abroad.",
    },
    {
      question:
        "Two markets are the same size. Why might one be much ‘further’ away than the other, even if it is geographically closer?",
      hint: "Distance has more than one dimension. Which ones besides kilometres affect business?",
      reasoning:
        "Distance is cultural, administrative, geographic and economic. A nearby market with a different language, legal system or political tension can be further for practical purposes than a distant one sharing language and legal heritage. CAGE turns this into a checklist, and the strategist weights each dimension by how strongly it erodes the firm’s particular source of value.",
    },
    {
      question: "Once in a market, why can a firm not simply maximise local fit everywhere?",
      hint: "What happens to costs if every country gets its own product?",
      reasoning:
        "Each adaptation fragments scale, duplicates design and complicates supply chains. Pressure for global integration, driven mainly by cost, pushes towards standardisation while local customers push towards adaptation. The integration–responsiveness grid places firms by these two pressures, yielding international, multidomestic, global standardisation and transnational strategies. The right choice reflects the pressures in that industry, not a preference for being ‘global’ or ‘local’.",
    },
    {
      question:
        "Apply this to Amazon. Should its cloud and retail businesses follow the same international strategy?",
      hint: "Compare how much customers in each business expect local fit.",
      reasoning:
        "Cloud infrastructure has strong scale economies and fairly uniform customer needs, so it leans towards global standardisation, adapting mainly for data-residency and regulation. Retail depends on local payments, delivery, assortment and rules on foreign ownership, so it needs far more responsiveness. One firm can rightly run different strategies in different businesses, which demands different organisational designs.",
    },
    {
      question:
        "When would Porter’s diamond warn a firm that its advantage may not survive the journey abroad?",
      hint: "Ask where the pressure that created the advantage came from.",
      reasoning:
        "If the advantage was built by a home environment of demanding buyers, specialised suppliers and talent, and fierce rivals, then it depends on that cluster. Abroad, the firm may lack those suppliers and face a rival whose own diamond fits local demand better. The boundary condition: advantages rooted in transferable routines travel; those rooted in local clusters often do not.",
    },
  ],
  simulation: {
    title: "Taking an electric scooter abroad",
    role: "You lead international strategy at Meru Mobility, a fictional Indian electric two-wheeler maker.",
    brief:
      "Meru Mobility, a fictional firm based in Pune, has built a profitable position in Indian cities by selling affordable electric scooters with in-house battery management software and a dealer network that offers financing. The board wants its first international move within two years. Investors favour high-income markets with large headline revenue, while the operations team argues for markets that resemble India in how people use two-wheelers. You must choose where to go, how much to adapt and how to enter, with a capital budget that allows one serious bet.",
    rounds: [
      {
        situation:
          "Three shortlisted markets: a Southeast Asian country where scooters dominate urban travel and incomes are modestly higher than India’s; a Western European country with high incomes but where scooters are a niche lifestyle product; and the United States, the largest consumer market of the three, where two-wheelers are rare for daily commuting.",
        options: [
          {
            choice:
              "Enter the Southeast Asian market, where usage, price sensitivity and road conditions resemble India’s.",
            outcome:
              "Cultural and economic distance in how customers use scooters is low, so Meru’s product, financing model and cost structure fit. Administrative distance still requires work on registration and incentives, but the core advantage travels largely intact.",
            points: 3,
            principle: "CAGE: weight the distance that erodes your source of value",
          },
          {
            choice: "Enter Western Europe to gain premium prices and a stronger brand image.",
            outcome:
              "Higher prices help, but Meru’s advantage is affordability for daily commuters. In a lifestyle niche it faces design-led rivals and strict homologation rules, so economic and administrative distance erode its edge.",
            points: 1,
            principle: "Attractiveness without fit is a trap",
          },
          {
            choice:
              "Enter the United States because it is the largest and richest consumer market on the shortlist.",
            outcome:
              "The market is large but scooters are not how most people commute. Meru must create demand rather than capture it, while facing high distance on use patterns, regulation and distribution. The single capital bet is consumed with little traction.",
            points: 0,
            principle: "Market size alone misjudges distance",
          },
        ],
      },
      {
        situation:
          "Early trials in the chosen market show that buyers like the scooter but want battery swapping at fuel stations, a different seat height and local financing partners. Engineering proposes either redesigning the whole scooter locally or shipping the Indian model unchanged.",
        options: [
          {
            choice:
              "Keep the platform, battery software and motor common; adapt seat, styling, financing and swapping partnerships locally.",
            outcome:
              "Scale economies in the core components are preserved while customers see changes where they notice them. Costs stay close to India’s and the local fit improves adoption. This is the transnational logic applied with discipline.",
            points: 3,
            principle: "Standardise what scales, localise what customers notice",
          },
          {
            choice: "Ship the Indian model unchanged to protect unit costs.",
            outcome:
              "Costs stay low, but buyers who expect battery swapping and local financing hesitate. Rivals who adapt take the early adopters, and Meru’s cost edge cannot compensate for the missing local fit that drives purchase decisions.",
            points: 1,
            principle: "Ignoring responsiveness pressure loses customers",
          },
          {
            choice: "Create a fully local product with its own platform and suppliers.",
            outcome:
              "Fit is excellent, but Meru duplicates engineering and loses volume on its core components. Unit costs rise sharply, launch slips, and the affordability advantage that justified the move in the first place erodes.",
            points: 0,
            principle: "Over-localising destroys scale economies",
          },
        ],
      },
      {
        situation:
          "The government announces incentives for vehicles assembled locally and favours firms that partner with domestic companies. A large local distributor offers a joint venture for assembly and sales. Meru could also build its own plant or continue exporting finished scooters.",
        options: [
          {
            choice:
              "Form a joint venture for local assembly and distribution, keeping battery software and core design under Meru’s ownership.",
            outcome:
              "Meru qualifies for incentives, gains distribution and local knowledge, and reduces administrative distance, while protecting the technology that is its advantage. Commitment is staged and can deepen if the market proves itself.",
            points: 3,
            principle: "Entry mode should reduce distance while protecting core advantage",
          },
          {
            choice: "Build a wholly owned plant immediately to keep full control.",
            outcome:
              "Control is complete, but the single capital budget is locked into one plant before demand is proven, and Meru lacks the local distribution and relationships the partner offered. Liability of foreignness stays high.",
            points: 1,
            principle: "Full control raises exposure to the liability of foreignness",
          },
          {
            choice: "Keep exporting finished scooters and absorb the lost incentives.",
            outcome:
              "Capital is protected, but local assemblers now hold a price advantage and the government favours them in incentives and procurement. Meru’s affordability edge, its main reason to be in the market, narrows quickly.",
            points: 1,
            principle: "Administrative distance can reshape economics",
          },
        ],
      },
    ],
    debrief:
      "The strongest path chose a market where Meru’s source of value travels, adapted only what customers notice, and used a partner to reduce administrative distance while keeping core technology in-house. Each round tested a foundation of the session: CAGE distance weighted by the firm’s advantage, the integration–responsiveness trade-off, and the liability of foreignness. Notice too the diamond logic: Meru’s affordability advantage was forged by price-sensitive Indian commuters, which is why it fits markets with similar demand conditions.",
  },
  quiz: [
    {
      stem: "An Indian software services firm finds it easier to win clients in the United States than in a neighbouring country. Which explanation best fits the CAGE framework?",
      options: [
        "Geographic distance always dominates for services firms",
        "Low cultural and administrative distance outweigh geographic distance for this industry",
        "Economic distance is irrelevant to services exports",
        "The neighbouring market must be smaller in size",
      ],
      answer: 1,
      explanation:
        "For software services, shared business language and compatible contract law reduce cultural and administrative distance, while geography matters little. The tempting first option is wrong because geographic distance weighs heavily for bulky goods, not for services delivered digitally. CAGE asks which dimension erodes value in that industry.",
    },
    {
      stem: "A firm can serve a foreign market by exporting or by placing production there through foreign direct investment. Which condition most strengthens the case for FDI?",
      options: [
        "The product is standard and cheap to ship",
        "The foreign market is small and its demand uncertain",
        "The firm wants to limit the capital it puts at risk",
        "Local customers need fast, adapted service and tariffs raise the cost of imports",
      ],
      answer: 3,
      explanation:
        "FDI commits capital and local risk, so it pays when proximity adds value or trade barriers make exporting costly. A standard, cheap-to-ship product is tempting but points to exporting, which reaches the market without that commitment.",
    },
    {
      stem: "A dominant home-market platform with superior logistics loses abroad to a local rival whose app integrates local payments and social networks. Which concept best explains the outcome?",
      options: [
        "Liability of foreignness against a rival with local advantages",
        "Economies of scale favour the smaller firm",
        "First-mover advantage always protects incumbents",
        "The entrant chose global standardisation correctly",
      ],
      answer: 0,
      explanation:
        "The entrant’s logistics advantage did not outweigh the local rival’s embeddedness in payments and social habits, the essence of the liability of foreignness. Scale economies is the tempting distractor but would favour the larger entrant, so it cannot explain the loss.",
    },
    {
      stem: "In Porter’s diamond, why might intense domestic rivalry help a nation’s firms compete abroad?",
      options: [
        "It lowers prices so firms can export below cost",
        "It ensures government subsidies for the winners",
        "It forces continuous upgrading and innovation that become exportable advantages",
        "It reduces the number of suppliers firms must manage",
      ],
      answer: 2,
      explanation:
        "Porter argues advantage comes from pressure to innovate. Fierce home rivals force firms to improve products and processes, and those improvements travel. Subsidies is tempting but the diamond treats government as an influence on the conditions, not as the source of advantage.",
    },
    {
      stem: "A country bars foreign-owned e-commerce firms from holding inventory for consumer sales. A foreign retailer enters as a marketplace for third-party sellers instead. What does this illustrate most directly?",
      options: [
        "Cultural distance changing customer tastes",
        "Administrative distance shaping the business model, not only the entry decision",
        "Geographic distance increasing shipping costs",
        "Economic distance lowering purchasing power",
      ],
      answer: 1,
      explanation:
        "The rule is a legal and policy barrier, which is administrative distance, and it forced a different operating model. Cultural distance is tempting because customers differ, but nothing in the situation concerns tastes; the change was dictated by regulation.",
    },
  ],
  badge: {
    name: "Foreign Entry Planner",
    description:
      "You can judge where a firm’s advantage travels, how much to adapt, and how to enter abroad.",
  },
} satisfies InteractivePack;
