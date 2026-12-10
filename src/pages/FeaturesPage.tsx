import {useState} from 'react';
import {ArrowRight, Check, Minus} from 'lucide-react';
import {ProductDemoShowcase} from '../components/ProductDemoShowcase';
import {Link} from '../lib/router';

type EditionFilter = 'all' | 'standard' | 'pro';

interface FeatureDetail {
  id: string;
  number: string;
  title: string;
  edition: 'WindowsNotch & Pro' | 'WindowsNotchPro';
  editionFilter: 'standard' | 'pro';
  status: 'Available in desktop app' | 'Target in v4.1.0';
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
    status: 'Target in v4.1.0',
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
    status: 'Target in v4.1.0',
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
    status: 'Target in v4.1.0',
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
  standard: string | boolean;
  pro: string | boolean;
}> = [
  {capability: 'Top-edge WindowsNotch interface (Windows 10 & 11)', standard: true, pro: true},
  {capability: 'Push-to-talk voice interaction & text commands', standard: true, pro: true},
  {capability: 'Bring-your-own AI provider & local model endpoints', standard: true, pro: true},
  {capability: 'Granular local privacy controls & context scopes', standard: true, pro: true},
  {capability: 'Local memory inspection & reset', standard: true, pro: true},
  {capability: 'Built-in GitHub Releases updater (v4.1.0 target)', standard: true, pro: true},
  {capability: 'Multi-step autonomous task planning', standard: false, pro: true},
  {capability: 'Task Center with step-by-step approval gates', standard: false, pro: true},
  {capability: 'Searchable local task execution history', standard: false, pro: true},
];

export function FeaturesPage() {
  const [filter, setFilter] = useState<EditionFilter>('all');

  const visibleFeatures = FEATURES.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'standard') return item.editionFilter === 'standard';
    return item.editionFilter === 'pro';
  });

  return (
    <div>
      {/* Header */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Product Capabilities · Version 4.1.0 Architecture
            </p>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-white">
              Intelligent desktop assistance built around explicit user control
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Every capability in WindowsNotch and WindowsNotchPro follows one principle: automate repetitive desktop friction while keeping permissions, providers, and approvals transparent on your machine.
            </p>
          </div>

          {/* Interactive edition filter */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 pt-6">
            <div
              role="group"
              aria-label="Filter features by edition"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#11141B] p-1"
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
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === tab.key
                      ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <Link
              to="/download"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap"
            >
              Go to official downloads
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature List */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleFeatures.map((feature) => (
              <article
                key={feature.id}
                id={feature.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="tabular-nums-mono">{feature.number}</span>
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
                          className="h-4 w-4 mt-0.5 shrink-0 text-blue-700 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Control guarantee: {feature.controlGuarantee}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Edition Comparison Matrix */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20 bg-white dark:bg-[#0D1016]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Edition Comparison
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              WindowsNotch vs. WindowsNotchPro
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Both applications share the same privacy-first architecture and local provider support. Choose WindowsNotchPro when you want Task Center and multi-step autonomous execution.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#11141B]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <th className="py-4 px-5">Capability</th>
                  <th className="py-4 px-5 w-44">WindowsNotch</th>
                  <th className="py-4 px-5 w-44">WindowsNotchPro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability}>
                    <td className="py-3.5 px-5 text-slate-900 dark:text-slate-200">{row.capability}</td>
                    <td className="py-3.5 px-5">
                      {row.standard ? (
                        <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                          <Check className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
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
                        <Check className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                        Included
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Full Interactive Product Demonstration Section */}
      <ProductDemoShowcase />
    </div>
  );
}
