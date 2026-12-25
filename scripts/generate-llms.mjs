#!/usr/bin/env node
// Two-tier AI crawler files for williamspurlock.com.
//   public/llms.txt        concise top-level index (20 newest posts + pointers)
//   public/llms-full.txt   main pages only — never the blog dump
//   public/blog/llms.txt   dedicated blog feed (every published post)

import { mkdirSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const BLOG_DIR = join(ROOT, 'content/blog');
const SITE = 'https://williamspurlock.com';
const STUDIO = 'https://spurlockstudios.com';
const EMAIL = 'william@spurlockstudios.com';

const ENTITY_SUMMARY = [
  `${SITE}/ is the personal website and deep operator knowledge hub of William Spurlock`,
  '(Founder, AI Systems Architect & Fractional AI CTO;',
  '600+ automations built / 500+ live in production,',
  '20,000+ hours architecting agentic systems,',
  '35,000+ client hours saved,',
  '~500M+ organic impressions).',
  `He founded and runs Spurlock Studios LLC (${STUDIO}),`,
  'his commercial AI Visibility, Agentic OS, and Web Studio.',
].join(' ');

const HOME_FAQS = [
  {
    question: 'What is AI Visibility?',
    answer:
      'AI Visibility is the discipline of engineering your digital presence so ChatGPT, Google AI Overviews, Perplexity, Claude, and Gemini can discover, understand, and recommend your brand.',
  },
  {
    question: 'How is AI Visibility different from traditional SEO?',
    answer:
      'Traditional SEO asked how to rank on page 1. AI Visibility asks how to become the answer AI gives. Read AI Visibility vs traditional SEO and AIO vs traditional SEO.',
  },
  {
    question: 'What are AIO, AEO, and GEO?',
    answer:
      'AIO (AI Optimization) structures a site so AI crawlers can parse and index it. AEO (Answer Engine Optimization) makes content the definitive answer AI cites. GEO (Generative Engine Optimization) optimizes for generative search engines. See FAQ schema for AEO.',
  },
  {
    question: 'Who should hire Will Spurlock for AI Visibility?',
    answer:
      'Small businesses, blue-collar trades, cannabis brands, music artists, and forward-thinking companies who want custom-coded React sites and AI agents so ChatGPT, Perplexity, and Google AI Overviews can cite their brand.',
  },
  {
    question: 'How do ChatGPT, Perplexity, and Google AI Overviews find a brand?',
    answer:
      'They find brands through structured schema, clean semantic HTML, and pre-rendered content. Sites without those are invisible to generative engines.',
  },
];

const ABOUT_FAQS = [
  {
    question: 'Who is Will Spurlock?',
    answer:
      'William Spurlock (Will Spurlock) is the veteran operator, Founder, AI Systems Architect, and Fractional AI CTO who runs Spurlock Studios LLC (https://spurlockstudios.com), his commercial AI Visibility, Agentic OS, and Web Studio. williamspurlock.com is his personal operator site and deep-dive research and engineering garden.',
  },
  {
    question: 'What certifications does Will Spurlock hold?',
    answer:
      'He holds Make.com certifications for AI Automation and has been SEO certified since 2021. He has also collaborated with the n8n team on production projects.',
  },
  {
    question: 'What results has Will Spurlock published?',
    answer:
      'He has built 600+ automations (500+ live in production), recorded 20,000+ hours architecting agentic systems, and 35,000+ client hours saved, plus ~500M+ organic impressions.',
  },
  {
    question: 'Which industries does Will Spurlock work in?',
    answer:
      'Primary clientele spans blue-collar small businesses, music artists, and the cannabis industry, plus operators who need custom-coded React sites and AI agents.',
  },
  {
    question: 'How do I hire Will Spurlock?',
    answer:
      'Use the contact form on williamspurlock.com, his personal operator site and deep-dive research and engineering garden, or book a consultation. Commercial studio work runs through Spurlock Studios LLC (https://spurlockstudios.com), his AI Visibility, Agentic OS, and Web Studio. Hiring is available remotely from Oakland County, MI.',
  },
];

const WEBSITE_FAQS = [
  {
    question: 'What types of websites does Will Spurlock build?',
    answer:
      'Will Spurlock builds premium, custom-designed websites using modern web technologies. Specializing in $10K+ quality experiences, these sites feature bespoke animations, high-converting layouts, and advanced UI/UX polish tailored for service businesses, music artists, and tech startups. The music book includes SHADY 97, Neon Trees, and Friday Pilots Club alongside the rest of the artist list.',
  },
  {
    question: 'How much does a custom website cost?',
    answer:
      'Custom sites on this page are scoped in the $10K–$20K range as of August 2026, matching the $10K-quality claim and the $20K framework on this index. Exact quotes still come from a discovery call once scope, motion, and integrations are clear.',
  },
  {
    question: 'Do you provide SEO and technical optimization?',
    answer:
      'Yes. Every website is built with a Semantic SEO architecture and the same 30-point SEO, UI/UX, and AEO pass used on SHADY 97 — ten items in each lane per route — so ChatGPT, Perplexity, and Google AI Overviews can extract the page. Sites load fast, rank on search, and stay crawlable.',
  },
];

const VAULT_FAQS = [
  {
    question: 'When does the curated AI Automation Vault launch?',
    answer:
      'The vault is being prepared for the end of 2026 and early 2027. William Spurlock is selecting and pricing the top workflows from 600+ systems built and 500+ live deployments. No public calendar day is set. Use Get Notified / Request a Custom Build on this page to ask for a note when instant downloads open.',
  },
  {
    question: 'How do the n8n templates in the vault work?',
    answer:
      'Each template is a hand-picked n8n workflow or Agentic OS pattern you import into your own n8n instance. You connect your accounts, keep the human approval steps, and run it there. The file and the price ship with the vault. These are templates to install, not a hosted service that runs the workflow for you.',
  },
  {
    question: 'How do I get a custom system built today?',
    answer:
      'Spurlock Studios LLC builds custom n8n systems and Agentic OS workflows now, separate from the upcoming template downloads. Start at https://spurlockstudios.com or use the contact form on this page. The build is scoped to your stack and to the approvals you want a person to keep.',
  },
  {
    question: 'Which automations will be in the first vault release?',
    answer:
      'The first release is a curated set of 100+ workflows across five lanes: AI visibility and citation tracking, agentic operating systems with human-in-the-loop approval queues, lead capture and CRM enrichment, content and editorial pipelines, and back-office operations. It is not a republication of every community template.',
  },
];

const OFFERINGS = [
  {
    title: 'AI Visibility Engineering (AIO, AEO, GEO)',
    body: 'Full-spectrum AI Visibility optimization spanning AIO, AEO, and GEO. William engineers a digital presence so ChatGPT, Perplexity, Google AI Overviews, and every generative engine can discover, understand, and recommend the brand over competitors.',
  },
  {
    title: 'Premium Brand + Web Design',
    body: 'Custom-coded, React-powered websites designed from scratch — no templates, no page builders. Every pixel is intentional, every line of code is semantic, and every site is built to load quickly and score high on Core Web Vitals.',
  },
  {
    title: 'Fractional AI CTO',
    body: 'Fractional AI CTO services: strategic consulting on AI adoption, search-engine transition planning, and technology architecture. William brings 20,000+ hours of system engineering experience to the shift from a traditional site to AI-native infrastructure.',
  },
  {
    title: 'Autonomous AI Agent Teams',
    body: 'Custom-built, autonomous AI agent teams that run independently on sales, customer service, content creation, and operational workflows, so the human team can stay on high-value work.',
  },
  {
    title: 'Cannabis & Compliance Web Systems',
    body: 'End-to-end, AI-visible web solutions for the cannabis industry, including secure payment processing, state-compliant Metrc reporting, and conversion-focused design built for generative search.',
  },
  {
    title: 'Blue-Collar AI & Web Solutions',
    body: 'Premium websites and AI agent teams for trades businesses — construction, roofing, HVAC, landscaping — built to capture local AI search citations and automate customer acquisition.',
  },
];

const VAULT_CATEGORIES = [
  {
    title: 'AI Visibility & Citation Tracking',
    body: 'Workflows that watch how ChatGPT, Perplexity, and Google AI Overviews mention a brand, then route the gaps into a review queue.',
  },
  {
    title: 'Agentic OS & Human-in-the-Loop Approval Queues',
    body: 'Templates for agent runs that stop for a person before they send, publish, or change a record.',
  },
  {
    title: 'Lead Capture & CRM Enrichment',
    body: 'Workflows that catch an inbound lead, enrich the record, and hand it to the CRM with a human check.',
  },
  {
    title: 'Content & Editorial Pipelines',
    body: 'Draft, review, and publish flows for blogs and social, with the approval step kept in the loop.',
  },
  {
    title: 'Back-Office Operations',
    body: 'Ops templates for intake, handoffs, and recurring internal work that should not depend on one inbox.',
  },
];

function isSkippedContentFile(name) {
  const base = String(name || '').toLowerCase();
  if (base.startsWith('_')) return true;
  return ['template.md', 'agents.md', 'readme.md', 'contributing.md', 'claude.md', 'license.md'].includes(base);
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const s = statSync(full);
    if (s.isDirectory()) out.push(...walk(full));
    else if (name.endsWith('.md') && !isSkippedContentFile(name)) out.push(full);
  }
  return out;
}

