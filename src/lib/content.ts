export const categories = [
  'fleet',
  'estate',
  'energy-partner',
  'aviation',
  'paddy',
  'rice-buyer',
  'institutional',
  'partnership',
  'general',
] as const;
export type Category = (typeof categories)[number];
export const categoryLabels: Record<Category, string> = {
  fleet: 'Fleet CNG',
  estate: 'Estate energy',
  'energy-partner': 'Energy partnership',
  aviation: 'Aviation concierge',
  paddy: 'Paddy supply',
  'rice-buyer': 'Bulk rice purchase',
  institutional: 'Institutional rice supply',
  partnership: 'Commercial partnership',
  general: 'General enquiry',
};
export const site = {
  name: 'Purple Spider Conglomerate',
  company: 'Purple Spider Company Limited',
  phase: 'Our current projects',
  headline: 'Powering fleets. Energising estates.',
  description:
    'Purple Spider Conglomerate works on two everyday energy needs in Nigeria. We focus on compressed natural gas (CNG) for commercial vehicles and CNG-powered electricity for residential estates.',
  contact: {} as {
    email?: string;
    phone?: string;
    address?: string;
    whatsapp?: string;
  },
  acknowledgement:
    'I have read the privacy notice and understand how Purple Spider uses my details to respond to this enquiry.',
  thanks:
    'Thank you for contacting Purple Spider. We have received your enquiry.',
  aviationDisclosure:
    'Purple Spider coordinates enquiries. Authorised air operators conduct flights. An enquiry does not reserve a seat or confirm a flight. Please leave passport and payment details out of your message.',
  aviationThanks:
    'This acknowledgement does not reserve a seat or confirm a flight.',
};
export type Action = { label: string; href: string };
export type Section = {
  id?: string;
  title: string;
  text: string;
  items?: { title: string; text: string; actions?: Action[] }[];
  actions?: Action[];
};
export type PageContent = {
  seoTitle?: string;
  heroActions?: Action[];
  faqTitle?: string;
  faqActions?: Action[];
  faqAnchor?: string;
  path: string;
  label: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  sections: Section[];
  form?: Category;
  faqs?: { question: string; answer: string }[];
};
export const enquire = (type: Category, sector?: string) =>
  `/contact?type=${type}${sector ? `&sector=${encodeURIComponent(sector)}` : ''}`;
