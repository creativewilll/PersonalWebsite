import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Zap, Workflow, Clock, Timer, Sparkles, Mail } from 'lucide-react';

interface ProjectsProps {
  className?: string;
  showFeatured?: boolean;
}

/* ─── Locked entity-packet receipts ─── */
const stats = [
  { value: '600+', label: 'AI Automations Built', icon: Zap },
  { value: '500+', label: 'Live in Production', icon: Workflow },
  { value: '20,000+', label: 'Hours Architecting Agentic Systems', icon: Clock },
  { value: '35,000+', label: 'Hours Saved for Clients', icon: Timer },
];

const vaultCategories = [
  'AI Visibility & Citation Monitors',
  'Agentic OS & Approval Queues',
  'Lead Intake & CRM Routing',
  'Content & Research Pipelines',
  'Back-Office Ops',
];

export function Projects({ className = '', showFeatured = true }: ProjectsProps) {
  const [sectionRef, sectionInView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative ${showFeatured ? 'py-24 sm:py-32 lg:py-40' : ''} overflow-hidden ${className}`}
      aria-label="Curated AI automation vault"
    >
      {/* ─── Decorative background accents ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-purple-200/30 to-yellow-100/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-yellow-200/25 to-purple-100/15 blur-3xl" />
      </div>

      <div className="relative w-full sm:w-11/12 lg:w-[90%] mx-auto">
        {showFeatured && (
          <>
            {/* ═══════════ SECTION HEADER ═══════════ */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7 }}
              className="text-center mb-6 sm:mb-8 px-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={sectionInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-200/60 mb-6"
              >
                <Zap className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-700 tracking-wide uppercase">
                  Real Results, Real Systems
                </span>
              </motion.div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 leading-[1.1]">
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-purple-800 via-purple-600 to-yellow-500">
                  Production AI Automations & The Upcoming Vault
                </span>
              </h2>

              <p className="text-gray-600 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Will Spurlock has shipped 600+ AI automations, with 500+ still running live.
                This section is the storefront for the curated vault of n8n workflows and agentic
                systems, with setup guides and direct downloads landing by the end of 2026.
              </p>
            </motion.div>

            {/* ═══════════ IMPACT METRICS BAR ═══════════ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4 sm:px-0 mb-3"
            >
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={sectionInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="relative group text-center p-5 sm:p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/40 shadow-sm hover:shadow-lg hover:border-purple-200/60 transition-all duration-300"
                  >
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Icon className="w-5 h-5 text-purple-500 group-hover:text-purple-600 transition-colors shrink-0" />
                      <motion.span
                        className="text-2xl sm:text-3xl lg:text-4xl font-black bg-clip-text text-transparent bg-gradient-to-br from-purple-700 to-yellow-500"
                        initial={false}
                        animate={sectionInView ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.35 + i * 0.1 }}
                        style={{ display: 'inline-block' }}
                      >
                        {stat.value}
                      </motion.span>
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-gray-500 tracking-wide">
                      {stat.label}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
            <p className="text-center text-xs sm:text-sm text-gray-500 mb-10 sm:mb-14 px-4">
              600+ automations built (500+ live) and 35,000+ hours saved · operator book of work
            </p>

            {/* ═══════════ COMING SOON VAULT TEASER ═══════════ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="px-4 sm:px-0"
            >
              <div className="bg-white/70 backdrop-blur-md border border-amber-200/60 shadow-xl rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200/80 mb-6">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span className="text-xs sm:text-sm font-semibold text-amber-800 tracking-wide uppercase">
                    Curated Automation Vault — Coming Up Into 2027
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-5">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-800 via-purple-600 to-yellow-500">
                    100+ Hand-Picked AI Automations to Boost Efficiency: Coming Soon!
                  </span>
                </h3>

                <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                  After building 600+ automations, with 500+ running live, I am pulling the
                  highest-impact n8n workflows and agentic systems into one interactive library
                  you can deploy yourself. Each pick ships with a step-by-step setup guide and a
                  direct download. The vault opens by the end of 2026.
                </p>

                <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 list-none p-0">
                  {vaultCategories.map((category) => (
                    <li
                      key={category}
                      className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-purple-800 bg-purple-50/80 border border-purple-200/70"
                    >
                      {category}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                  <Link
                    to="/projects/"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 text-white rounded-full bg-gradient-to-r from-purple-600 to-yellow-500 hover:from-purple-500 hover:to-yellow-400 shadow-lg hover:shadow-[0_0_40px_rgba(147,51,234,0.35)] transition-all duration-300 font-semibold text-sm sm:text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
                  >
                    Preview the Automation Vault →
                  </Link>
                  <a
                    href="https://spurlockstudios.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-full bg-white/80 border border-purple-200 text-purple-800 hover:bg-purple-50 hover:border-purple-300 transition-all duration-300 font-semibold text-sm sm:text-base text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Need a Custom System Now? Visit Spurlock Studios →
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {!showFeatured && (
          <h2 className="sr-only">All Projects List</h2>
        )}
      </div>
    </section>
  );
}