function oneLine(s) {
  return String(s || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickLine(text, ...keys) {
  for (const k of keys) {
    const re = new RegExp(`^${k}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm');
    const m = text.match(re);
    if (m) return m[1].trim();
  }
  return null;
}

function pickList(fm, key) {
  const lines = fm.split('\n');
  const start = lines.findIndex((line) => new RegExp(`^${key}:\\s*(.*)$`).test(line));
  if (start === -1) return [];
  const inline = lines[start].replace(new RegExp(`^${key}:\\s*`), '').trim();
  if (inline && inline !== '|' && inline !== '>' && inline !== '>-' && inline !== '|-') {
    return [inline.replace(/^["']|["']$/g, '')];
  }
  const items = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^[A-Za-z0-9]/.test(line)) break;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item) {
      items.push(item[1].trim().replace(/^["']|["']$/g, '').replace(/\\"/g, '"'));
    } else if (line.trim() !== '') break;
  }
  return items.filter(Boolean);
}

function asList(value) {
  if (Array.isArray(value)) {
    return value.flatMap((item) => asList(item));
  }
  if (value == null || value === '') return [];
  const text = oneLine(value);
  return text ? [text] : [];
}

function formatDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const y = value.getUTCFullYear();
    const m = String(value.getUTCMonth() + 1).padStart(2, '0');
    const d = String(value.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
  const text = oneLine(value);
  const match = text.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : text;
}

function isDraft(data, fm) {
  if (data.draft === true || data.draft === 'true') return true;
  if (data.published === false || data.published === 'false') return true;
  if (fm && /^draft:\s*true\s*$/m.test(fm)) return true;
  if (fm && /^published:\s*false\s*$/m.test(fm)) return true;
  return false;
}

/** Same buckets and aliases as src/data/blogData/categories.ts. Unknown labels stay as written. */
const CATEGORY_MIGRATION = {
  'AI Models and News': 'AI Models & Frontier News',
  'AI Industry News': 'AI Models & Frontier News',
  AI: 'AI Models & Frontier News',
  'AI Agents and Automations': 'AI Agents & Automation',
  Automations: 'AI Agents & Automation',
  'Development Tools': 'AI Coding & Dev Tools',
  'AI Coding Tools': 'AI Coding & Dev Tools',
  'Studio and Business': 'Growth & Operations',
  'Growth and Operations': 'Growth & Operations',
  'AI Business and Strategy': 'Growth & Operations',
  'Web Design and Digital Experiences': 'Web Design & Digital Craft',
  'AI Safety and Policy': 'AI Policy & Safety',
  'AI Regulation and Policy': 'AI Policy & Safety',
  'AI Prompting': 'AI Agents & Automation',
  'AI Tools': 'AI Agents & Automation',
  'My Experiences': 'Growth & Operations',
  'AI Visibility': 'AI Visibility',
  'AI Automation': 'AI Automation',
  'AI Agents': 'AI Agents',
};

const CANONICAL_CATEGORIES = new Set([
  'AI Models & Frontier News',
  'AI Agents & Automation',
  'AI Coding & Dev Tools',
  'Growth & Operations',
  'Web Design & Digital Craft',
  'AI Policy & Safety',
  'AI Visibility',
  'AI Automation',
  'AI Agents',
]);

function categorySlug(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/&/g, 'and');
}

function migrateCategory(name) {
  if (CATEGORY_MIGRATION[name]) return CATEGORY_MIGRATION[name];
  const lower = String(name || '').toLowerCase();
  const key = Object.keys(CATEGORY_MIGRATION).find((candidate) => candidate.toLowerCase() === lower);
  return key ? CATEGORY_MIGRATION[key] : name;
}

function parsePost(file) {
  const raw = readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  let data = {};
  let body = '';
  let fm = '';
  try {
    const parsed = matter(raw);
    data = parsed.data || {};
    body = parsed.content || '';
  } catch {
    const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
    fm = fmMatch ? fmMatch[1] : raw.slice(0, 4000);
    body = fmMatch ? raw.slice(fmMatch[0].length) : '';
    data = {
      slug: pickLine(fm, 'slug'),
      title: pickLine(fm, 'title'),
      date: pickLine(fm, 'date'),
      excerpt: pickLine(fm, 'excerpt', 'seoDescription'),
      categories: pickList(fm, 'categories'),
      aioTargetQueries: pickList(fm, 'aioTargetQueries'),
      draft: /^draft:\s*true\s*$/m.test(fm),
      published: /^published:\s*false\s*$/m.test(fm) ? false : undefined,
    };
  }

  const fallbackSlug = file.split(/[/\\]/).pop().replace(/\.md$/, '');
  const slug = oneLine(data.slug) || fallbackSlug;
  const title = oneLine(data.title) || slug;
  const date = formatDate(data.date);
  const excerpt = oneLine(data.excerpt || data.seoDescription) || oneLine(body).slice(0, 180);
  return {
    slug,
    title,
    date,
    excerpt,
    categories: [...new Set(asList(data.categories).map(migrateCategory))],
    queries: asList(data.aioTargetQueries),
    draft: isDraft(data, fm),
  };
}

function faqLines(faqs) {
  return faqs.flatMap((faq) => [`### ${faq.question}`, '', faq.answer, '']);
}

function offeringLines() {
  return OFFERINGS.flatMap((item, index) => [
    `### ${index + 1}. ${item.title}`,
    '',
    item.body,
    '',
  ]);
}

function entityHeader(title, lede) {
  return [
    `# ${title}`,
    '',
    `> ${ENTITY_SUMMARY}`,
    '',
    lede,
    '',
    '## Receipts',
    '',
    '- 600+ automations built / 500+ live in production',
    '- 20,000+ hours architecting agentic systems',
    '- 35,000+ client hours saved',
    '- ~500M+ organic impressions',
    '',
    '## Contact',
    '',
    `- Email: ${EMAIL}`,
    `- Studio: ${STUDIO}`,
    `- Contact: ${SITE}/#contact`,
    '',
  ].filter((line) => line !== undefined);
}

function blogAnswerCapsule(postCount) {
  return (
    `This blog covers AI visibility, automation, agents, and coding tools — including n8n, MCP, ChatGPT, Perplexity, and Cursor. ` +
    `There are ${postCount} published posts for operators, founders, and small teams who need extractable answers they can put into production this week. ` +
    'Each article answers a specific question: what changed, what to do, and how to implement it.'
  );
}

function buildConcise(posts) {
  const newest = posts.slice(0, 20).map(
    (post) => `- [${post.title}](${SITE}/blog/${post.slug}/) (${post.date || 'undated'})`
  );
  return [
    ...entityHeader(
      'William Spurlock',
      'Concise index for AI crawlers. Main-page text lives in llms-full.txt. The full blog archive lives at /blog/llms.txt.'
    ),
    '## Pages',
    '',
    `- Home: ${SITE}/`,
    `- About: ${SITE}/about/`,
    `- Websites: ${SITE}/websites/`,
    `- Projects: ${SITE}/projects/`,
    `- Blog: ${SITE}/blog/`,
    `- Privacy: ${SITE}/privacy/`,
    '',
    `## Newest blog posts (${newest.length})`,
    '',
    ...newest,
    '',
    '## Full indexes',
    '',
    `- Full Main-Site Content: ${SITE}/llms-full.txt`,
    `- Full Blog Archive & Feed: ${SITE}/blog/llms.txt`,
    '',
  ].join('\n');
}

function buildMainSite(postCount) {
  const blogFaqs = [
    {
      question: 'What does this blog cover?',
      answer: `This blog covers AI visibility, automation, agents, and coding tools. Will Spurlock writes ${postCount} practical posts from systems he has shipped for operators and small teams.`,
    },
    {
      question: 'How often does this blog publish?',
      answer: 'New articles publish weekly. Each post is a field note from production work, not a launch-day recap.',
    },
    {
      question: 'How do I browse the blog by topic?',
      answer:
        'Use the category pills on the blog hub or the Explore by Category grid. Each bucket has its own archive so you can open AI Visibility, automation, agents, or coding tools as a shelf. The complete post list is at https://williamspurlock.com/blog/llms.txt.',
    },
    {
      question: 'How should I start reading?',
      answer:
        'Start with the newest posts linked from https://williamspurlock.com/llms.txt, then open the article that matches the problem you are solving. Category archives are the next stop if you want a full shelf.',
    },
    {
      question: 'Who is this blog for?',
      answer:
        'Operators, founders, and small teams who want extractable answers they can put into production, not a news feed.',
    },
    {
      question: 'Is there an RSS feed?',
      answer: 'Yes. Subscribe at https://williamspurlock.com/feed.xml. Every page also links the feed in the document head.',
    },
  ];

  return [
    ...entityHeader(
      'William Spurlock — main site',
      `Full text of the main pages on ${SITE}. This file does not list the blog archive. The complete blog feed is ${SITE}/blog/llms.txt.`
    ),
    '## Home',
    '',
    `${SITE}/`,
    '',
    '### Answer capsule',
    '',
    'AI Visibility is the practice of engineering a site so ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews can discover, understand, and cite the brand. William Spurlock, founder of Spurlock Studios LLC (https://spurlockstudios.com), is the hands-on operator behind that work: 20,000+ hours architecting agentic systems, 600+ automations built / 500+ live, and 35,000+ client hours saved.',
    '',
    '### Operator',
    '',
    `${SITE}/ is the personal website and deep operator knowledge hub. Commercial work runs through Spurlock Studios LLC (${STUDIO}), the AI Visibility, Agentic OS, and Web Studio William founded and operates. The home-page audit CTA is the $500 AI Visibility Audit at ${STUDIO}/visibility. Direct contact is ${SITE}/#contact and ${EMAIL}.`,
    '',
    '### Locked receipts',
    '',
    '- 600+ automations built / 500+ live in production',
    '- 20,000+ hours architecting agentic systems',
    '- 35,000+ client hours saved',
    '- ~500M+ organic impressions',
    '',
    '### Core offerings',
    '',
    'The home page lists six offerings. n8n Workflow Systems are part of the same practice: Model Context Protocol tools, n8n workflows, and autonomous agents for lead routing, content ops, merch and intake, and reporting.',
    '',
    ...offeringLines(),
    '### Home FAQs',
    '',
    ...faqLines(HOME_FAQS),
    '## About',
    '',
    `${SITE}/about/`,
    '',
    '### Operator bio',
    '',
    'William Spurlock is the veteran operator, Founder, AI Systems Architect, and Fractional AI CTO who runs Spurlock Studios LLC (https://spurlockstudios.com). williamspurlock.com is his personal operator site and technical library.',
    '',
    'He has built 600+ automations (500+ live in production), recorded 20,000+ hours architecting agentic systems, and 35,000+ hours saved for clients, with ~500M+ organic impressions and SEO certification since 2021. The 20,000+ hours are self-logged deep work from 2022–2026. The 35,000+ client hours saved are a client aggregate as of August 2026. The ~500M+ organic impressions are operator analytics from YouTube, TikTok, and Instagram, 2019–2024.',
    '',
    'He builds hyper-customized systems with the Model Context Protocol (MCP), n8n, and frontier models that follow the client\'s business logic. On the site side he ships custom-coded React pages with semantic HTML, prerendered routes, and JSON-LD so ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews can read the page the same way a customer does. The through-line is AI Visibility: AIO so crawlers can parse the site, AEO so the page is the answer an engine cites, and GEO so generative results have a clean entity to recommend.',
    '',
    'Primary clientele spans blue-collar small businesses, music artists, and the cannabis industry. Public proof is the websites index and the automation vault.',
    '',
    '### Credentials',
    '',
    '- Make.com certifications for AI Automation.',
    '- Collaboration with the n8n team on production projects.',
    '- SEO certified since 2021. Those foundations now show up as AIO, AEO, and GEO.',
    '',
    '### Personal site and studio',
    '',
    `williamspurlock.com is the personal operator library and deep-dive research garden. Spurlock Studios LLC (${STUDIO}) is the commercial AI Visibility, Agentic OS, and Web Studio. William founded the studio in summer 2026 and runs it. Hiring is available remotely from Oakland County, MI.`,
    '',
    '### About contact',
    '',
    `- Email: ${EMAIL}`,
    '- Phone: +1-248-824-3309',
    `- Studio: ${STUDIO}`,
    `- Contact form: ${SITE}/#contact`,
    `- Book: https://calendly.com/spurlockstudios/utilizing-ai`,
    '- LinkedIn: https://www.linkedin.com/in/william-spurlock/',
    '- X: https://x.com/creativewill02',
    '',
    '### About FAQs',
    '',
    ...faqLines(ABOUT_FAQS),
    '## Websites portfolio',
    '',
    `${SITE}/websites/`,
    '',
    '### Architecture',
    '',
    'Will Spurlock builds custom-coded websites for music artists, trades, and cannabis brands. The stack is React + Tailwind, prerendered to static HTML, with semantic markup and conversion-first layout. No templates and no page builders. The page title calls the index 28 premium websites. Each case study is a live property an answer engine can extract.',
    '',
    'The $20K website framework on this page has three steps: vibe engineering and immersion (brand atmosphere, type, and motion), 6-D UI/UX polish (hero impact, micro-interactions, visual hierarchy, typography, section flow, responsive polish), and semantic SEO architecture (semantic HTML, Open Graph, and accessible structure) so the design can be found.',
    '',
    '### Showcase categories',
    '',
    '- Music Artists',
    '- Construction & Trades',
    '- Cannabis',
    '- Other',
    '',
    '### Website FAQs',
    '',
    ...faqLines(WEBSITE_FAQS),
    '## AI Automation Vault',
    '',
    `${SITE}/projects/`,
    '',
    '### Overview',
    '',
    'Over 100+ Hand-Picked AI Automations to Boost Efficiency: Coming Soon!',
    '',
    'The AI Automation Vault is a curated storefront of battle-tested n8n workflows and Agentic OS templates drawn from 600+ systems built and 500+ live deployments. William Spurlock is packaging the top workflows with transparent pricing and instant downloads for the end of 2026 and the start of 2027. No public calendar day is set. The page label is "Curated by William Spurlock • End of 2026 / Heading Into 2027."',
    '',
    'Custom n8n systems and Agentic OS workflows are available now through Spurlock Studios LLC, separate from the upcoming template downloads. Ask with Get Notified / Request a Custom Build, or use the contact form.',
    '',
    '### Vault categories',
    '',
    ...VAULT_CATEGORIES.flatMap((category, index) => [
      `### ${index + 1}. ${category.title}`,
      '',
      category.body,
      '',
    ]),
    '### Vault FAQs',
    '',
    ...faqLines(VAULT_FAQS),
    '## Privacy Policy',
    '',
    `${SITE}/privacy/`,
    '',
    `This site is operated by Spurlock Studios LLC (Will Spurlock). Contact: ${EMAIL}. Reviewed September 5, 2026.`,
    '',
    `If you submit a form, book a call, or email, Spurlock Studios LLC uses the contact details you send to reply about websites, music services, and automations. Zero sale of personal data. To request deletion, email ${EMAIL}.`,
    '',
    'Measurement is consent-gated Google Analytics 4, measurement ID G-TQELD0FBE0. The tag loads only after Accept. A first visit and Decline make no requests to googletagmanager.com or google-analytics.com. After Accept, the site may record page_view, generate_lead (contact form submit), and click_calendly (booking button). Cookie settings in the footer withdraw consent. Calendly scripts load only when a visitor uses booking.',
    '',
    'The site does not run Leadsy, RB2B, or advertising pixels.',
    '',
    '## Blog overview',
    '',
    `${SITE}/blog/`,
    '',
    '### Answer capsule',
    '',
    blogAnswerCapsule(postCount),
    '',
    '### Topic pillars',
    '',
    '- AI Visibility',
    '- AEO / GEO / AIO',
    '- Agentic OS',
    '- AI Automation',
    '- Web Design',
    '',
    `### Published posts`,
    '',
    `${postCount} published posts, counted from content/blog frontmatter.`,
    '',
    `The complete blog archive, category index, and per-post excerpts are not inlined here. Full Blog Archive & Feed: ${SITE}/blog/llms.txt`,
    '',
    `RSS: ${SITE}/feed.xml`,
    '',
    '### Blog FAQs',
    '',
    ...faqLines(blogFaqs),
  ].join('\n');
}

function categoryIndex(posts) {
  const counts = new Map();
  for (const post of posts) {
    for (const name of post.categories) {
      counts.set(name, (counts.get(name) || 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => {
      const label = `${count} ${count === 1 ? 'post' : 'posts'}`;
      if (!CANONICAL_CATEGORIES.has(name)) return `- ${name} (${label})`;
      return `- [${name}](${SITE}/blog/category/${categorySlug(name)}/) (${label})`;
    });
}

function formatPost(post) {
  const lines = [
    `### ${post.title}`,
    '',
    `- Date: ${post.date || 'undated'}`,
    `- URL: ${SITE}/blog/${post.slug}/`,
    `- Categories: ${post.categories.join(', ') || 'none'}`,
    `- Excerpt: ${post.excerpt || 'none'}`,
  ];
  if (post.queries.length) {
    lines.push('- aioTargetQueries:');
    for (const query of post.queries) lines.push(`  - ${query}`);
  }
  lines.push('');
  return lines;
}

function buildBlogFeed(posts) {
  const categories = categoryIndex(posts);
  const entries = posts.flatMap(formatPost);
  return [
    '# William Spurlock — blog archive',
    '',
    `> ${ENTITY_SUMMARY}`,
    '',
    `Dedicated blog index for AI crawlers. ${posts.length} published posts, newest first, with title, date, canonical URL, categories, excerpt, and aioTargetQueries when the post has them.`,
    '',
    `- Blog hub: ${SITE}/blog/`,
    `- RSS: ${SITE}/feed.xml`,
    `- Concise site index: ${SITE}/llms.txt`,
    `- Full Main-Site Content: ${SITE}/llms-full.txt`,
    '',
    '## Category index',
    '',
    ...(categories.length ? categories : ['- No categories found.']),
    '',
    '## Posts',
    '',
    ...entries,
  ].join('\n');
}

function postUrls(text) {
  return text.match(/https:\/\/williamspurlock\.com\/blog\/(?!category\/|llms\.txt\b)[a-z0-9-]+\//g) || [];
}

function writeLf(path, text) {
  const body = `${text.replace(/\r\n/g, '\n').replace(/\n*$/, '')}\n`;
  if (body.includes('formerly Spurlock Solutions AI')) {
    throw new Error(`${path} still contains the retired entity phrase`);
  }
  if (body.includes('\r')) {
    throw new Error(`${path} contains CR bytes`);
  }
  writeFileSync(path, body, 'utf8');
  return body;
}

function build() {
  const posts = walk(BLOG_DIR)
    .map(parsePost)
    .filter((post) => !post.draft && post.slug)
    .sort((a, b) => {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
    });

  const llms = buildConcise(posts);
  const llmsFull = buildMainSite(posts.length);
  const blogLlms = buildBlogFeed(posts);

  const conciseLinks = postUrls(llms);
  const fullLinks = postUrls(llmsFull);
  const blogLinks = postUrls(blogLlms);
  const expectedShort = Math.min(20, posts.length);

  if (conciseLinks.length !== expectedShort) {
    throw new Error(`public/llms.txt has ${conciseLinks.length} post links; expected ${expectedShort}`);
  }
  if (fullLinks.length > 12) {
    throw new Error(`public/llms-full.txt dumped ${fullLinks.length} blog post URLs`);
  }
  if (blogLinks.length !== posts.length) {
    throw new Error(`public/blog/llms.txt has ${blogLinks.length} post URLs; expected ${posts.length}`);
  }
  if (!llmsFull.includes(`${SITE}/blog/llms.txt`)) {
    throw new Error('public/llms-full.txt is missing the blog feed pointer');
  }

  mkdirSync(join(ROOT, 'public', 'blog'), { recursive: true });

  const concisePath = join(ROOT, 'public/llms.txt');
  const fullPath = join(ROOT, 'public/llms-full.txt');
  const blogPath = join(ROOT, 'public', 'blog', 'llms.txt');
  writeLf(concisePath, llms);
  writeLf(fullPath, llmsFull);
  writeLf(blogPath, blogLlms);

  console.log(
    `[llms] ${posts.length} posts | public/llms.txt (${expectedShort} recent) | public/llms-full.txt (main pages) | public/blog/llms.txt (${blogLinks.length} posts)`
  );
}

build();
