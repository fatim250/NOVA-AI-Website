import {useState} from 'react';
import {ArrowRight, ExternalLink} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {Link} from '../lib/router';

type RoadmapStage = 'all' | 'current' | 'planned' | 'community' | 'completed';

interface RoadmapItem {
  id: string;
  stage: Exclude<RoadmapStage, 'all'>;
  stageLabel: string;
  target: string;
  title: string;
  description: string;
  scope: string;
}

const ROADMAP_ITEMS: RoadmapItem[] = [
  // Current development (v4.1.0)
  {
    id: 'cur-task-center',
    stage: 'current',
    stageLabel: 'Current development',
    target: 'v4.1.0 target',
    title: 'Task Center approval workflow refinement',
    description:
      'Clearer step previews, target path highlighting, and instant pause/cancel controls for multi-step autonomous tasks in WindowsNotchPro.',
    scope: 'WindowsNotchPro',
  },
  {
    id: 'cur-updater',
    stage: 'current',
    stageLabel: 'Current development',
    target: 'v4.1.0 target',
    title: 'Built-in GitHub Releases updater',
    description:
      'In-app release check against official fatim250/NOVA-AI GitHub Releases with changelog previews and settings preservation.',
    scope: 'WindowsNotch & Pro',
  },
  {
    id: 'cur-privacy-exclusions',
    stage: 'current',
    stageLabel: 'Current development',
    target: 'v4.1.0 target',
    title: 'Per-application context exclusion controls',
    description:
      'Define sensitive Windows applications where active-window and clipboard context reading automatically suspends.',
    scope: 'WindowsNotch & Pro',
  },
  {
    id: 'cur-history-search',
    stage: 'current',
    stageLabel: 'Current development',
    target: 'v4.1.0 target',
    title: 'Local task history search & selective purge',
    description:
      'Filter prior autonomous runs by outcome or date and remove individual entries locally with one action.',
    scope: 'WindowsNotchPro',
  },

  // Planned features
  {
    id: 'plan-nova-cloud',
    stage: 'planned',
    stageLabel: 'Planned',
    target: 'Future · Optional SaaS',
    title: 'Optional NOVA Cloud encrypted sync',
    description:
      'Opt-in encrypted synchronization for settings, shortcuts, and memory across multiple Windows devices while keeping local standalone use permanent.',
    scope: 'NOVA Cloud (Planned)',
  },
  {
    id: 'plan-team-workspaces',
    stage: 'planned',
    stageLabel: 'Planned',
    target: 'Future · Business Edition',
    title: 'Team workspaces & policy templates',
    description:
      'Shared approval guardrails, approved workflow playbooks, and enterprise MSI packaging for Windows fleets.',
    scope: 'Business Edition (Planned)',
  },
  {
    id: 'plan-local-voice',
    stage: 'planned',
    stageLabel: 'Planned',
    target: 'Post-4.1.0',
    title: 'Expanded local offline speech-to-text models',
    description:
      'Broader support for fully local voice transcription backends so voice workflows can run completely offline.',
    scope: 'WindowsNotch & Pro',
  },

  // Community suggestions
  {
    id: 'com-plugin-sdk',
    stage: 'community',
    stageLabel: 'Community suggestion',
    target: 'Under review',
    title: 'Documented local tool & action templates',
    description:
      'Allow power users to define safe, reusable local command templates with strict parameter schemas inside Task Center.',
    scope: 'WindowsNotchPro',
  },
  {
    id: 'com-multimonitor',
    stage: 'community',
    stageLabel: 'Community suggestion',
    target: 'Under review',
    title: 'Per-monitor notch follow mode',
    description:
      'Option for the WindowsNotch trigger bar to follow the display with the active cursor on multi-monitor rigs.',
    scope: 'WindowsNotch & Pro',
  },

  // Completed milestones
  {
    id: 'done-notch-core',
    stage: 'completed',
    stageLabel: 'Completed',
    target: 'Foundation',
    title: 'Native WindowsNotch desktop interface',
    description:
      'Low-footprint top-edge desktop bar engineered for Windows 10 and 11 with rapid keyboard and hover invocation.',
    scope: 'WindowsNotch & Pro',
  },
  {
    id: 'done-voice-byok',
    stage: 'completed',
    stageLabel: 'Completed',
    target: 'Foundation',
    title: 'Push-to-talk voice & bring-your-own AI providers',
    description:
      'Direct local configuration for user-supplied AI provider keys and local model endpoints without mandatory NOVA proxy routing.',
    scope: 'WindowsNotch & Pro',
  },
  {
    id: 'done-pro-split',
    stage: 'completed',
    stageLabel: 'Completed',
    target: 'v4.x series',
    title: 'WindowsNotch and WindowsNotchPro architecture split',
    description:
      'Clear separation between the streamlined core assistant and the extended autonomous Task Center edition.',
    scope: 'WindowsNotch & Pro',
  },
];

export function RoadmapPage() {
  const [stage, setStage] = useState<RoadmapStage>('all');

  const filtered = ROADMAP_ITEMS.filter((item) => stage === 'all' || item.stage === stage);

  return (
    <div>
      {/* Header */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Public Roadmap · Current Development Target v{SITE_CONFIG.targetVersion}
            </p>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-white">
              Transparent progress, honest timelines
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Follow what is actively engineered for version 4.1.0, what is planned for future releases, what the community is suggesting, and what is already shipped.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter roadmap by stage"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#11141B] p-1"
            >
              {(
                [
                  {key: 'all', label: 'All milestones'},
                  {key: 'current', label: 'Current development'},
                  {key: 'planned', label: 'Planned'},
                  {key: 'community', label: 'Community suggestions'},
                  {key: 'completed', label: 'Completed'},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStage(tab.key)}
                  aria-pressed={stage === tab.key}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    stage === tab.key
                      ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <Link
              to="/community#feature-request"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap"
            >
              Suggest a feature
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Roadmap Items */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-7 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span
                    className={
                      item.stage === 'current'
                        ? 'font-medium text-blue-700 dark:text-blue-400'
                        : 'font-medium text-slate-600 dark:text-slate-300'
                    }
                  >
                    {item.stageLabel} <span aria-hidden="true">·</span> {item.target}
                  </span>
                  <span>{item.scope}</span>
                </div>

                <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                Want to influence the next milestone?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Submit structured feature requests on the Community page or join technical discussions on GitHub.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/community"
                className="inline-flex items-center justify-center rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap"
              >
                Open Community forms
              </Link>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#181D27] transition-colors whitespace-nowrap"
              >
                View GitHub
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
