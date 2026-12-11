import {useState} from 'react';
import {ArrowRight, ExternalLink} from 'lucide-react';
import {PageHeader, RevealSection} from '../components/MotionPrimitives';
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
  {
    id: 'cur-task-center',
    stage: 'current',
    stageLabel: 'Current development',
    target: 'v4.1.x series',
    title: 'Task Center approval workflow refinement',
    description:
      'Clearer step previews, target path highlighting, and instant pause/cancel controls for multi-step autonomous tasks in WindowsNotchPro.',
    scope: 'WindowsNotchPro',
  },
  {
    id: 'cur-updater',
    stage: 'current',
    stageLabel: 'Current development',
    target: 'v4.1.x series',
    title: 'Built-in GitHub Releases updater',
    description:
      'In-app release check against official fatim250/NOVA-AI GitHub Releases with changelog previews and settings preservation.',
    scope: 'WindowsNotch & Pro',
  },
  {
    id: 'cur-privacy-exclusions',
    stage: 'current',
    stageLabel: 'Current development',
    target: 'v4.1.x series',
    title: 'Per-application context exclusion controls',
    description:
      'Define sensitive Windows applications where active-window and clipboard context reading automatically suspends.',
    scope: 'WindowsNotch & Pro',
  },
  {
    id: 'cur-history-search',
    stage: 'current',
    stageLabel: 'Current development',
    target: 'v4.1.x series',
    title: 'Local task history search & selective purge',
    description:
      'Filter prior autonomous runs by outcome or date and remove individual entries locally with one action.',
    scope: 'WindowsNotchPro',
  },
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
    target: 'v4.1.0',
    title: 'WindowsNotch and WindowsNotchPro dual-edition releases',
    description:
      'Published Windows x64 packages and SHA-256 verification checksums for both core and Pro editions on GitHub Releases.',
    scope: 'WindowsNotch & Pro',
  },
];

export function RoadmapPage() {
  const [stage, setStage] = useState<RoadmapStage>('all');

  const filtered = ROADMAP_ITEMS.filter((item) => stage === 'all' || item.stage === stage);

  return (
    <div>
      <PageHeader
        kicker={`Public Roadmap · Version ${SITE_CONFIG.targetVersion} & Beyond`}
        title="Transparent progress, honest milestones"
        description="Follow active engineering work, planned future capabilities, community suggestions under review, and completed milestones."
        actions={
          <Link
            to="/community#feature-request"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap"
          >
            Suggest a feature
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      >
        <div
          role="group"
          aria-label="Filter roadmap by stage"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white/80 dark:bg-[#10141C] p-1"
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
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                stage === tab.key
                  ? 'bg-slate-950 text-white dark:bg-blue-600 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </PageHeader>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-xl nova-surface p-6 sm:p-7 space-y-3 transition-colors hover:border-slate-300 dark:hover:border-white/15"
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

          <RevealSection className="mt-12">
            <div className="rounded-2xl nova-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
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
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap"
                >
                  Open Community forms
                </Link>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/[0.05] transition-colors whitespace-nowrap"
                >
                  View GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
