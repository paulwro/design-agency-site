/**
 * SEO / AEO metadata — one entry per route.
 *
 * WHAT LIVES WHERE
 *   index.html      Static defaults + the site-wide structured data (Organization,
 *                   Person, WebSite). Crawlers that do not run JavaScript still
 *                   get these.
 *   this file       Per-page title, description, Open Graph / Twitter text and
 *                   page-level structured data (WebPage, FAQPage, Service).
 *   Seo.jsx         Applies an entry to <head> whenever the route changes.
 *   public/         robots.txt (crawler policy) and llms.txt (a plain-text
 *                   briefing for AI answer engines).
 *
 * WRITING RULES (from the strategic handoff)
 *   · Voice: "we" is deliberate (Paul, Oct 2026) — a group effort, ambiguity accepted.
          Never "I" or "Paul" in visible copy; the name lives in titles and schema.
 *   · Sentence case, no trailing periods on headlines.
 *   · Client names stay OUT of metadata and structured data. (The one client name that appears in code is a
 *     visible testimonial attribution and an Engagements pill, both set in Figma by Paul.)
 *   · Titles are "What it is / Paul Wronski" (Oct 2026 SEO/AEO handoff); descriptions
 *     lead with the business stake. Search engines may rewrite either.
 *   · Prices are stated plainly; they are the facts an answer
 *     engine is most likely to be asked for.
 *
 * ROUTING
 *   The site uses real paths (/studio). vercel.json serves index.html for them
 *   and scripts/prerender.mjs writes a per-route copy with this file's
 *   title, description and canonical, and the page's full text, already in the
 *   HTML, so crawlers that do not run JavaScript still see them. PATH_ROUTING turns canonical and og:url
 *   on for every page.
 */
import { contactFaqs } from '../components/FaqSection/contact-faq-data';
import { homeFaqs } from '../components/FaqSection/home-faq-data';
import { studioFaqs } from '../components/FaqSection/studio-faq-data';
import { workFaqs } from '../components/FaqSection/work-faq-data';
import { howWeWork as studioCapabilities } from '../pages/studio-data';
import { engagementFaqs, engagementTypes, services as engagementServiceList } from '../pages/engagements-data';

export const PATH_ROUTING = true;

export const SITE = {
  url: 'https://paulwro.com',
  name: 'Paul Wronski',
  person: 'Paul Wronski',
  locale: 'en_US',
  twitterCard: 'summary_large_image',
  image: 'https://paulwro.com/og-image.png',   // 1200 x 630
  sameAs: ['https://www.linkedin.com/in/pwronski/', 'https://www.instagram.com/paulwronski/'],
};

const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

const webPage = (path, name, description, extra = {}) => ({
  '@type': 'WebPage',
  '@id': `${SITE.url}${path}#webpage`,
  url: `${SITE.url}${path}`,
  name,
  description,
  isPartOf: { '@id': `${SITE.url}/#website` },
  about: { '@id': `${SITE.url}/#studio` },
  inLanguage: 'en-US',
  ...extra,
});

/** The two offers. Integrated Partnership has no price: it is set per client. */
const engagementServices = () => [
  {
    name: 'Brand Team',
    description:
      'A four-week engagement covering positioning, messaging, visual identity and hands-on design, with the files and guidance a team needs to carry it forward.',
    price: 50000,
  },
  {
    name: 'Integrated Partnership',
    description:
      'Ongoing senior creative leadership and hands-on design integrated with your team, with continuity of creative judgment, context, and execution.',
  },
].map((s) => ({
  '@type': 'Service',
  name: s.name,
  description: s.description,
  serviceType: 'Creative direction',
  provider: { '@id': `${SITE.url}/#studio` },
  areaServed: 'Worldwide',
  ...(s.price
    ? { offers: { '@type': 'Offer', priceCurrency: 'USD', price: s.price } }
    : {}),
}));

