import {useState} from 'react';
import {ArrowRight, Check, Minus} from 'lucide-react';
import {PageHeader, RevealSection} from '../components/MotionPrimitives';
import {NovaDesktopStage} from '../components/NovaDesktopStage';
import {ProductDemoShowcase} from '../components/ProductDemoShowcase';
import {useReleases} from '../hooks/useReleases';
import {Link} from '../lib/router';

type EditionFilter = 'all' | 'standard' | 'pro';

interface FeatureDetail {
  id: string;
  number: string;
  title: string;
  edition: 'WindowsNotch & Pro' | 'WindowsNotchPro';
  editionFilter: 'standard' | 'pro';
  status: 'Available in desktop app' | 'Available in v4.1.0';
  summary: string;
  capabilities: string[];
  controlGuarantee: string;
}

const FEATURES: FeatureDetail[] = [
  {
    id: 'autonomous-tasks',
    number: '01',
    title: 'Autonomous task execution',
    edition: 'WindowsNotchPro',
    editionFilter: 'pro',
    status: 'Available in v4.1.0',
    summary:
      'Delegate multi-step Windows workflows—organizing project folders, drafting documents from local notes, or chaining desktop utilities—through structured execution plans.',
    capabilities: [
      'Breaks goals into ordered, human-readable steps prior to running',
      'Supports pausing, canceling, or inspecting intermediate outputs at any point',
      'Separates read-only inspection steps from mutating file or command steps',
    ],
    controlGuarantee: 'No destructive step executes without passing your configured approval policy.',
  },
  {
    id: 'task-center',
    number: '02',
    title: 'Task Center',
    edition: 'WindowsNotchPro',
    editionFilter: 'pro',
    status: 'Available in v4.1.0',
    summary:
      'A dedicated local control surface for active runs, pending approvals, and historical task logs—keeping automation transparent rather than hidden in the background.',
    capabilities: [
      'Live progress timeline for queued, running, waiting-for-approval, and finished tasks',
      'One-click approve or reject dialogs showing exact target files and commands',
      'Searchable local run history with full export and selective delete controls',
    ],
    controlGuarantee: 'All task execution records live locally on your computer unless you opt into future cloud sync.',
  },
  {
    id: 'voice-interaction',
    number: '03',
    title: 'Voice interaction',
    edition: 'WindowsNotch & Pro',
    editionFilter: 'standard',
    status: 'Available in desktop app',
    summary:
      'Speak requests naturally using push-to-talk or explicit activation controls directly from the top-edge WindowsNotch interface.',
    capabilities: [
      'Explicit microphone activation with unmistakable visual state in the notch',
      'Editable speech-to-text transcript before submitting sensitive actions',
      'Optional concise spoken responses with instant mute override',
    ],
    controlGuarantee: 'Audio capture activates only on user trigger—never silent ambient recording.',
  },
  {
    id: 'context-intelligence',
    number: '04',
    title: 'Context intelligence',
    edition: 'WindowsNotch & Pro',
    editionFilter: 'standard',
    status: 'Available in desktop app',
    summary:
      'Help NOVA understand what you are working on—such as the active application window or selected text—strictly within the scopes you enable.',
    capabilities: [
      'Per-scope permissions for active window title, clipboard text, and screen region capture',
      'Quick toggle to run a zero-context prompt whenever working with sensitive material',
      'App exclusion rules to block context reading in password managers or banking apps',
    ],
    controlGuarantee: 'Disabled context scopes are blocked at the local client layer before any model call.',
  },
  {
    id: 'memory',
    number: '05',
    title: 'Local memory',
    edition: 'WindowsNotch & Pro',
    editionFilter: 'standard',
    status: 'Available in desktop app',
    summary:
      'Retain helpful preferences, recurring workspace paths, and formatting conventions locally so you avoid repeating routine instructions.',
    capabilities: [
      'Human-readable local memory store that you can browse, edit, or prune manually',
      'Session-only incognito mode when you want zero persistence for a conversation',
      'Instant one-action clear for individual facts or full memory reset',
    ],
    controlGuarantee: 'Memory is stored locally on your machine; nothing is uploaded for third-party model training by NOVA-AI.',
  },
  {
    id: 'ai-providers',
    number: '06',
    title: 'AI provider integration',
    edition: 'WindowsNotch & Pro',
    editionFilter: 'standard',
    status: 'Available in desktop app',
    summary:
      'Choose the AI models that best match your accuracy, latency, cost, and privacy requirements instead of being locked into a single vendor.',
    capabilities: [
      'Configure your own API credentials for major hosted AI providers directly on Windows',
      'Connect local OpenAI-compatible inference servers (such as Ollama or LM Studio) for offline workflows',
      'Switch active provider profiles cleanly without reconfiguring your desktop shortcuts',
    ],
    controlGuarantee: 'Your API keys remain local to your Windows installation and are never sent to NOVA-AI servers.',
  },
  {
    id: 'privacy-controls',
    number: '07',
    title: 'Privacy controls',
    edition: 'WindowsNotch & Pro',
    editionFilter: 'standard',
    status: 'Available in desktop app',
    summary:
      'Clear, centralized privacy governance built into NOVA from day one—giving you visibility over permissions, local storage, and network requests.',
    capabilities: [
      'Granular switches for microphone, clipboard, active-window reading, and local memory',
      'Zero mandatory user account or telemetry requirement to run WindowsNotch',
      'Plain-language explanation of what leaves your machine when invoking a cloud provider',
    ],
    controlGuarantee: 'Privacy defaults favor minimal exposure; sensitive permissions stay opt-in.',
  },
  {
    id: 'builtin-updates',
    number: '08',
    title: 'Built-in updates',
    edition: 'WindowsNotch & Pro',
    editionFilter: 'standard',
    status: 'Available in v4.1.0',
    summary:
      'Stay current with official NOVA-AI releases from GitHub without hunting for installers or losing your local configuration.',
    capabilities: [
      'Checks official GitHub Releases for stable updates matching your installed edition',
      'Shows full release notes and version summary before you choose to install',
      'Preserves local provider settings, privacy preferences, and memory across upgrades',
    ],
    controlGuarantee: 'Updates install only when you confirm—never interrupting active work silently.',
  },
];

