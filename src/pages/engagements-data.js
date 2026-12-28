import brandTeamImg from '../assets/work/offer-brand-team.webp';
import partnershipImg from '../assets/work/card-inbox-health.webp';

/**
 * Engagements page content.
 *
 * Two offers since 2026-12-28 (Paul): Brand Team, $50,000 for four weeks, and
 * Integrated Partnership, whose scope and investment are set with each client.
 * The earlier Goals / Sprints / Partnerships version, with its prices and FAQs,
 * is in _archive/ThreeEngagements.
 *
 * The offer copy is from Paul's Dec 2026 prototype and is a DRAFT FOR COMMERCIAL
 * REVIEW. Do not add a number of deliverables, revision rounds or any other scope
 * commitment here without his say-so. Services and "why" copy is Figma's
 * (1161:1166 / 1863:1542), unchanged.
 */

// FIGMA 1863:1542 (390 mobile frame). Paul, 2026-10-21: the mobile frame's
// shorter copy is the page's copy at every width.
export const hero = {
  headline: 'You’ve outgrown DIY',
  lede: 'Senior creative support for the moments your business needs to show up stronger.',
};

export const engagementTypes = {
  headline: 'Two ways to put experience to work',
  cards: [
    {
      id: 'brand-team',
      title: 'Brand Team',
      price: '$50,000 / 4 weeks',
      cta: 'Check availability',
      lede:
        'Four weeks to identify where your business is being undervalued, change how the ' +
        'market sees you, and equip your marketing team to capitalize on it.',
      items: [
        {
          title: 'Positioning and messaging',
          body:
            'Identify what customers value, where competitors look similar and the proof ' +
            'that makes your advantage clear.',
        },
        {
          title: 'Brand identity and creative direction',
          body:
            'Build a new identity or work within existing standards. Create a clear visual ' +
            'direction and reusable design components.',
        },
        {
          title: 'Marketing tools and applications',
          body:
            'Put your positioning and visual direction to work in the places that matter most ' +
            'to your business. We’ll agree on the applications together before the engagement begins.',
        },
        {
          title: 'Tools your team can use',
          body:
            'Take the editable files, practical guidance and a working session with your team ' +
            'into whatever comes next.',
        },
      ],
      stepsTitle: 'How it works',
      steps: [
        { title: 'Week 1', body: 'Identify where the opportunity is and why customers choose you.' },
        { title: 'Week 2', body: 'Set the direction for the story and identity.' },
        { title: 'Week 3', body: 'Bring the direction to life across the agreed priorities.' },
        { title: 'Week 4', body: 'Put the system to work with your team and hand over the files.' },
      ],
      media: { src: brandTeamImg, alt: 'Chief Seconds challenge coin on a coral boardroom table' },
      clients: [
        { label: 'Chief Seconds', href: '/work/chief-seconds' },
        { label: 'Wiggin(x)', href: '/work/wigginx' },
        { label: 'Realizeit', href: '/work/realizeit' },
      ],
    },
    {
      id: 'integrated-partnership',
      title: 'Integrated Partnership',
      price: 'Ongoing engagement',
      cta: 'Start a conversation',
      lede:
        'An ongoing creative partnership that brings executive-level thinking and hands-on ' +
        'design into the everyday workings of your business. Scope and monthly investment ' +
        'are shaped around your priorities.',
      items: [
        {
          title: 'Creative leadership',
          body: 'Senior judgment on the decisions and initiatives that shape how your business shows up.',
        },
        {
          title: 'Brand stewardship',
          body: 'Keep the system cohesive as your business, teams and channels evolve.',
        },
        {
          title: 'Hands-on design',
          body: 'Turn emerging priorities into considered work across the places that matter.',
        },
        {
          title: 'Team enablement',
          body: 'Help your people, partners and technology work from a shared understanding.',
        },
      ],
      media: { src: partnershipImg, alt: 'Inbox Health outdoor banner on a city building' },
      clients: [
        { label: 'WEX', href: '#' },
        { label: 'Inbox Health', href: '/work/inbox-health' },
      ],
    },
  ],
};