export const ROUTE_SEO = {
  home: {
    path: '/',
    title: 'Brand Identity & Graphic Design Studio / Paul Wronski',
    description:
      "When your brand is underestimated, opportunities get harder to win. Paul Wronski brings senior creative expertise to branding, websites and business-critical design.",
    ogTitle: 'Make your business impossible to underestimate',
    graph: () => [
      webPage('/', 'Brand Identity & Graphic Design Studio / Paul Wronski',
        'Independent creative director for startups to enterprise, working as an agency of one.', {
          '@type': ['WebPage', 'CollectionPage'],
        }),
      faqPage(homeFaqs),
    ],
  },
  work: {
    path: '/work',
    title: 'Brand Identity & Graphic Design Portfolio / Paul Wronski',
    description:
      "See how brand identities, websites, campaigns and creative systems help businesses strengthen perception, communicate their value and prepare for what's next.",
    graph: () => [
      // Add a CreativeWork per project (name, image, alt, client-approved description)
      // once real case studies replace the placeholders.
      webPage('/work', 'Work', 'Selected brand identity, website, and campaign work for B2B companies.', {
        '@type': ['WebPage', 'CollectionPage'],
      }),
      faqPage(workFaqs),
    ],
  },
  studio: {
    path: '/studio',
    title: 'Independent Creative Director & Designer / Paul Wronski',
    description:
      'Meet Paul Wronski, an independent creative director and designer with 20+ years of experience helping businesses solve consequential brand and creative challenges.',
    ogTitle: 'Become easier to trust, and harder to ignore',
    graph: () => [
      webPage('/studio', 'Studio', 'Who the studio works with, what it does, and how it works. An agency of one led by Paul Wronski.', {
        '@type': ['WebPage', 'AboutPage'],
        mainEntity: { '@id': `${SITE.url}/#studio` },
        about: [{ '@id': `${SITE.url}/#studio` }, { '@id': `${SITE.url}/#paul` }],
      }),
      {
        '@type': 'ItemList',
        name: 'Studio capabilities',
        itemListElement: studioCapabilities.steps.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          description: c.body,
        })),
      },
      faqPage(studioFaqs),
    ],
  },
  engagements: {
    path: '/engagements',
    title: 'Branding & Graphic Design Services / Paul Wronski',
    description:
      'Losing ground to sharper competitors? Get senior creative support for brand identity, websites and smarter ways of working, in four weeks or as an ongoing partnership.',
    ogTitle: 'Two ways to put experience to work',
    graph: () => [
      webPage('/engagements', 'Engagements', engagementTypes.headline, {
        '@type': ['WebPage', 'CollectionPage'],
      }),
      ...engagementServices(),
      {
        '@type': 'ItemList',
        name: 'Services',
        itemListElement: engagementServiceList.cards.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          description: c.description,
        })),
      },
      faqPage(engagementFaqs),
    ],
  },
  contact: {
    path: '/contact',
    title: 'Contact Paul Wronski / Branding & Creative Projects',
    description:
      "Have a brand, website or creative challenge that's affecting your business? Talk directly with Paul Wronski about the problem, the opportunity and what comes next.",
    graph: () => [
      webPage('/contact', 'Contact', 'Start a conversation about your brand, website, or campaign project.', {
        '@type': ['WebPage', 'ContactPage'],
        mainEntity: {
          '@type': 'ContactPoint',
          contactType: 'new business',
          email: 'hello@paulwro.com',
          availableLanguage: 'English',
          areaServed: 'Worldwide',
        },
      }),
      faqPage(contactFaqs),
    ],
  },
  // Lightbox routes: /work/<slug> and /insight/<slug>. Placeholder until each has real copy.
  caseStudy: {
    path: '/work',
    title: 'Case study / Paul Wronski',
    description: 'A closer look at the thinking, process, and outcome behind a Paul Wronski project.',
    graph: () => [],
  },
  insight: {
    path: '/',
    title: 'Insight / Paul Wronski',
    description: 'Notes on brand, creative direction, and how businesses show up.',
    graph: () => [],
  },
};

/** Which entry applies to the current path (or open lightbox). */
export function seoKeyFor(path, lightbox) {
  if (lightbox) return lightbox.kind === 'work' ? 'caseStudy' : 'insight';
  const h = path.replace(/^\//, '');
  return ROUTE_SEO[h] ? h : 'home';
}

