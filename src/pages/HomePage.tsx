import {motion} from 'motion/react';
import {ArrowRight, Check, Download, ExternalLink, Moon, Sun} from 'lucide-react';
import {MediaFrame} from '../components/MediaFrame';
import {NOVA_EASE, RevealSection} from '../components/MotionPrimitives';
import {NovaDesktopStage} from '../components/NovaDesktopStage';
import {GENERATED_VISUALS, SITE_CONFIG} from '../config/siteConfig';
import {formatReleaseDate, useReleases} from '../hooks/useReleases';
import {Link} from '../lib/router';
import {useTheme} from '../lib/theme';

const CORE_PILLARS = [
  {
    index: '01',
    title: 'Autonomous task execution with approval checkpoints',
    description:
      'Turn multi-step Windows work into ordered, readable plans inside Task Center. Read-only inspection stays transparent while file writes and commands wait for your explicit approval.',
    span: 'lg:col-span-2',
    linkTo: '/features#autonomous-tasks',
    linkLabel: 'Inspect Task Center',
  },
  {
    index: '02',
    title: 'Push-to-talk voice interaction',
    description:
      'Speak naturally from any app with explicit microphone controls and editable transcripts before dispatch—never silent background capture.',
    span: 'lg:col-span-1',
    linkTo: '/features#voice-interaction',
    linkLabel: 'Voice controls',
  },
  {
    index: '03',
    title: 'Context intelligence & local memory',
    description:
      'Toggle active-window awareness, clipboard access, and local preference memory independently, with app exclusion lists for sensitive software.',
    span: 'lg:col-span-1',
    linkTo: '/features#privacy-controls',
    linkLabel: 'Privacy boundaries',
  },
  {
    index: '04',
    title: 'Bring-your-own AI providers & local inference',
    description:
      'Connect your preferred cloud APIs or local OpenAI-compatible servers directly on your Windows PC. NOVA-AI never forces a proprietary proxy or harvests your keys.',
    span: 'lg:col-span-2',
    linkTo: '/docs#ai-providers',
    linkLabel: 'Provider setup guide',
  },
];

const ENGINEERING_GUARANTEES = [
  {
    title: 'Anchored quietly at the top of your screen',
    detail:
      'WindowsNotch stays compact until summoned by shortcut or click—keeping editors, documents, and terminals completely unobstructed.',
  },
  {
    title: 'Human authority on every mutating step',
    detail:
      'WindowsNotchPro separates read-only planning from disk writes so you approve, pause, or reject before anything changes.',
  },
  {
    title: 'Direct GitHub Releases distribution & SHA-256 checks',
    detail:
      'Every installer and checksum links directly to the official fatim250/NOVA-AI GitHub Releases feed with PowerShell verification steps.',
  },
  {
    title: 'Permanent desktop independence',
    detail:
      'Run NOVA locally today with zero required account. Planned optional NOVA Cloud sync will never lock down local Windows installations.',
  },
];