const COMPARISON_ROWS: Array<{
  capability: string;
  standard: boolean;
  pro: boolean;
}> = [
  {capability: 'Top-edge WindowsNotch interface (Windows 10 & 11)', standard: true, pro: true},
  {capability: 'Push-to-talk voice interaction & text commands', standard: true, pro: true},
  {capability: 'Bring-your-own AI provider & local model endpoints', standard: true, pro: true},
  {capability: 'Granular local privacy controls & context scopes', standard: true, pro: true},
  {capability: 'Local memory inspection & reset', standard: true, pro: true},
  {capability: 'Built-in GitHub Releases update checks', standard: true, pro: true},
  {capability: 'Multi-step autonomous task planning', standard: false, pro: true},
  {capability: 'Task Center with step-by-step approval checkpoints', standard: false, pro: true},
  {capability: 'Searchable local task execution history', standard: false, pro: true},
];

export function FeaturesPage() {
  const [filter, setFilter] = useState<EditionFilter>('all');
  const {data: releaseData} = useReleases();

  const visibleFeatures = FEATURES.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'standard') return item.editionFilter === 'standard';
    return item.editionFilter === 'pro';
  });

  return (
    <div>
      <PageHeader
        kicker="Product Capabilities · WindowsNotch & WindowsNotchPro"
        title="Intelligent desktop assistance built around explicit user control"
        description="Every capability in NOVA-AI follows one engineering principle: remove repetitive desktop friction while keeping permissions, providers, and approval gates transparent on your PC."
        actions={
          <Link
            to="/download"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap"
          >
            Download for Windows
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      >
        {/* Interactive edition filter */}
        <div
          role="group"
          aria-label="Filter features by edition"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white/80 dark:bg-[#10141C] p-1"
        >
          {(
            [
              {key: 'all', label: 'All capabilities (8)'},
              {key: 'standard', label: 'Core (WindowsNotch & Pro)'},
              {key: 'pro', label: 'WindowsNotchPro focus'},
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              aria-pressed={filter === tab.key}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                filter === tab.key
                  ? 'bg-slate-950 text-white dark:bg-blue-600 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </PageHeader>

      {/* Feature Architecture Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleFeatures.map((feature) => (
              <article
                key={feature.id}
                id={feature.id}
                className="rounded-xl nova-surface p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors hover:border-slate-300 dark:hover:border-white/15"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="tabular-nums-mono font-medium text-blue-700 dark:text-blue-400">
                      {feature.number}
                    </span>
                    <span>
                      {feature.edition} <span aria-hidden="true">·</span> {feature.status}
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                    {feature.title}
                  </h2>

                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {feature.summary}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {feature.capabilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Check
                          className="h-4 w-4 mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="pt-4 border-t border-slate-200/80 dark:border-white/[0.07] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Control guarantee: {feature.controlGuarantee}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Product Stage */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 bg-white dark:bg-[#0B0E14]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 space-y-8">
          <RevealSection>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                Interactive Explorer
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                Test NOVA workflows directly on the desktop stage
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Switch between WindowsNotch, WindowsNotchPro, approval checkpoints, voice interaction, and live privacy boundaries.
              </p>
            </div>
            <div className="mt-8">
              <NovaDesktopStage
                initialMode="approval-checkpoints"
                releaseTag={releaseData?.latestStable?.tagName}
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Edition Comparison Matrix */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                Edition Comparison
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                WindowsNotch vs. WindowsNotchPro
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Both applications share the same privacy-first foundation and local provider support. Choose WindowsNotchPro for Task Center and multi-step autonomous execution.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl nova-surface">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/80 dark:border-white/[0.08] text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <th className="py-4 px-5">Capability</th>
                    <th className="py-4 px-5 w-44">WindowsNotch</th>
                    <th className="py-4 px-5 w-44">WindowsNotchPro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06] text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.capability} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-5 text-slate-900 dark:text-slate-200">{row.capability}</td>
                      <td className="py-3.5 px-5">
                        {row.standard ? (
                          <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                            <Check className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                            Included
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
                            <Minus className="h-4 w-4" aria-hidden="true" />
                            Pro only
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                          <Check className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                          Included
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Complete 8-Workflow Architecture Showcase */}
      <ProductDemoShowcase />
    </div>
  );
}