export const services = {
  heading: 'Services we offer',   // FIGMA 1863:1828
  // FIGMA 1863:1830–1931. Each service is now one sentence that folds the old
  // five-item list into it.
  cards: [
    {
      title: 'Brand Identity',
      description:
        'Build a distinctive brand foundation — strategy, visual identity, AI-ready ' +
        'standards and toolkits — that makes your business easier to understand and believe in.',
    },
    {
      title: 'Creative Systems',
      description:
        'Smarter ways to create and scale work — AI-enabled workflows, briefing systems, ' +
        'asset libraries, prompt libraries and workflow automation.',
    },
    {
      title: 'Imagery & Content',
      description:
        'A distinctive visual world your team can actually use — bespoke AI image ' +
        'libraries, branded photography systems, social content and image-generation guidelines.',
    },
    {
      title: 'Marketing Communications',
      description:
        'Business objectives turned into ideas people remember and act on — launches, ' +
        'sales presentations, thought leadership, digital and social campaigns.',
    },
    {
      title: 'Digital Experiences',
      description:
        'Websites and digital products that make your business easier to trust and ' +
        'choose — redesigns, design systems, UX/UI, prototypes and SEO-ready content structure.',
    },
    {
      title: 'Creative Leadership',
      description:
        'Experienced creative thinking closer to the decisions that matter — fractional ' +
        'creative direction, brand audits, team support, AI creative strategy and emerging ' +
        'tech evaluation.',
    },
  ],
};

export const whyClients = {
  // FIGMA 1863:1946–1962 (390 frame) — the working headline is now Figma's own.
  heading: 'Why teams choose an agency of one',
  reasons: [
    {
      title: 'Collaborative expertise',
      body:
        'Over 20 years working with mid-market companies, startups, and enterprise ' +
        'organizations — creating brands that stand out and drive results.',
    },
    {
      title: 'Tailored solutions',
      body:
        'We customize our approach to your stage — whether you’re building a foundation ' +
        'or unifying an established identity.',
    },
    {
      title: 'Speed-to-market',
      body:
        'High-quality creative work without the rigidity of a traditional agency or the ' +
        'overhead of a full-time hire.',
    },
  ],
};


/**
 * Engagements FAQ, in the studio's "we" voice. The cost, coverage and
 * partnership answers were rewritten 2026-12-28 for the two-offer model; the AI
 * answer is Paul's from October. DRAFT FOR COMMERCIAL REVIEW, like the cards.
 */
export const engagementFaqs = [
  {
    id: 'eng-faq-cost',
    question: 'How much does it cost to work with you?',
    answer:
      'Brand Team is $50,000 for four weeks. An Integrated Partnership is ongoing, and its ' +
      'scope and monthly investment are shaped around your priorities. Tell us what you’re ' +
      'working on and we’ll point you to the right fit.',
  },
  {
    id: 'eng-faq-covers',
    question: 'What does the $50,000 cover?',
    answer:
      'Four weeks of positioning, messaging, visual identity and hands-on design. You get ' +
      'agreed marketing applications, editable files, practical guidance for your team and ' +
      'AI tools, and a working session to put it all to use. We define the scope and ' +
      'priorities together before the engagement begins.',
  },
  {
    id: 'eng-faq-1',
    question: 'What’s the difference between Brand Team and an Integrated Partnership?',
    answer:
      'Brand Team has a defined start and finish: four weeks to find your advantage, set the ' +
      'direction and hand your team the tools to build on it. An Integrated Partnership keeps ' +
      'going. We work alongside your team as priorities evolve, leading creative direction and ' +
      'designing the work itself. Not sure which fits? Let us know what you’re working on and ' +
      'we’ll tell you.',
  },
  {
    id: 'eng-faq-current-brand',
    question: 'Can we keep our current brand?',
    answer:
      'Yes. Bring your existing standards and your brand lead. We can focus on one product ' +
      'launch, market or business unit within those rules. Your lead signs off on what stays ' +
      'fixed and what partners can adapt.',
  },
  {
    id: 'eng-faq-2',
    question: 'Can you help our team use AI?',
    answer:
      'Yes, and it’s a big part of what we do. Sometimes that means building the ' +
      'systems (a bespoke image-generation library, brand standards written as ' +
      'instructions AI tools can follow, automated production workflows). Other ' +
      'times it’s helping your team decide where AI belongs in how you create, ' +
      'and where it doesn’t. The goal is work that still looks like your company, ' +
      'made faster, rather than one more tool nobody ends up using. Happy to dive ' +
      'further into what that could look like for your team.',
  },
  {
    id: 'eng-faq-3',
    question: 'How do Integrated Partnership engagements work?',
    answer:
      'An Integrated Partnership, often called fractional creative direction, is ongoing ' +
      'creative support. We work alongside your team on a regular cadence, leading brand and ' +
      'creative direction, supporting your internal designers, and developing campaigns and ' +
      'initiatives through the year. Priorities evolve as the business does, so the work ' +
      'follows whatever matters most, without a full-time hire or an agency relationship to ' +
      'manage. Let us know if you’d like to talk it through.',
  },
];
