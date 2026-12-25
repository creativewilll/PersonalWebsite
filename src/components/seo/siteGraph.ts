export const SITE_ORIGIN = 'https://williamspurlock.com';
export const ORG_URL = 'https://spurlockstudios.com';
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const PERSON_ID = `${SITE_ORIGIN}/#person`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export const SAME_AS = [
  'https://www.linkedin.com/in/william-spurlock/',
  'https://x.com/creativewill02',
  'https://www.upwork.com/freelancers/~01e5f4af96d3c88817',
];

const PERSON_DESCRIPTION =
  'William Spurlock is the veteran operator, Founder, AI Systems Architect, and Fractional AI CTO with 20,000+ hours architecting agentic systems and 600+ automations built (500+ live in production) who runs Spurlock Studios LLC (https://spurlockstudios.com). williamspurlock.com is his personal website and deep operator knowledge hub.';

export function organizationNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: 'Spurlock Studios LLC',
    legalName: 'Spurlock Studios LLC',
    alternateName: 'Spurlock Studios',
    foundingDate: '2026',
    url: ORG_URL,
    logo: `${SITE_ORIGIN}/og/logo-512.png`,
    description:
      'Spurlock Studios LLC (public name Spurlock Studios) is William Spurlock\'s official commercial studio for AI Visibility, Agentic OS, and custom-coded websites. He is the Founder, AI Systems Architect, and Fractional AI CTO. Commercial site: https://spurlockstudios.com. williamspurlock.com is his personal operator site.',
    telephone: '+1-248-824-3309',
    email: 'william@spurlockstudios.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Oakland County',
      addressRegion: 'MI',
      addressCountry: 'US',
    },
    founder: { '@id': PERSON_ID },
    knowsAbout: [
      'AI Visibility',
      'AI Optimization (AIO)',
      'Answer Engine Optimization (AEO)',
      'Generative Engine Optimization (GEO)',
      'Premium Brand Web Design',
      'AI Agents',
      'AI Automation',
      'Web Development',
    ],
    areaServed: 'Worldwide',
    priceRange: '$$',
  };
}

export function personNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'William Spurlock',
    alternateName: 'Will Spurlock',
    url: SITE_ORIGIN,
    jobTitle: 'Founder, AI Systems Architect & Fractional AI CTO',
    description: PERSON_DESCRIPTION,
    email: 'william@spurlockstudios.com',
    sameAs: SAME_AS,
    worksFor: { '@id': ORG_ID },
    founderOf: { '@id': ORG_ID },
    affiliation: { '@id': ORG_ID },
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'William Spurlock',
    url: SITE_ORIGIN,
    description:
      'Personal website and deep operator knowledge hub of William Spurlock, veteran operator, Founder, AI Systems Architect, and Fractional AI CTO who runs Spurlock Studios LLC (https://spurlockstudios.com).',
    publisher: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
    about: { '@id': PERSON_ID },
  };
}

export function siteGraph(extra: Record<string, unknown>[] = []) {
  const byId = new Map<string, Record<string, unknown>>();
  const graph: Record<string, unknown>[] = [];

  for (const node of [organizationNode(), personNode(), websiteNode()]) {
    const canonical = node as Record<string, unknown>;
    const id = canonical['@id'];
    if (typeof id === 'string') byId.set(id, canonical);
    graph.push(canonical);
  }

  for (const extraNode of extra) {
    const id = extraNode['@id'];
    if (typeof id !== 'string') {
      graph.push(extraNode);
      continue;
    }

    const canonicalNode = byId.get(id);
    if (!canonicalNode) {
      byId.set(id, extraNode);
      graph.push(extraNode);
      continue;
    }

    // Canonical fields from siteGraph.ts win; extra only fills keys the canonical node lacks.
    const merged = { ...extraNode, ...canonicalNode };
    byId.set(id, merged);
    const index = graph.findIndex((node) => node['@id'] === id);
    if (index >= 0) graph[index] = merged;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export { GraphNodes, SiteGraphProvider } from './SiteGraph.tsx';
