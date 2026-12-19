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
    'Purple Spider Conglomerate is advancing two compressed natural gas (CNG) projects in Nigeria. One focuses on refuelling commercial fleets along their routes. The other focuses on electricity for homes and shared facilities in residential estates.',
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
  title: string;
  text: string;
  items?: { title: string; text: string }[];
  actions?: Action[];
};
export type PageContent = {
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
    type: 'fleet' as const,
    summary:
      'For fleet operators, the location of a refuelling stop matters as much as the fuel itself. Our CNG project focuses on the depots, routes and operating schedules of buses, trucks and delivery vehicles.',
  },
  {
    title: 'Energy for estates',
    division: 'Purple Spider Energy',
    audience: 'Developers · Estate managers · Residents',
    href: '/energy/estates',
    type: 'estate' as const,
    summary:
      'Our estate energy project brings CNG into the conversation about how residential communities power their homes, pump water, light their streets and run shared facilities.',
  },
  {
    title: 'Airline pooling & private charter concierge',
    division: 'Aviation concierge',
    audience: 'Individuals · Business teams · Delegations',
    href: '/aviation-concierge',
    type: 'aviation' as const,
    summary:
      'Tell us where your group is travelling and whether you are open to sharing a charter. Our aviation concierge project coordinates compatible travel enquiries.',
  },
  {
    title: 'Rice mill factory',
    division: 'Agribusiness',
    audience: 'Growers · Bulk buyers · Institutions',
    href: '/rice-mill',
    type: 'paddy' as const,
    summary:
      'Connect with our agribusiness team about paddy supply, bulk rice purchases or institutional orders. Our work connects growers, processors and buyers.',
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
    title: site.headline,
    description: site.description,
    eyebrow: 'Purple Spider Energy • Flagship CNG project',
    intro: site.description,
    sections: [],
  },
  {
    path: '/projects',
    label: 'Current Projects',
    title: 'Four projects in focus.',
    description:
      'Discover our current CNG, estate energy, aviation concierge and rice mill projects in Nigeria.',
    eyebrow: site.phase,
    intro:
      'Two energy applications. Two connected industries. Our current projects start with the daily needs of the people who use them.',
    sections: [],
  },
  {
    path: '/energy',
    label: 'Purple Spider Energy',
    title: 'CNG for transport and residential power.',
    description:
      'Explore CNG for fleet refuelling and electricity for residential estates with Purple Spider Energy.',
    eyebrow: 'Purple Spider Energy',
    intro:
      'The same fuel serves two distinct needs. A transport company needs refuelling points that fit its timetable. A residential estate needs electricity at the times its residents and shared facilities use it most. Our CNG work starts with those daily patterns.',
    sections: [
      {
        title: 'Two applications. One practical starting point.',
        text: 'Vehicle refuelling supplies fuel to suitable vehicles. Estate energy uses gas for electricity generation; on-site generation is a design option for shared services, homes or both.',
        items: [
          {
            title: 'For fleet operators',
            text: 'Share the routes your vehicles cover and where they stop.',
          },
          {
            title: 'For estate managers',
            text: 'Tell us which buildings and services need power and when demand peaks.',
          },
        ],
      },
      {
        title: 'For technical partners',
        text: 'We welcome gas suppliers, equipment providers, engineers and site owners working in either area.',
        actions: [
          {
            label: 'Discuss an energy partnership',
            href: enquire('energy-partner'),
          },
        ],
      },
    ],
  },
  {
    path: '/energy/fleets',
    label: 'Fleet CNG',
    title: 'Refuelling that fits the route.',
    description:
      'Discuss CNG refuelling for bus, delivery, logistics and corporate fleets in Nigeria.',
    eyebrow: 'Purple Spider Energy / Fleet CNG',
    intro:
      'A bus depot fills up at the end of a shift. A long-haul truck stops along a freight corridor. A delivery fleet returns to base between rounds. Each pattern calls for a different approach to refuelling.',
    form: 'fleet',
    sections: [
      {
        title: 'Built around the working day.',
        text: 'Our fleet CNG project focuses on the needs of transport companies, logistics operators, corporate fleets and passenger services. We look at three practical questions.',
        items: [
          {
            title: 'Where do vehicles stop?',
            text: 'Routes, depots and regular stops identify locations worth assessing.',
          },
          {
            title: 'How much demand is there?',
            text: 'Vehicle types, fleet size, fuel use and daily movements help establish demand.',
          },
          {
            title: 'What fits the operation?',
            text: 'Access, turnaround times, vehicle suitability and distance from the route shape the choice of location.',
          },
        ],
        actions: [
          { label: 'Submit a site for assessment', href: enquire('fleet') },
        ],
      },
    ],
    faqs: [
      {
        question: 'What information do I need?',
        answer:
          'Start with your main route, vehicle types and approximate fleet size. You can share detailed fuel records later.',
      },
      {
        question: 'Is my depot suitable?',
        answer:
          'Tell us its location, available access and typical vehicle movements. Suitability depends on a site assessment.',
      },
      {
        question: 'How do I compare costs?',
        answer:
          'Compare fuel use and mileage, any conversion requirements, distance to the refuelling point and time away from service.',
      },
    ],
  },
  {
    path: '/energy/estates',
    label: 'Estate Energy',
    title: 'Power for homes and shared facilities.',
    description:
      'Discuss CNG-powered generation for homes and shared facilities in new and occupied residential estates.',
    eyebrow: 'Purple Spider Energy / Estate Energy',
    intro:
      'Water pumps often start before the morning rush. Street lighting comes on at dusk. Homes draw more power as residents return in the evening. Our estate energy project focuses on how CNG-powered generation can meet these different demands.',
    form: 'estate',
    sections: [
      {
        title: 'A community’s needs, considered together.',
        text: 'We work on energy requirements for new developments and occupied estates. The project covers the needs of property developers, facilities managers, estate owners and residents’ associations.',
        items: [
          {
            title: 'Shared facilities',
            text: 'Water supply, security posts, street lighting, common areas and estate offices.',
          },
          {
            title: 'Residential power',
            text: 'Electricity for homes and apartment blocks through a central system where suitable.',
          },
          {
            title: 'Energy planning',
            text: 'Existing infrastructure, gas supply, peak demand and the hours each service needs power guide the assessment.',
          },
        ],
        actions: [
          { label: 'Introduce an estate project', href: enquire('estate') },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can we start with shared services?',
        answer:
          'Yes. You can submit an enquiry covering only communal facilities.',
      },
      {
        question: 'Can we discuss an estate under construction?',
        answer:
          'Yes. Include the development stage, projected number of homes and planned facilities.',
      },
      {
        question: 'What determines the cost?',
        answer:
          'Demand, operating hours, equipment, existing infrastructure and gas supply vary by site. Share your monthly consumption in kWh and peak demand in kW if you have them.',
      },
      {
        question: 'How do I enquire about a specific estate?',
        answer:
          'Share its name, city or state, the services that need electricity and hours of use. You do not need technical measurements to start; feasibility requires a site-specific review.',
      },
    ],
  },
  {
    path: '/aviation-concierge',
    label: 'Aviation Concierge',
    title: 'Share the charter. Keep the journey personal.',
    description:
      'Private charter and airline pooling enquiries for individuals, business teams and delegations.',
    eyebrow: 'Airline pooling & private charter concierge',
    intro:
      'Two executive teams are attending the same meeting in another city. Their departure times overlap. Instead of each group enquiring separately about a whole aircraft, they can ask about sharing a private charter.',
    form: 'aviation',
    sections: [
      {
        title: 'The journey begins with a conversation.',
        text: 'Our aviation concierge project focuses on travel coordination for individuals, business teams and delegations. Airline pooling brings together compatible travel requests so participants can consider sharing charter costs.',
        items: [
          {
            title: 'Tell us your itinerary.',
            text: 'Include your departure city, destination, dates, group size and return requirements.',
          },
          {
            title: 'Choose your preference.',
            text: 'Keep your request private or explicitly indicate that you are open to sharing.',
          },
          {
            title: 'Consider the arrangement.',
            text: 'Before committing, review the operator, itinerary, estimated cost per traveller and withdrawal terms for any available option.',
          },
        ],
      },
    ],
  },
  {
    path: '/rice-mill',
    label: 'Rice Mill',
    title: 'From a farmer’s harvest to a buyer’s order.',
    description:
      'Paddy sourcing, milling requirements, packaging and rice supply enquiries for growers, bulk buyers and institutions.',
    eyebrow: 'Rice mill factory & agribusiness',
    intro:
      'Our rice mill factory project connects Nigerian paddy production with demand for locally milled rice. Our work covers paddy sourcing, milling requirements, quality, packaging and distribution. A grower’s harvest schedule and a buyer’s order both shape how we plan supply.',
    sections: [
      {
        title: 'Growers and cooperatives',
        text: 'Tell us where you grow, the variety you cultivate, your harvest month and the quantity of paddy you have available. Cooperatives can submit their combined volume.',
        actions: [{ label: 'Discuss paddy supply', href: enquire('paddy') }],
      },
      {
        title: 'Wholesalers and distributors',
        text: 'Share the grain quality and bag sizes your customers prefer, the volume you need and the delivery destination. Indicate whether you buy once or on a regular schedule.',
        actions: [
          { label: 'Send a bulk rice enquiry', href: enquire('rice-buyer') },
        ],
      },
      {
        title: 'Schools, hotels, caterers and institutional buyers',
        text: 'Tell us your purchasing requirements, delivery windows and expected volume in tonnes.',
        actions: [
          {
            label: 'Discuss institutional supply',
            href: enquire('institutional'),
          },
        ],
      },
      {
        title: 'Connected to the wider agricultural economy.',
        text: 'Our wider agribusiness work covers mechanised and mixed farming, livestock, poultry, aquaculture, agricultural inputs, fertilisers, milling and trade in farm produce.',
      },
    ],
  },
  {
    path: '/businesses',
    label: 'Our Businesses',
    title: 'The industries behind our projects.',
    description:
      'Explore Purple Spider’s energy, aviation, agribusiness and seven wider business areas.',
    eyebrow: 'Our businesses',
    intro:
      'Our four current projects connect energy, mobility and agribusiness. Our wider business areas bring together the capabilities and commercial relationships these projects need.',
    sections: sectors.map((s) => ({
      title: s.title,
      text: s.text,
      actions: [
        {
          label: 'Discuss a partnership in this sector',
          href: enquire('partnership', s.slug),
        },
      ],
    })),
  },
  {
    path: '/about',
    label: 'About',
    title: 'Connected by purpose.',
    description:
      'Learn about Purple Spider Company Limited, the Nigerian company behind Purple Spider Conglomerate.',
    eyebrow: 'About Purple Spider Conglomerate',
    intro:
      'Purple Spider Conglomerate is the public-facing name of Purple Spider Company Limited, a Nigerian private company limited by shares. Our work spans energy, mobility, agribusiness, industry and trade. CNG for fleet refuelling and energy for residential estates are at the centre of our business.',
    sections: [
      {
        title: 'Our work today',
        text: 'Our current projects also include airline pooling and private charter concierge services, and a rice mill factory connecting agricultural production with buyers. Purple Spider Energy is our energy business division.',
      },
      {
        title: 'Our mission',
        text: 'We bring operators, communities, producers and technical partners together to improve access to energy, transport and food markets.',
      },
      {
        title: 'Our vision',
        text: 'A Nigeria where fleets can refuel along their routes, residential communities have dependable electricity and farmers have reliable markets for their harvests.',
      },
      {
        title: 'How we work',
        text: 'We begin with the people who use each service. We consider demand, identify the resources a project requires and clarify the responsibilities of each participant. Our Articles of Association set out how directors make and record decisions, delegate responsibilities and handle conflicts of interest.',
        actions: [
          { label: 'See our current projects', href: '/projects' },
          { label: 'Meet our business divisions', href: '/businesses' },
          { label: 'Partner with us', href: '/partnerships' },
        ],
      },
    ],
  },
  {
    path: '/partnerships',
    label: 'Partnerships',
    title: 'Where does your expertise fit?',
    description:
      'Introduce an energy, industrial or commercial partnership to Purple Spider Conglomerate.',
    eyebrow: 'Partnerships',
    intro:
      'We welcome project enquiries from fleet operators, estate developers, residents’ associations, gas suppliers, equipment providers, engineers, authorised aviation operators, farmers, distributors and commercial partners.',
    form: 'partnership',
    sections: [
      {
        title: 'Bring your perspective.',
        text: 'Tell us where you work, the need you address, the resources you bring and what you want to accomplish with Purple Spider.',
        actions: [
          {
            label: 'Partner on fleet CNG',
            href: `${enquire('energy-partner')}&focus=fleet`,
          },
          {
            label: 'Partner on estate energy',
            href: `${enquire('energy-partner')}&focus=estate`,
          },
          { label: 'Submit a commercial proposal', href: '#enquiry' },
        ],
      },
    ],
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Talk to the right team.',
    description:
      'Contact Purple Spider about fleet CNG, estate energy, aviation, rice supply or a commercial partnership.',
    eyebrow: 'Start a conversation',
    intro:
      'Choose the project or business area you want to discuss. Share the details you know today. You can start an enquiry without technical measurements.',
    sections: [],
    form: 'general',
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
          { label: 'Make a privacy request', href: enquire('general') },
        ],
      },
      {
        title: 'Changes to this notice',
        text: 'The notice version is recorded with each enquiry. Review this page when submitting new information. Optional project details are your choice; name, email, a meaningful request and acknowledgement are needed to submit an enquiry.',
      },
    ],
  },
];
export const allowedPaths = pages.map((p) => p.path);
export const navigation = pages
  .filter((p) => !['/energy'].includes(p.path))
  .map((p) => ({ label: p.label, href: p.path }));