export const energyActions: Action[] = [
  { label: 'Discuss fleet refuelling', href: enquire('fleet') },
  { label: 'Discuss estate energy', href: enquire('estate') },
];
export const projects = [
  {
    title: 'CNG for fleets',
    division: 'Purple Spider Energy',
    audience: 'Buses · Logistics · Corporate fleets',
    href: '/energy/fleets',
    type: 'fleet',
    summary:
      'For fleet owners, transport unions, logistics managers and depot operators. We examine where vehicle movements create regular demand for compressed natural gas. A useful first example is a route where drivers routinely lose time reaching a fuel stop.',
    actions: [
      {
        label: 'View the fleet project',
        href: '/energy/fleets',
      },
      {
        label: 'Tell us about a route',
        href: '/contact?type=fleet',
      },
    ],
  },
  {
    title: 'Energy for estates',
    division: 'Purple Spider Energy',
    audience: 'Developers · Estate managers · Residents',
    href: '/energy/estates',
    type: 'estate',
    summary:
      'For developers, estate managers and residents’ associations. The focus is electricity for communal services, individual homes or both. Tell us which services need continuity and which hours put the most pressure on the estate’s power supply.',
    actions: [
      {
        label: 'View the estate project',
        href: '/energy/estates',
      },
      {
        label: 'Describe your estate',
        href: '/contact?type=estate',
      },
    ],
  },
  {
    title: 'Airline pooling & private charter concierge',
    division: 'Aviation concierge',
    audience: 'Individuals · Business teams · Delegations',
    href: '/aviation-concierge',
    type: 'aviation',
    summary:
      'For individuals, executive teams and delegations. We consider travel requests with overlapping routes and schedules. You decide whether to keep the enquiry within your group or consider a shared charter.',
    actions: [
      {
        label: 'How pooling works',
        href: '/aviation-concierge',
      },
      {
        label: 'Send a travel enquiry',
        href: '/contact?type=aviation',
      },
    ],
  },
  {
    title: 'Rice mill factory',
    division: 'Agribusiness',
    audience: 'Growers · Bulk buyers · Institutions',
    href: '/rice-mill',
    type: 'paddy',
    summary:
      'For farming cooperatives, distributors and institutional buyers. The project brings paddy availability, milling requirements and buyer specifications into one supply conversation.',
    actions: [
      {
        label: 'See the rice supply process',
        href: '/rice-mill',
      },
      {
        label: 'Discuss a rice purchase',
        href: '/contact?type=rice-buyer',
      },
    ],
  },
];
export const sectors = [
  {
    slug: 'energy',
    title: 'Oil, gas & energy services',
    text: 'Our energy work centres on CNG for fleets and residential estates. Our wider scope covers upstream and downstream oil and gas services, refining, petroleum marketing, fuels, lubricants and gas products for industrial and domestic use.',
  },
  {
    slug: 'mining',
    title: 'Solid minerals & mining',
    text: 'Our minerals work covers prospecting, exploration, quarrying, extraction, processing and trade in minerals and metals. We also focus on the machinery, infrastructure and market connections these projects require.',
  },
  {
    slug: 'construction',
    title: 'Construction, infrastructure & equipment',
    text: 'Our construction portfolio covers planning, design, construction, rehabilitation and maintenance. It spans buildings, roads, bridges, rail infrastructure, industrial facilities, power plants, communications infrastructure, drainage, sewage works and heavy equipment leasing.',
  },
  {
    slug: 'property',
    title: 'Real estate & facilities management',
    text: 'Our property work covers land and housing development, property acquisition, estate agency, leasing and facilities management. Our estate energy team focuses on the power requirements of residential developments.',
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing, packaging & trade',
    text: 'Our commercial work spans industrial production, preparation, preservation and packaging of goods, import and export, and distribution of raw materials and finished products, including beverages and building materials.',
  },
  {
    slug: 'logistics',
    title: 'Road transport & logistics',
    text: 'Our road transport work covers passenger movement and carriage of goods and mail by land. We focus on the routes linking production centres, warehouses, distributors and buyers.',
  },
  {
    slug: 'investment',
    title: 'Strategic investment & joint ventures',
    text: 'We assess commercial opportunities, project partnerships, market information and sales strategies. We invite partners to explain the market, resources available and role they seek from Purple Spider.',
  },
] as const;
export const pages: PageContent[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Powering fleets. Energising estates.',
    description:
      'Discover Purple Spider’s CNG projects for Nigerian fleets and residential estates, private charter concierge and rice milling.',
    eyebrow: 'Purple Spider Energy • Flagship CNG project',
    intro:
      'Purple Spider Conglomerate works on two everyday energy needs in Nigeria. We focus on compressed natural gas (CNG) for commercial vehicles and CNG-powered electricity for residential estates.',
    sections: [
      {
        title: 'Where does your fleet stop?',
        text: 'A refuelling point earns its place on a route when a driver can use it without disrupting the next delivery or departure. Our fleet project starts with where your vehicles travel, when they return and how long they can stop.',
        actions: [
          {
            label: 'See how we assess fleet demand',
            href: '/energy/fleets',
          },
        ],
      },
      {
        title: 'What keeps your estate running?',
        text: 'A pump that fills the water tank before dawn. The lights along the road home. A security post that needs power around the clock. Our estate energy project looks at what each service needs and how CNG-powered generation fits alongside the estate’s existing supply.',
        actions: [
          {
            label: 'Explore estate power options',
            href: '/energy/estates',
          },
        ],
      },
      {
        title: 'Beyond energy',
        text: 'Our aviation concierge brings a shared charter option into the travel conversation for groups with compatible itineraries. Our rice mill factory project connects paddy supply with the quality, packaging and delivery needs of buyers.',
        actions: [
          {
            label: 'Enquire about a private charter',
            href: '/aviation-concierge',
          },
          {
            label: 'Supply paddy or enquire about rice',
            href: '/rice-mill',
          },
        ],
      },
      {
        title: 'Bring us a project',
        text: 'If you manage a depot, represent a community, supply equipment or have a market for a product, start with the location and the problem you want to solve.',
        actions: [
          {
            label: 'Work with Purple Spider',
            href: '/partnerships',
          },
        ],
      },
    ],
    heroActions: [
      {
        label: 'Discuss fleet refuelling',
        href: '/contact?type=fleet',
      },
      {
        label: 'Discuss estate energy',
        href: '/contact?type=estate',
      },
    ],
    seoTitle: 'Purple Spider Conglomerate • CNG for fleets and estates',
  },
  {
    path: '/projects',
    label: 'Current Projects',
    title: 'Four projects. Where do you fit in?',
    description:
      'Find the Purple Spider team for your depot, estate, private charter enquiry or rice supply requirement.',
    eyebrow: 'Our current projects',
    intro:
      'A good starting point is something you already know about your operation. Choose the project that fits and tell us about a typical working day, a journey or a buying cycle.',
    sections: [],
    seoTitle: 'Current projects • Purple Spider Conglomerate',
  },
  {
    path: '/energy',
    label: 'Purple Spider Energy',
    title: 'One fuel, two different jobs',
    description:
      'Compare fleet refuelling and estate power projects. Share site information, energy demand or technical expertise with Purple Spider.',
    eyebrow: 'Purple Spider Energy',
    intro:
      'Compressed natural gas is natural gas stored under pressure. In our fleet project, CNG is a vehicle fuel. In our estate project, gas fuels generation equipment that produces electricity for buildings and shared services.',
    sections: [
      {
        title: 'For transport operators',
        text: 'The right question is how much of a working day a vehicle spends travelling to a refuelling point, waiting and returning to service. Two depots with the same number of vehicles can have very different needs if one handles staggered returns and the other receives every bus at once.',
        actions: [
          {
            label: 'Compare your routes and depots',
            href: '/energy/fleets',
          },
        ],
      },
      {
        title: 'For residential communities',
        text: 'A community can have a modest monthly electricity bill and still experience a sharp evening peak. We look at the hours when several services run together, which facilities take priority and what existing power sources already cover.',
        actions: [
          {
            label: 'Map your estate’s power needs',
            href: '/energy/estates',
          },
        ],
      },
      {
        title: 'What makes a location worth assessing?',
        text: '',
        items: [
          {
            title: 'Demand',
            text: 'For a fleet, count the vehicles likely to use a site in a normal shift. For an estate, identify the homes and shared facilities that depend on the same supply.',
          },
          {
            title: 'Access and existing infrastructure',
            text: 'Tell us about the depot or estate, its location, who manages it and any constraints on access. A suitable location requires a separate technical review.',
          },
          {
            title: 'Cost over a working period',
            text: 'Compare the cost of meeting the same need over the same period. A fleet can start with a representative route. An estate can start with a month of electricity use and hours of supply.',
          },
        ],
      },
      {
        title: 'Energy partnerships',
        text: 'We welcome site owners, gas suppliers, engineers and equipment providers. Identify the locations you serve, your technical role and the kind of project you support.',
        actions: [
          {
            label: 'Introduce an energy capability',
            href: '/contact?type=energy-partner',
          },
        ],
      },
    ],
    seoTitle: 'Purple Spider Energy • CNG for transport and power',
  },
  {
    path: '/energy/fleets',
    label: 'Fleet CNG',
    title: 'Refuelling that fits your route',
    description:
      'Discuss CNG refuelling for bus, delivery, haulage and corporate fleets. Share route, depot and fuel-use information.',
    eyebrow: 'Purple Spider Energy / Fleet CNG',
    intro:
      'Every kilometre a truck travels just to refuel adds to the cost of a delivery. Every minute a bus waits can affect its next departure. Our fleet CNG project looks at the whole journey, including the time a vehicle spends off its assigned route.',
    form: 'fleet',
    sections: [
      {
        title: 'Which pattern looks like yours?',
        text: '',
        items: [
          {
            title: 'Passenger buses and staff shuttles',
            text: 'Vehicles often return to base in groups. We look at the busiest return period, the time between shifts and how many vehicles need to leave together the next morning.',
          },
          {
            title: 'Haulage and intercity transport',
            text: 'A stop that works on the outward journey may be inconvenient on the way back. Share both directions of travel, regular rest points, loading locations and any restrictions on when trucks can arrive.',
          },
          {
            title: 'Distribution and last-mile delivery',
            text: 'Delivery teams work around customer time slots. The most useful information is how often vehicles return to the warehouse and whether a stop can fit between rounds.',
          },
          {
            title: 'Corporate and mixed fleets',
            text: 'A car, a staff bus and a delivery truck have different usage patterns. Start with the group that travels most regularly or accounts for the largest share of fuel spending.',
          },
        ],
      },
      {
        title: 'A practical route example',
        text: 'Imagine a depot where most buses return between 6 pm and 8 pm. The daily vehicle count tells only part of the story. The number arriving in those two hours, the space for vehicles to wait and the next departure time all influence the assessment.',
        actions: [
          {
            label: 'Share your busiest refuelling window',
            href: '/contact?type=fleet',
          },
        ],
      },
      {
        id: 'assessment',
        title: 'What does refuelling really cost?',
        text: 'A price at the pump is only one part of the calculation. A useful comparison looks at the cost of completing the same route, carrying a similar load and keeping the vehicle available for the same hours.',
      },
      {
        title: 'Start with a representative week',
        text: '',
        items: [
          {
            title: '1   Describe the work',
            text: 'Choose one vehicle group and a route it runs often. Record distance, completed trips and the number of vehicles assigned to it.',
          },
          {
            title: '2   Include the stop',
            text: 'Estimate the extra kilometres to reach fuel, time spent waiting and any trips affected. Distinguish occasional disruption from the normal pattern.',
          },
          {
            title: '3   Compare like with like',
            text: 'Include fuel, any vehicle changes, servicing requirements and time out of operation. A vehicle-specific assessment is needed before estimating savings.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I enquire if my fleet still uses petrol or diesel?',
        answer:
          'Yes. Tell us which vehicles you use and the fuel each group consumes. Vehicle suitability needs a separate technical assessment.',
      },
      {
        question: 'Can several operators submit a joint enquiry?',
        answer:
          'Yes. A route association can describe the combined demand and identify one contact. Keep each operator’s vehicle count separate to avoid counting the same vehicles twice.',
      },
      {
        question: 'Can a depot owner participate without owning a fleet?',
        answer:
          'Yes. Share the site location, vehicle access and nearby transport activity through the energy partnership form.',
      },
      {
        question: 'Is there a refuelling point on my route?',
        answer:
          'Send the route and your usual stops so the team can address that location. A route enquiry does not confirm station availability.',
      },
    ],
    heroActions: [
      {
        label: 'Discuss fleet refuelling',
        href: '/contact?type=fleet',
      },
    ],
    seoTitle: 'Fleet CNG in Nigeria • Purple Spider Energy',
    faqTitle: 'Questions from operators',
    faqActions: [
      {
        label: 'Send a fleet enquiry',
        href: '/contact?type=fleet',
      },
      {
        label: 'Introduce a depot or site',
        href: '/contact?type=energy-partner',
      },
    ],
  },
  {
    path: '/energy/estates',
    label: 'Estate Energy',
    title: 'What does your estate need to power?',
    description:
      'Discuss CNG-powered electricity for homes, water pumps, security posts and communal services in Nigerian residential estates.',
    eyebrow: 'Purple Spider Energy / Estate Energy',
    intro:
      'The water pump starts before breakfast. The gatehouse needs electricity throughout the day. Residents return home in the evening just as the streetlights come on. Our estate energy project examines how CNG-powered electricity fits these different patterns.',
    form: 'estate',
    sections: [
      {
        title: 'Choose the scope that fits your community',
        text: '',
        items: [
          {
            title: 'Shared facilities',
            text: 'Start with services managed by the estate. These can include water supply, access control, perimeter lighting, security posts, communal buildings and estate offices. Identify which services need continuous supply and which can run at scheduled times.',
          },
          {
            title: 'Homes and apartment blocks',
            text: 'Where residential supply is part of the enquiry, occupancy matters. A development with many empty units has a different pattern from an occupied estate of the same size. Tell us how many homes are occupied today and how many are in the next phase.',
          },
          {
            title: 'Combined supply',
            text: 'A central generation option brings communal services and household demand into one assessment. The discussion also covers existing grid supply, solar installations, batteries or generators and which parts of the estate they serve.',
          },
        ],
      },
      {
        title: 'A starting point for every stage',
        text: 'Developers can share an estate layout summary, unit count and construction phases. Facility managers can start with operating hours and recent electricity records. Residents’ associations can identify recurring service interruptions and the facilities members consider essential.',
      },
      {
        title: 'Start with one priority',
        text: 'If the immediate concern is water supply or security lighting, describe that service first. A whole-estate estimate is unnecessary for an initial conversation.',
        actions: [
          {
            label: 'Tell us which services matter most',
            href: '/contact?type=estate',
          },
        ],
      },
      {
        id: 'assessment',
        title: 'A useful brief for your estate meeting',
        text: 'Before comparing power options, agree on what the community expects the system to cover. A simple description of a normal day can be more useful than a list of equipment ratings.',
      },
      {
        title: 'What to bring to the discussion',
        text: '',
        items: [
          {
            title: 'The estate today',
            text: 'Name the location, the number of occupied homes and the shared services in use. Identify the person or association authorised to coordinate the enquiry.',
          },
          {
            title: 'The hours that matter',
            text: 'Describe a typical weekday and weekend. Note when pumps run, when demand rises and how often a backup source takes over.',
          },
          {
            title: 'The current cost',
            text: 'Use the same period for electricity bills, generator fuel and servicing. Separate shared costs from individual household bills so the comparison covers the same services.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the difference between kW and kWh?',
        answer:
          'Kilowatts (kW) describe how much power equipment draws at a given time. Kilowatt-hours (kWh) describe the energy used over a period. If you only have a monthly bill, share the kWh figure where available.',
      },
      {
        question: 'Can we enquire before all homes are occupied?',
        answer:
          'Yes. Provide the present occupancy and the expected size of each phase separately.',
      },
      {
        question: 'Do we have to replace our existing equipment?',
        answer:
          'That depends on the site and its equipment. Tell us what already works and where the gaps occur. A technical review determines the available options.',
      },
      {
        question:
          'Can you quote a rate or guarantee supply hours from the unit count?',
        answer:
          'A unit count alone is insufficient. The supply arrangement, demand profile, infrastructure and operating responsibilities all affect cost and availability.',
      },
    ],
    heroActions: [
      {
        label: 'Discuss estate energy',
        href: '/contact?type=estate',
      },
    ],
    seoTitle: 'CNG energy for residential estates • Purple Spider',
    faqTitle: 'Questions from residents and managers',
    faqActions: [
      {
        label: 'Send your estate brief',
        href: '/contact?type=estate',
      },
      {
        label: 'Discuss a technical partnership',
        href: '/contact?type=energy-partner',
      },
    ],
  },
  {
    path: '/aviation-concierge',
    label: 'Aviation Concierge',
    title: 'Share the charter. Keep the journey personal.',
    description:
      'Send a private charter enquiry for your group or indicate interest in sharing a charter with travellers on a compatible itinerary.',
    eyebrow: 'Airline pooling & private charter concierge',
    intro:
      'When two teams need to reach the same city for a meeting, the most important detail may be when they need to arrive. Our airline pooling and private charter concierge project starts with the itinerary and the flexibility each group has.',
    form: 'aviation',
    sections: [
      {
        title: 'Two ways to enquire',
        text: '',
        items: [
          {
            title: 'Keep the journey private',
            text: 'Use this option when you are coordinating a family trip, an executive visit or a delegation with a fixed schedule. Tell us the total group size and your preferred arrival time. Your enquiry stays private to your group for pooling purposes.',
          },
          {
            title: 'Consider a shared charter',
            text: 'Choose this option if your group is open to sharing a charter with others travelling in the same direction. Compatible routes, timing, baggage requirements and operator availability all matter. Choosing this option does not commit you to a shared arrangement.',
          },
        ],
      },
      {
        title: 'A journey with a deadline',
        text: 'Imagine your team needs to arrive in Abuja before a midday meeting. Another group travelling from the same city has an early afternoon appointment. The outward journey may suit both groups, even if one returns that evening and the other stays overnight.',
      },
      {
        title: 'What to include',
        text: 'Share the departure city, destination, preferred date, latest acceptable arrival time, passenger count and any flexibility. Include a return window if needed. Please leave passenger names, identification documents and payment information out of this first enquiry.\n\nPurple Spider coordinates travel enquiries. Authorised air operators conduct flights. Sending this form does not reserve a seat or confirm a flight.',
        actions: [
          {
            label: 'Send a charter enquiry',
            href: '/contact?type=aviation',
          },
        ],
      },
      {
        id: 'questions',
        title: 'Before you consider a shared flight',
        text: 'A shared charter only works when the travel arrangements and the cost make sense for everyone involved. Start with the details that matter to your group.',
      },
      {
        title: 'What to check in an option',
        text: '',
        items: [
          {
            title: 'The journey',
            text: 'Check the airports, local departure and arrival times, return arrangements, baggage allowance and any ground transport you need to arrange separately.',
          },
          {
            title: 'The operator',
            text: 'Identify the air operator responsible for the flight and who handles itinerary changes. Check which arrangements are confirmed and which still depend on availability.',
          },
          {
            title: 'The price',
            text: 'Ask for the total charge, currency, included services and the amount attributable to your group. Check whether a change in passenger numbers affects your share.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I enquire as an individual?',
        answer:
          'Yes. Enter one traveller and choose whether you are open to sharing. A matching journey is subject to route, timing and operator availability.',
      },
      {
        question: 'Can we share only one leg of a return trip?',
        answer:
          'Yes. Tell us which leg you are open to sharing and which arrangements you want to keep private.',
      },
      {
        question: 'Does pooling mean buying a scheduled airline ticket?',
        answer:
          'This enquiry concerns a private charter arrangement. It does not issue a scheduled airline ticket or guarantee a particular seat price.',
      },
      {
        question: 'What if another group withdraws?',
        answer:
          'The effect depends on the terms of the specific arrangement. Review the withdrawal, cancellation and cost-sharing conditions before making a commitment.\n\nFlights are operated by authorised air operators. A concierge enquiry is not a booking.',
      },
    ],
    seoTitle: 'Private charter concierge and airline pooling • Purple Spider',
    faqTitle: 'Frequently asked questions',
    faqAnchor: 'faqs',
    faqActions: [
      {
        label: 'Describe your journey',
        href: '/contact?type=aviation',
      },
    ],
  },
  {
    path: '/rice-mill',
    label: 'Rice Mill',
    title: 'From a farmer’s harvest to a buyer’s order',
    description:
      'Connect with Purple Spider about Nigerian paddy harvests, rice milling requirements, bag sizes, distribution and institutional supply.',
    eyebrow: 'Rice mill factory & agribusiness',
    intro:
      'A farming cooperative knows when its harvest is due. A wholesaler knows which bag sizes move fastest. A school kitchen knows how much rice it uses each term. Our rice mill factory project brings those three perspectives into the same production and supply discussion.',
    sections: [
      {
        title: 'How the supply chain fits together',
        text: '',
        items: [
          {
            title: 'Paddy sourcing',
            text: 'Location, variety, harvest timing and available volume help clarify what growers can supply. A cooperative can submit one aggregated enquiry and identify the collection points involved.',
          },
          {
            title: 'Milling requirements',
            text: 'The qualities buyers look for in finished rice influence the milling discussion. Grain type, the acceptable proportion of broken grains and the preferred finish help define the order.',
          },
          {
            title: 'Packaging and distribution',
            text: 'A wholesaler buying for several outlets may need more than one bag size. A catering team may prefer larger packs delivered on specific days. Packaging, delivery schedules and receiving arrangements belong in the first conversation.',
          },
        ],
      },
      {
        title: 'Who we work with',
        text: 'Farmers and aggregators can tell us what is available. Distributors and retailers can describe what sells. Procurement teams can set out the specifications they use to compare suppliers.',
        actions: [
          {
            label: 'Discuss paddy supply',
            href: '/contact?type=paddy',
          },
          {
            label: 'Enquire about bulk rice',
            href: '/contact?type=rice-buyer',
          },
          {
            label: 'Discuss institutional supply',
            href: '/contact?type=institutional',
          },
        ],
      },
      {
        title: 'Beyond the mill',
        text: 'Our agricultural scope also covers mechanised and mixed farming, animal production, poultry, aquaculture, farm inputs, fertilisers and trade in agricultural produce.',
        actions: [
          {
            label: 'Introduce an agricultural partnership',
            href: '/contact?type=partnership',
          },
        ],
      },
      {
        id: 'trade',
        title: 'Put the right details in your rice enquiry',
        text: 'An offer of paddy and a request for finished rice describe different products. Choose the form that matches your side of the transaction and use tonnes for the total quantity.',
      },
      {
        title: 'For farmers, cooperatives and aggregators',
        text: 'Tell us the production area, rice variety, harvest month and quantity. Separate paddy ready for collection from an estimate for a later harvest. If you represent several growers, state whether the stock is gathered at one location or held at several collection points.',
        actions: [
          {
            label: 'Submit a paddy supply enquiry',
            href: '/contact?type=paddy',
          },
        ],
      },
      {
        title: 'For wholesalers and distributors',
        text: 'Describe your preferred grain quality, bag sizes, volume by pack size and destination. If you need regular deliveries, tell us how often you reorder and whether demand changes during the year.',
        actions: [
          {
            label: 'Send a buyer enquiry',
            href: '/contact?type=rice-buyer',
          },
        ],
      },
      {
        title: 'For institutions and catering teams',
        text: 'Tell us the quantity per delivery, purchasing cycle, receiving hours and any quality or procurement requirements. A termly requirement split into monthly deliveries is different from one delivery at the start of term.',
        actions: [
          {
            label: 'Discuss a delivery schedule',
            href: '/contact?type=institutional',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I request a price before I know the exact quantity?',
        answer:
          'Yes. Give an estimated range, the delivery area and your preferred pack size. Final terms depend on the agreed specification and availability.',
      },
      {
        question: 'Can I ask about samples or quality documentation?',
        answer:
          'Include the sample size or document you require and the reason for the request. Availability needs confirmation for the relevant product.',
      },
      {
        question: 'Does an enquiry secure stock or guarantee purchase?',
        answer:
          'No. Quantities, specifications, price, acceptance and delivery terms require separate agreement.',
      },
    ],
    seoTitle: 'Rice milling, paddy supply and bulk rice • Purple Spider',
    faqTitle: 'Common questions',
  },
  {
    path: '/businesses',
    label: 'Our Businesses',
    title: 'The businesses behind our projects',
    description:
      'Explore Purple Spider’s work in energy, aviation, agribusiness, minerals, construction, property, manufacturing, logistics and partnerships.',
    eyebrow: 'Our businesses',
    intro:
      'A depot needs a suitable site and road access. An estate needs power long after the last building is complete. Rice must reach a buyer in the right pack and at the right time. These connections shape how we approach our work across industries.',
    sections: [
      {
        title: 'Start with our four current projects',
        text: '',
        actions: [
          {
            label: 'Fleet refuelling',
            href: '/energy/fleets',
          },
          {
            label: 'Estate electricity',
            href: '/energy/estates',
          },
          {
            label: 'Airline pooling and concierge',
            href: '/aviation-concierge',
          },
          {
            label: 'Rice mill factory',
            href: '/rice-mill',
          },
        ],
      },
      {
        title: 'Oil, gas and energy services',
        text: 'CNG for transport and electricity leads our energy work. Our broader scope includes upstream and downstream oil and gas services, refining, petroleum marketing, fuels, lubricants and gas products for domestic and industrial use.\n\nFor supply and equipment enquiries, identify the product, service area, expected volume and delivery arrangements. For engineering opportunities, describe the technical role you cover.',
        actions: [
          {
            label: 'Discuss energy services',
            href: '/contact?type=energy-partner',
          },
        ],
        id: 'energy',
      },
      {
        title: 'Solid minerals and mining',
        text: 'Our minerals portfolio covers prospecting, exploration, quarrying, extraction, processing and trade in minerals and metals. It also covers equipment and infrastructure for preparing materials for market.\n\nAn initial project summary should distinguish the location and mineral from any estimates of quantity or grade. Explain what work has been completed, what supporting records exist and which processing, equipment or market requirement remains open.',
        actions: [
          {
            label: 'Discuss a minerals project',
            href: '/contact?type=partnership&sector=minerals',
          },
        ],
        id: 'mining',
      },
      {
        title: 'Construction, infrastructure and equipment',
        text: 'Our work spans planning, design, construction, rehabilitation and maintenance. The scope includes buildings, roads, bridges, rail, manufacturing facilities, power plants, communications infrastructure, drainage, sewage works and heavy equipment leasing.',
        actions: [
          {
            label: 'Introduce an infrastructure project',
            href: '/contact?type=partnership&sector=construction',
          },
        ],
        id: 'construction',
      },
      {
        id: 'sectors',
        title: 'From property development to market access',
        text: '',
      },
      {
        title: 'Real estate and facilities management',
        text: 'Our property work covers land acquisition, housing development, estate agency, leasing and facilities management. We consider how residents use a development after construction, including who manages communal services, access and maintenance.\n\nFor a property partnership, tell us where the site is, its present use, the development stage and your role. For an occupied community whose immediate concern is electricity, use our estate energy form.',
        actions: [
          {
            label: 'Discuss a property project',
            href: '/contact?type=partnership&sector=property',
          },
          {
            label: 'Discuss estate electricity',
            href: '/contact?type=estate',
          },
        ],
        id: 'property',
      },
      {
        title: 'Manufacturing, packaging and trade',
        text: 'Our scope includes industrial production, preservation, packaging, import, export and distribution of raw materials and finished goods. It covers agricultural products, beverages and building materials.\n\nFor a manufacturing or supply enquiry, specify the product, the required finish, unit size, order quantity and destination. Explain whether you supply raw materials, process goods or purchase finished products.',
        actions: [
          {
            label: 'Discuss manufacturing or trade',
            href: '/contact?type=partnership&sector=trade',
          },
        ],
        id: 'manufacturing',
      },
      {
        title: 'Road transport and logistics',
        text: 'Our road transport activities cover passenger services and the carriage of goods and mail by land. Our focus includes links between production centres, warehouses, distribution points and customers.\n\nDescribe the origin, destination, frequency and any loading or receiving restrictions. For a recurring movement, include the typical volume and peak periods.',
        actions: [
          {
            label: 'Discuss a road transport requirement',
            href: '/contact?type=partnership&sector=logistics',
          },
        ],
        id: 'logistics',
      },
      {
        title: 'Strategic investment and joint ventures',
        text: 'We assess commercial opportunities through the needs of the customer, the strengths of the participants and the responsibilities of each party. We consider market information, sales strategy and the resources required to reach buyers.',
        actions: [
          {
            label: 'Introduce a joint venture',
            href: '/contact?type=partnership&sector=ventures',
          },
        ],
        id: 'investment',
      },
    ],
    seoTitle: 'Business divisions • Purple Spider Conglomerate',
  },
  {
    path: '/about',
    label: 'About',
    title: 'We start with the people who use what we build',
    description:
      'Meet the company behind Purple Spider Conglomerate and learn how our work connects transport, estate energy, agriculture and trade.',
    eyebrow: 'About Purple Spider Conglomerate',
    intro:
      'A fleet manager knows where a detour costs time. Residents know which services fail first when power is interrupted. A farmer knows when the harvest is ready. Those details tell us where a project can make a difference.',
    sections: [
      {
        title: 'Who we are',
        text: 'Purple Spider Conglomerate is the public-facing name of Purple Spider Company Limited, a Nigerian private company limited by shares. Our work spans energy, mobility, agriculture, industry and trade.\n\nOur priorities are CNG for fleet refuelling and electricity for residential estates. Alongside these energy projects, our aviation concierge focuses on private charter coordination and our rice mill factory project connects local production with commercial demand.',
      },
      {
        title: 'Our mission',
        text: 'We bring operators, communities, producers and technical partners together to improve access to energy, transport and food markets.',
      },
      {
        title: 'Our vision',
        text: 'A Nigeria where transport operators can refuel along their routes, residents can depend on shared services and farmers can plan their harvests around reliable markets.',
      },
      {
        title: 'How we work',
        text: '',
        items: [
          {
            title: 'Begin with demand',
            text: 'We ask who needs the service, how frequently they use it and what an interruption costs them.',
          },
          {
            title: 'Make responsibilities clear',
            text: 'Supply, construction, operation and maintenance can involve different parties. We identify the contribution each participant brings and where decisions sit.',
          },
          {
            title: 'Keep decisions accountable',
            text: 'Our Articles of Association set out how directors make and document decisions, delegate responsibilities and handle conflicts of interest.',
            actions: [
              {
                label: 'See our current projects',
                href: '/projects',
              },
              {
                label: 'Meet our business divisions',
                href: '/businesses',
              },
            ],
          },
        ],
      },
    ],
    seoTitle: 'About Purple Spider Company Limited • Nigeria',
  },
  {
    path: '/partnerships',
    label: 'Partnerships',
    title: 'What can we do together?',
    description:
      'Introduce a CNG site, technical capability, rice supply opportunity, aviation partnership or joint venture in Nigeria.',
    eyebrow: 'Partnerships',
    intro:
      'You might have a depot near a busy route, an estate with recurring power interruptions or a cooperative preparing for harvest. Tell us what you already have, who needs the service and which part you want Purple Spider to take on.',
    form: 'partnership',
    sections: [
      {
        title: 'Choose the right conversation',
        text: '',
        items: [
          {
            title: 'Energy and infrastructure',
            text: 'We welcome site owners, gas suppliers, equipment providers and engineering teams. Share your location, area of expertise, available resources and the operational responsibility you want to take on.',
            actions: [
              {
                label: 'Introduce a fleet or estate energy partnership',
                href: '/contact?type=energy-partner',
              },
            ],
          },
          {
            title: 'Agriculture and food distribution',
            text: 'Growers, aggregators, packaging suppliers and distributors can introduce a supply area, processing requirement or buyer network. Include the product, season, expected volume and market.',
            actions: [
              {
                label: 'Discuss an agribusiness partnership',
                href: '/contact?type=partnership&sector=agriculture',
              },
            ],
          },
          {
            title: 'Aviation and travel coordination',
            text: 'Authorised air operators and corporate travel coordinators can identify the markets they serve and the kind of requests they handle. Traveller enquiries belong in the separate concierge form.',
            actions: [
              {
                label: 'Introduce an aviation business',
                href: '/contact?type=partnership&sector=aviation',
              },
            ],
          },
        ],
      },
      {
        title: 'What makes a useful joint venture introduction?',
        text: 'Describe the customer, the need and the location. Distinguish work already completed from the next decision. Explain who controls the resources involved, what your organisation contributes and the specific support you seek.\n\nFor example, an association of transport operators can describe the number of vehicles on a shared route, identify a possible location and ask to discuss demand with our energy team.\n\nA short, non-confidential summary is enough. Please keep title documents, banking information and proprietary technical files out of the public form.',
        actions: [
          {
            label: 'Send a commercial proposal',
            href: '/contact?type=partnership',
          },
        ],
      },
    ],
    seoTitle: 'Partner with Purple Spider • Commercial and technical projects',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Tell us what you need',
    description:
      'Choose the team for fleet CNG, estate electricity, private charter, paddy supply, rice purchases, partnerships or general support.',
    eyebrow: 'Start a conversation',
    intro:
      'Start with the project closest to your enquiry. If you are unsure which team to contact, choose General enquiry and describe the decision you are trying to make.',
    sections: [
      {
        title: 'Energy',
        text: '',
        items: [
          {
            title: 'Fleet refuelling',
            text: 'Tell us where your vehicles stop and the days or hours when demand is highest.',
            actions: [
              {
                label: 'Fleet refuelling',
                href: '/contact?type=fleet#enquiry',
              },
            ],
          },
          {
            title: 'Estate electricity',
            text: 'Tell us which homes and facilities need power and when the need is greatest.',
            actions: [
              {
                label: 'Estate electricity',
                href: '/contact?type=estate#enquiry',
              },
            ],
          },
          {
            title: 'Energy partnerships',
            text: 'Introduce a site, gas supply arrangement, equipment range or technical service.',
            actions: [
              {
                label: 'Energy partnerships',
                href: '/contact?type=energy-partner#enquiry',
              },
            ],
          },
        ],
      },
      {
        title: 'Travel and rice',
        text: '',
        items: [
          {
            title: 'Private charter concierge',
            text: 'Describe your route and dates. You decide whether to consider a shared charter.',
            actions: [
              {
                label: 'Private charter concierge',
                href: '/contact?type=aviation#enquiry',
              },
            ],
          },
          {
            title: 'Paddy supply',
            text: 'Share your harvest location, timing and expected quantity.',
            actions: [
              {
                label: 'Paddy supply',
                href: '/contact?type=paddy#enquiry',
              },
            ],
          },
          {
            title: 'Bulk rice purchases',
            text: 'Describe the grain, packaging, delivery area and volume.',
            actions: [
              {
                label: 'Bulk rice purchases',
                href: '/contact?type=rice-buyer#enquiry',
              },
            ],
          },
          {
            title: 'Institutional orders',
            text: 'Include purchasing cycles, receiving hours and quality requirements.',
            actions: [
              {
                label: 'Institutional orders',
                href: '/contact?type=institutional#enquiry',
              },
            ],
          },
        ],
      },
      {
        title: 'Business and general enquiries',
        text: 'Please do not include passwords, banking details, passport numbers or identity documents.',
        items: [
          {
            title: 'Commercial partnerships',
            text: 'Identify the project and the role you want each party to play.',
            actions: [
              {
                label: 'Commercial partnerships',
                href: '/contact?type=partnership#enquiry',
              },
            ],
          },
          {
            title: 'General enquiry',
            text: 'For an existing enquiry, include the reference in your message. For privacy requests, use the subject “Privacy request”.',
            actions: [
              {
                label: 'General enquiry',
                href: '/contact?type=general#enquiry',
              },
            ],
          },
        ],
      },
    ],
    form: 'general',
    seoTitle: 'Contact Purple Spider • Project and business enquiries',
  },
  {
    path: '/privacy',
    label: 'Privacy',
    title: 'Your enquiry. Handled with care.',
    description:
      'How Purple Spider handles enquiry details, protects access and receives privacy requests.',
    eyebrow: 'Privacy notice',
    intro:
      'Purple Spider Company Limited handles the personal information you share through this website to review your enquiry and communicate with you about it.',
    sections: [
      {
        title: 'What we collect',
        text: 'We collect your name, email, enquiry category, message, privacy acknowledgement and any optional contact or project details you provide. We record a reference, submission time and the page used. Do not send identity documents, financial account details or sensitive personal information.',
      },
      {
        title: 'How we use your information',
        text: 'We use enquiry details to understand your request, assess relevant project needs, communicate with you and maintain an enquiry record. Submitting an enquiry does not subscribe you to marketing or make a booking.',
      },
      {
        title: 'Storage and access',
        text: 'Enquiries are stored in Appwrite and accessed by authorised company staff through restricted administration tools. Our website hosting infrastructure processes requests to deliver the site. We do not publish enquiries or provide public access to the enquiry database.',
      },
      {
        title: 'Security and website data',
        text: 'The website uses a short-lived pseudonymous network identifier to limit automated submissions. Raw IP addresses are not stored with enquiries. Our application does not use advertising analytics, persistent form storage or tracking cookies. Hosting providers may process network information in operational logs.',
      },
      {
        title: 'Retention and deletion',
        text: 'Enquiry records are kept only for as long as needed to handle the request and meet applicable obligations. Authorised staff review records for deletion. You can ask about the retention of your enquiry or request deletion through the contact form. Short-lived abuse-prevention records are removed by a scheduled cleanup process.',
      },
      {
        title: 'Your choices and requests',
        text: 'Use the general enquiry form with the subject “Privacy request” to ask to access, correct or delete your details, object to processing or raise a concern. Include your enquiry reference if you have it. We may need to verify that the request comes from you; do not send identity documents through this form.',
        actions: [
          {
            label: 'Make a privacy request',
            href: '/contact?type=general',
          },
        ],
      },
      {
        title: 'Changes to this notice',
        text: 'The notice version is recorded with each enquiry. Review this page when submitting new information. Optional project details are your choice; name, email, a meaningful request and acknowledgement are needed to submit an enquiry.',
      },
    ],
  },
];
export const partnershipSectors = [
  'energy',
  'mining',
  'minerals',
  'construction',
  'property',
  'manufacturing',
  'trade',
  'logistics',
  'investment',
  'ventures',
  'agriculture',
  'aviation',
] as const;
export const allowedPaths = pages.map((p) => p.path);
export const navigation = pages
  .filter((p) => !['/energy'].includes(p.path))
  .map((p) => ({ label: p.label, href: p.path }));
