import {ArrowRight, Download, ExternalLink, Moon, Sun} from 'lucide-react';
import {MediaFrame} from '../components/MediaFrame';
import {ProductDemoShowcase} from '../components/ProductDemoShowcase';
import {GENERATED_VISUALS, SITE_CONFIG} from '../config/siteConfig';
import {useReleases} from '../hooks/useReleases';
import {Link} from '../lib/router';
import {useTheme} from '../lib/theme';

const CORE_PILLARS = [
  {
    index: '01',
    title: 'Autonomous task execution with approval gates',
    description:
      'Plan and execute multi-step desktop workflows inside Task Center while keeping explicit approval checkpoints before file changes or system commands run.',
    span: 'lg:col-span-2',
  },
  {
    index: '02',
    title: 'Push-to-talk voice interaction',
    description:
      'Speak naturally to NOVA without always-on background surveillance. Transcription stays visible and editable before execution.',
    span: 'lg:col-span-1',
  },
  {
    index: '03',
    title: 'Context intelligence & local memory',
    description:
      'Optionally share active window context or local memory entries with granular switches—and inspect or clear stored facts at any time.',
    span: 'lg:col-span-1',
  },
  {
    index: '04',
    title: 'Bring-your-own AI provider & local privacy controls',
    description:
      'Connect your preferred cloud API or local inference endpoint directly on Windows. NOVA-AI does not force a mandatory cloud proxy or harvest your keys.',
    span: 'lg:col-span-2',
  },
];

const PRODUCT_BENEFITS = [
  {
    title: 'Stays out of your way until summoned',
    detail:
      'Anchored cleanly at the top edge of your Windows screen as WindowsNotch—no cluttered sidebar or extra browser tab competing for window space.',
  },
  {
    title: 'Human authority on every sensitive step',
    detail:
      'Task Center separates read-only planning from write actions so you inspect exact targets and approve or cancel before anything changes on disk.',
  },
  {
    title: 'Verified official releases via GitHub',
    detail:
      'Installers link directly to the official fatim250/NOVA-AI GitHub Releases endpoint with SHA-256 verification guidance and transparent changelogs.',
  },
  {
    title: 'Desktop independence by design',
    detail:
      'Run NOVA locally today with zero required account. Future optional NOVA Cloud sync services will never lock down local desktop usage.',
  },
];

export function HomePage() {
  const {data: releaseData} = useReleases();
  const {theme, toggleTheme} = useTheme();

  const liveVersionLabel = releaseData?.latestStable
    ? `Latest stable ${releaseData.latestStable.tagName}`
    : `Development target v${SITE_CONFIG.targetVersion}`;

  return (
    <div>
      {/* 1. Hero Proposition */}
      <section className="pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>NOVA-AI for Windows 10 & 11</span>
              <span aria-hidden="true">·</span>
              <span>WindowsNotch & WindowsNotchPro</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums-mono">{liveVersionLabel}</span>
            </div>

            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white">
              {SITE_CONFIG.tagline}
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              A quiet, privacy-conscious AI desktop assistant built natively for Windows. Summon NOVA from the top of your screen for voice commands, context-aware help, and multi-step autonomous tasks governed by explicit local approvals.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/download"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-3 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A0C10]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download for Windows
              </Link>

              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11141B] hover:bg-slate-50 dark:hover:bg-[#171C26] px-5 py-3 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors duration-150 whitespace-nowrap"
              >
                Explore capabilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    Switch to light theme
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    Switch to dark theme
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Dominant 16:9 Focal Visual */}
          <div className="mt-12 lg:mt-14">
            <MediaFrame
              src={GENERATED_VISUALS.heroWorkstation}
              alt="Minimalist Windows desktop workstation illustrating NOVA-AI's calm top-edge WindowsNotch placement"
              caption="Architectural environment view — NOVA-AI anchors cleanly at the top center of your Windows display to keep work uncluttered."
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. Product Introduction: WindowsNotch & WindowsNotchPro */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20 lg:py-24 bg-white dark:bg-[#0D1016]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Two Focused Desktop Editions
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Built for focused Windows workflows—without turning your PC into a noisy dashboard
                </h2>
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  NOVA-AI ships as two clear desktop builds so you can start lightweight with WindowsNotch or adopt full multi-step Task Center workflows with WindowsNotchPro.
                </p>
              </div>

              <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                    {SITE_CONFIG.editions.standard.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {SITE_CONFIG.editions.standard.summary}
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                    {SITE_CONFIG.editions.pro.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {SITE_CONFIG.editions.pro.summary}
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    to="/download"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    Compare builds and check latest GitHub releases
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex">
              <MediaFrame
                src={GENERATED_VISUALS.editionsWorkspace}
                alt="Quiet software studio workstation representing NOVA-AI's disciplined desktop productivity philosophy"
                caption="Designed for engineers, writers, and analysts who want dependable desktop automation under local supervision."
                aspectClass="aspect-[16/10] lg:h-full"
                className="w-full flex flex-col justify-between"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Demonstrations & Interactive Walkthroughs */}
      <ProductDemoShowcase compact />

      {/* 4. Asymmetric Core Capabilities Bento */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20 lg:py-24 bg-white dark:bg-[#0D1016]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Capabilities · Version 4.1.0 Target
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Designed for practical daily control
              </h2>
            </div>
            <Link
              to="/features"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View all 8 feature areas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CORE_PILLARS.map((item) => (
              <article
                key={item.index}
                className={`${item.span} rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#11141B] p-6 sm:p-8 flex flex-col justify-between`}
              >
                <div className="space-y-3">
                  <span className="text-xs font-medium tabular-nums-mono text-slate-500 dark:text-slate-400">
                    {item.index}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Editorial visual proof row: Voice & Privacy */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <MediaFrame
              src={GENERATED_VISUALS.voiceDesk}
              alt="Compact desktop microphone and matte keyboard illustrating deliberate push-to-talk voice workflows"
              caption="Deliberate voice capture — microphone input activates only when you invoke it, with editable transcription."
              aspectClass="aspect-[4/3]"
            />
            <MediaFrame
              src={GENERATED_VISUALS.privacyArchitecture}
              alt="Layered frosted glass and brushed titanium panels representing NOVA-AI's local privacy and approval boundaries"
              caption="Layered local boundaries — your AI provider keys, context permissions, and memory remain on your Windows PC."
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* 5. Product Benefits & Trust Guarantees */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Engineering Guarantees
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Why users trust NOVA-AI on their primary computer
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 border-t border-slate-200 dark:border-slate-800 pt-8">
            {PRODUCT_BENEFITS.map((benefit, idx) => (
              <div key={benefit.title} className="space-y-2">
                <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                  0{idx + 1}. {benefit.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  {benefit.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Early Community & Open Source Invitation */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20 lg:py-24 bg-white dark:bg-[#0D1016]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#11141B] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Early Community · Open Development
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Help shape NOVA-AI 4.1.0 from the ground up
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Register for early-access release updates, suggest workflow improvements, or inspect the source repository directly on GitHub. We never request passwords or API keys.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/community"
                className="inline-flex items-center justify-center rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap"
              >
                Join early community
              </Link>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#151A24] hover:bg-slate-50 dark:hover:bg-[#1C2230] px-4 py-3 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors whitespace-nowrap"
              >
                GitHub Repository
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
