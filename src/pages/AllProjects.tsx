import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Bot,
  Building2,
  Eye,
  FileText,
  Lock,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { MetaTags } from '../components/seo/MetaTags';
import { GraphNodes } from '../components/seo/SiteGraph';
import { ORG_ID, PERSON_ID, WEBSITE_ID } from '../components/seo/siteGraph';
import { ContactFormPopup } from '../components/ContactFormPopup';
import { siteUrl } from '../lib/siteUrl';

const PAGE_URL = siteUrl('/projects');
const PAGE_TITLE = 'AI Automation Vault (Coming Soon) | William Spurlock';
const PAGE_DESCRIPTION =
  'Coming soon: a curated vault of 100+ battle-tested n8n and Agentic OS workflows from 600+ systems built and 500+ live, with transparent pricing and downloads.';
const STUDIO_URL = 'https://spurlockstudios.com';
const CTA_LABEL = 'Get Notified / Request a Custom Build';

const ANSWER_CAPSULE = [
  'The AI Automation Vault is a curated storefront of battle-tested n8n workflows and Agentic OS templates drawn from 600+ systems built and 500+ live deployments.',
  'William Spurlock is packaging the top workflows with transparent pricing and instant downloads for the end of 2026 and the start of 2027.',
] as const;

/** Visible copy and FAQPage JSON-LD share these strings. */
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
] as const;

const RECEIPTS = [
  { value: '600+', label: 'Automations Built' },
  { value: '500+', label: 'Live in Production' },
  { value: '20,000+', label: 'Hours Architecting Agentic Systems' },
  { value: '35,000+', label: 'Client Hours Saved' },
] as const;

const CATEGORIES: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: 'AI Visibility & Citation Tracking',
    body: 'Workflows that watch how ChatGPT, Perplexity, and Google AI Overviews mention a brand, then route the gaps into a review queue.',
    icon: Eye,
  },
  {
    title: 'Agentic OS & Human-in-the-Loop Approval Queues',
    body: 'Templates for agent runs that stop for a person before they send, publish, or change a record.',
    icon: Bot,
  },
  {
    title: 'Lead Capture & CRM Enrichment',
    body: 'Workflows that catch an inbound lead, enrich the record, and hand it to the CRM with a human check.',
    icon: Users,
  },
  {
    title: 'Content & Editorial Pipelines',
    body: 'Draft, review, and publish flows for blogs and social, with the approval step kept in the loop.',
    icon: FileText,
  },
  {
    title: 'Back-Office Operations',
    body: 'Ops templates for intake, handoffs, and recurring internal work that should not depend on one inbox.',
    icon: Building2,
  },
];

const VAULT_JSON_LD = [
  {
    '@type': 'CollectionPage',
    '@id': `${PAGE_URL}#collection`,
    url: PAGE_URL,
    name: 'AI Automation Vault (Coming Soon)',
    description: PAGE_DESCRIPTION,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    author: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
  },
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'AI Automation Vault',
        item: PAGE_URL,
      },
    ],
  },
  {
    '@type': 'FAQPage',
    '@id': `${PAGE_URL}#faq`,
    mainEntity: VAULT_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  },
];

function FaqAnswer({ text }: { text: string }) {
  const parts = text.split(STUDIO_URL);
  return (
    <p className="mt-3 text-base leading-relaxed text-gray-700">
      {parts.map((part, index) => (
        <span key={`${index}-${part.slice(0, 12)}`}>
          {index > 0 && (
            <a
              href={STUDIO_URL}
              className="font-semibold text-purple-800 underline decoration-purple-300 underline-offset-2 hover:text-purple-950"
            >
              {STUDIO_URL}
            </a>
          )}
          {part}
        </span>
      ))}
    </p>
  );
}

function NotifyButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFB800] px-6 py-3.5 text-sm font-bold text-black shadow-lg shadow-amber-500/25 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 sm:text-base"
    >
      <Bell className="h-4 w-4" aria-hidden="true" />
      {CTA_LABEL}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

type AllProjectsProps = {
  /** Slug routes reuse this announcement and stay out of the index. */
  indexable?: boolean;
};