export function HomePage() {
  const {data: releaseData, loading: releasesLoading} = useReleases();
  const {theme, toggleTheme} = useTheme();

  const stableRelease = releaseData?.latestStable ?? null;
  const releaseSummary = releasesLoading
    ? 'Checking official GitHub Releases...'
    : stableRelease
      ? `Latest stable ${stableRelease.tagName} · Published ${formatReleaseDate(stableRelease.publishedAt)} · Windows x64`
      : `Development target v${SITE_CONFIG.targetVersion} · Windows 10 & 11 x64`;

  return (
    <div>
      {/* 1. Flagship Hero Section with Interactive Product Centerpiece */}
      <section className="relative overflow-hidden nova-hero-atmosphere pt-16 pb-24 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          {/* Editorial Center-Weighted Hero Proposition */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.34, ease: NOVA_EASE}}
            className="mx-auto max-w-3xl text-center space-y-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
              <span className="text-blue-700 dark:text-blue-400">NOVA-AI for Windows</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums-mono">{releaseSummary}</span>
            </div>

            <h1 className="text-[clamp(2.5rem,5.2vw,4.15rem)] font-bold leading-[1.05] tracking-[-0.035em] text-slate-950 dark:text-white">
              {SITE_CONFIG.tagline}
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Meet NOVA-AI — an intelligent Windows desktop assistant designed to help you think, organize and execute tasks while keeping you in control.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/download"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-6 py-3 text-sm font-medium text-white shadow-[0_2px_10px_rgba(37,99,235,0.28)] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090B10]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download for Windows
              </Link>

              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] px-6 py-3 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors duration-150 whitespace-nowrap"
              >
                Explore NOVA
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Quiet Release Verification & Theme Line */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <a
                href={stableRelease?.htmlUrl || SITE_CONFIG.githubReleasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              >
                Verify on GitHub Releases
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <span>WindowsNotch & WindowsNotchPro</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-200 transition-colors whitespace-nowrap"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    Light theme
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    Dark theme
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Large Interactive Product Demonstration Centerpiece */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.42, delay: 0.1, ease: NOVA_EASE}}
            className="mt-12 lg:mt-16"
          >
            <NovaDesktopStage
              initialMode="windowsnotchpro"
              releaseTag={stableRelease?.tagName}
            />
          </motion.div>
        </div>
      </section>

      {/* 2. Two Focused Desktop Editions */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 lg:py-28 bg-white dark:bg-[#0B0E14]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                  Two Native Windows Editions
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                  Start lightweight or step up to full Task Center autonomy
                </h2>
              </div>
              <Link
                to="/download"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Open Download Center
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* WindowsNotch */}
              <article className="rounded-xl nova-surface p-7 sm:p-9 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Core Desktop Assistant</span>
                    <span className="tabular-nums-mono">
                      {stableRelease ? stableRelease.tagName : `v${SITE_CONFIG.targetVersion}`}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {SITE_CONFIG.editions.standard.name}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {SITE_CONFIG.editions.standard.summary}
                  </p>
                  <ul className="space-y-2.5 pt-2 text-sm text-slate-700 dark:text-slate-300">
                    {[
                      'Compact top-edge Windows notch interface',
                      'Push-to-talk voice & instant prompt dispatch',
                      'Bring-your-own cloud API or local inference server',
                      'Granular local privacy & context scope toggles',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 mt-0.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.07] flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums-mono truncate">
                    {stableRelease?.windowsNotchAssets[0]?.name || 'Official GitHub Release · Win x64'}
                  </span>
                  <Link
                    to="/download"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-950 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    Download
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* WindowsNotchPro */}
              <article className="rounded-xl border border-blue-600/35 dark:border-blue-500/35 bg-white dark:bg-[#101520] p-7 sm:p-9 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-blue-700 dark:text-blue-400">
                      Extended Autonomous Workflow Suite
                    </span>
                    <span className="tabular-nums-mono text-slate-500 dark:text-slate-400">
                      {stableRelease ? stableRelease.tagName : `v${SITE_CONFIG.targetVersion}`}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {SITE_CONFIG.editions.pro.name}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {SITE_CONFIG.editions.pro.summary}
                  </p>
                  <ul className="space-y-2.5 pt-2 text-sm text-slate-700 dark:text-slate-300">
                    {[
                      'Everything included in WindowsNotch',
                      'Task Center with structured multi-step planning',
                      'Explicit human approval checkpoints before writes',
                      'Searchable local task execution history & audit trail',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 mt-0.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums-mono truncate">
                    {stableRelease?.windowsNotchProAssets[0]?.name || 'Official GitHub Release · Win x64'}
                  </span>
                  <Link
                    to="/download"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Download Pro
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 3. Asymmetric Capabilities Bento */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                  Core Architecture
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                  Built for clarity, speed, and local supervision
                </h2>
              </div>
              <Link
                to="/features"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Explore all 8 capabilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CORE_PILLARS.map((item) => (
                <article
                  key={item.index}
                  className={`${item.span} rounded-xl nova-surface p-7 sm:p-8 flex flex-col justify-between space-y-6 transition-colors duration-200 hover:border-slate-300 dark:hover:border-white/15`}
                >
                  <div className="space-y-3">
                    <span className="text-xs font-medium tabular-nums-mono text-blue-700 dark:text-blue-400">
                      {item.index}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <Link
                    to={item.linkTo}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    {item.linkLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 4. Local Privacy & Verifiable Engineering Guarantees */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 lg:py-28 bg-white dark:bg-[#0B0E14]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex">
                <MediaFrame
                  src={GENERATED_VISUALS.privacyArchitecture}
                  alt="Precision smoked glass and anodized metal architectural sculpture illustrating NOVA-AI's local privacy boundaries"
                  caption="Layered local boundaries — your keys, approvals, and local memory stay on your machine."
                  aspectClass="aspect-[4/3] lg:h-full"
                  className="w-full flex flex-col justify-between"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                    Privacy & Engineering Trust
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                    Designed for your primary Windows computer
                  </h2>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    Trust is built through clear architecture, verifiable releases, and strict permission defaults—not marketing claims.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200/80 dark:border-white/[0.07] pt-7">
                  {ENGINEERING_GUARANTEES.map((item, idx) => (
                    <div key={item.title} className="space-y-1.5">
                      <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                        0{idx + 1}. {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 5. Community & Open Source Conversion Band */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="rounded-2xl nova-surface p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                  Early Community · Open Development
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                  Download NOVA-AI or help shape what ships next
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Get verified Windows releases directly from GitHub, join the early community for release announcements, or propose roadmap workflows. We never collect passwords or AI provider keys.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/download"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download for Windows
                </Link>
                <Link
                  to="/community"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] px-5 py-3 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors whitespace-nowrap"
                >
                  Join early community
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