export function AllProjects({ indexable = true }: AllProjectsProps) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:pt-40">
      <MetaTags
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        url={PAGE_URL}
        canonical={PAGE_URL}
        robots={indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow'}
      />
      <GraphNodes id="projects-vault" nodes={VAULT_JSON_LD} />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-purple-200/40 to-amber-100/30 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-amber-200/30 to-fuchsia-100/25 blur-3xl" />
        </div>

        <div className="relative">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-purple-900/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="underline decoration-purple-300 underline-offset-2 hover:text-purple-950">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <span aria-current="page">AI Automation Vault</span>
              </li>
            </ol>
          </nav>

          <section className="mx-auto max-w-4xl text-center" aria-labelledby="vault-heading">
            <p className="mx-auto inline-flex max-w-full items-center rounded-full border border-purple-200/80 bg-[#fff7e6]/80 px-4 py-2 text-center text-sm font-semibold text-purple-800 shadow-sm backdrop-blur-sm">
              Curated by William Spurlock • End of 2026 / Heading Into 2027
            </p>
            <h1
              id="vault-heading"
              className="mt-6 bg-gradient-to-r from-purple-800 via-purple-600 to-[#FFB800] bg-clip-text text-3xl font-black leading-[1.15] tracking-tight text-transparent text-balance sm:text-4xl lg:text-5xl"
            >
              100+ Hand-Picked AI Automations to Boost Efficiency: Coming Soon!
            </h1>
            <div className="mt-8 rounded-3xl border border-white/70 bg-[#fff7e6]/75 p-6 text-left shadow-sm backdrop-blur-sm sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-purple-700">Answer</p>
              {ANSWER_CAPSULE.map((sentence) => (
                <p key={sentence} className="mt-3 text-base leading-relaxed text-purple-950 sm:text-lg">
                  {sentence}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center gap-4">
              <NotifyButton onOpen={() => setContactOpen(true)} />
              <a
                href="/#contact"
                className="text-sm font-semibold text-purple-800 underline decoration-purple-300 underline-offset-4 hover:text-purple-950"
              >
                Or go to the contact section
              </a>
            </div>
          </section>

          <section className="mt-14 sm:mt-16" aria-label="Operating record">
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {RECEIPTS.map((receipt) => (
                <li
                  key={receipt.label}
                  className="rounded-2xl border border-[#e9d5ff]/80 bg-white/70 px-5 py-6 text-center shadow-sm backdrop-blur-sm"
                >
                  <p className="bg-gradient-to-r from-purple-700 to-[#FFB800] bg-clip-text text-3xl font-black text-transparent sm:text-4xl">
                    {receipt.value}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-snug text-purple-950">{receipt.label}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16 sm:mt-20" aria-labelledby="vault-categories-heading">
            <div className="mx-auto mb-8 max-w-3xl text-center">
              <h2
                id="vault-categories-heading"
                className="text-2xl font-black tracking-tight text-purple-950 sm:text-3xl"
              >
                Which vault categories are coming?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-gray-700">
                Five lanes are in the first cut. Each card is a preview of the shelf, while the workflows are still being selected and priced.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {CATEGORIES.map((category) => {
                const Icon = category.icon;
                return (
                  <li
                    key={category.title}
                    className="flex h-full flex-col rounded-3xl border border-white/70 bg-white/65 p-6 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f5d0fe]/70 text-purple-800">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-[#fff7e6] px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-800">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        Coming soon
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-purple-950">{category.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-700">{category.body}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="mt-16 sm:mt-20" aria-labelledby="vault-faq-heading">
            <div className="mx-auto mb-8 max-w-3xl text-center">
              <h2 id="vault-faq-heading" className="text-2xl font-black tracking-tight text-purple-950 sm:text-3xl">
                What should you know before the vault opens?
              </h2>
            </div>
            <div className="mx-auto grid max-w-4xl gap-4">
              {VAULT_FAQS.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-3xl border border-white/70 bg-[#fff7e6]/70 p-6 shadow-sm backdrop-blur-sm sm:p-7"
                >
                  <h3 className="text-lg font-bold leading-snug text-purple-950">{faq.question}</h3>
                  <FaqAnswer text={faq.answer} />
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16 sm:mt-20" aria-labelledby="vault-cta-heading">
            <div className="mx-auto max-w-4xl rounded-3xl border border-amber-200/80 bg-gradient-to-br from-[#fff7e6] via-white/80 to-[#f5d0fe]/70 px-6 py-10 text-center shadow-sm sm:px-10">
              <h2 id="vault-cta-heading" className="text-2xl font-black tracking-tight text-purple-950 sm:text-3xl">
                Need a custom system before the downloads open?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-700">
                <a
                  href={STUDIO_URL}
                  className="font-semibold text-purple-800 underline decoration-purple-300 underline-offset-2 hover:text-purple-950"
                >
                  Spurlock Studios LLC
                </a>{' '}
                builds custom n8n systems and Agentic OS workflows now. Ask for a launch note, or describe the process you want off your plate.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4">
                <NotifyButton onOpen={() => setContactOpen(true)} />
                <a
                  href="/#contact"
                  className="text-sm font-semibold text-purple-800 underline decoration-purple-300 underline-offset-4 hover:text-purple-950"
                >
                  Or go to the contact section
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>

      {contactOpen && <ContactFormPopup onClose={() => setContactOpen(false)} />}
    </main>
  );
}
