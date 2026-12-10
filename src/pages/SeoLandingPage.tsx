import {ArrowRight, Check, Download} from 'lucide-react';
import {Link} from '../lib/router';

export type SeoTopicKey =
  | 'ai-desktop-assistant'
  | 'windows-productivity-assistant'
  | 'autonomous-task-assistant'
  | 'ai-powered-desktop-productivity';

interface SeoTopicContent {
  kicker: string;
  headline: string;
  lead: string;
  whyNovaHeading: string;
  whyNovaBody: string;
  highlights: Array<{title: string; detail: string}>;
  honestyNote: string;
}

const SEO_TOPICS: Record<SeoTopicKey, SeoTopicContent> = {
  'ai-desktop-assistant': {
    kicker: 'AI Desktop Assistant · Windows 10 & 11',
    headline: 'An AI desktop assistant that respects your screen and your privacy',
    lead: 'NOVA-AI integrates directly into Windows through WindowsNotch and WindowsNotchPro—giving you instant text and voice assistance without living inside browser tabs or handing control to a mandatory cloud account.',
    whyNovaHeading: 'Built natively around Windows workflows',
    whyNovaBody:
      'Instead of wrapping a generic web chat in a heavy window, NOVA anchors quietly at the top edge of your monitor. Summon it with a keyboard shortcut or push-to-talk voice trigger, choose your preferred hosted or local AI model, and keep full visibility over context permissions.',
    highlights: [
      {
        title: 'Bring your own AI providers',
        detail: 'Connect hosted APIs or local OpenAI-compatible inference servers directly on your Windows PC.',
      },
      {
        title: 'Granular local privacy controls',
        detail: 'Toggle active-window context, clipboard reading, and local memory independently—with app exclusions.',
      },
      {
        title: 'Verified official distribution',
        detail: 'Download directly from official fatim250/NOVA-AI GitHub Releases with SHA-256 verification steps.',
      },
    ],
    honestyNote:
      'NOVA-AI requires your own configured AI provider key or local model endpoint. No hidden proxy fees or forced NOVA subscriptions apply.',
  },
  'windows-productivity-assistant': {
    kicker: 'Windows Productivity Assistant · WindowsNotch',
    headline: 'Stay in focus with a quiet Windows productivity assistant',
    lead: 'WindowsNotch keeps voice commands, quick lookup prompts, and context-aware assistance anchored cleanly at the top of your display so you stop context-switching away from editors, documents, and terminals.',
    whyNovaHeading: 'Low visual friction for daily desktop work',
    whyNovaBody:
      'Productivity tools fail when they demand constant window management. WindowsNotch collapses cleanly when idle, expands on demand, and lets WindowsNotchPro users review multi-step tasks in Task Center whenever deeper workflow execution is needed.',
    highlights: [
      {
        title: 'Instant keyboard or voice invocation',
        detail: 'Trigger NOVA from any Windows application and dismiss it cleanly with Escape.',
      },
      {
        title: 'Local memory you can inspect',
        detail: 'Store recurring workspace preferences locally and edit or clear entries whenever you choose.',
      },
      {
        title: 'Built-in update awareness',
        detail: 'Stay current with official GitHub releases while preserving your local configuration.',
      },
    ],
    honestyNote:
      'Designed specifically for 64-bit Windows 10 (1903+) and Windows 11 desktop environments.',
  },
  'autonomous-task-assistant': {
    kicker: 'Autonomous Task Assistant · WindowsNotchPro',
    headline: 'Multi-step autonomous tasks with human approval at every boundary',
    lead: 'WindowsNotchPro brings structured task planning and Task Center governance to Windows—letting NOVA organize multi-step desktop workflows while pausing for explicit confirmation before modifying files or running commands.',
    whyNovaHeading: 'Transparency instead of black-box automation',
    whyNovaBody:
      'True desktop utility requires trust. Before sensitive actions run, Task Center displays the planned steps in plain language, distinguishes read-only inspection from system writes, and logs every approval decision locally for review.',
    highlights: [
      {
        title: 'Inspectable step plans',
        detail: 'See ordered task steps before execution begins, with pause and cancel controls at every stage.',
      },
      {
        title: 'Explicit approval gates',
        detail: 'Confirm or reject exact file paths and commands prior to execution.',
      },
      {
        title: 'Local task history',
        detail: 'Review prior runs and delete logs locally without sending operational history to a remote server.',
      },
    ],
    honestyNote:
      'Multi-step Task Center refinements are part of the active v4.1.0 development target for WindowsNotchPro.',
  },
  'ai-powered-desktop-productivity': {
    kicker: 'AI-Powered Desktop Productivity · NOVA-AI',
    headline: 'AI-powered desktop productivity—without surrendering local ownership',
    lead: 'Combine voice interaction, context intelligence, and structured task execution on Windows while keeping your API keys, memory, and operational logs firmly on your own machine.',
    whyNovaHeading: 'Practical today, ready for optional cloud continuity tomorrow',
    whyNovaBody:
      'NOVA-AI Community Edition is free to download and run independently today. As optional NOVA Cloud sync services take shape in the future, local desktop operation will remain permanently standalone and unencumbered.',
    highlights: [
      {
        title: 'Two clear editions',
        detail: 'Start lightweight with WindowsNotch or step up to Task Center workflows in WindowsNotchPro.',
      },
      {
        title: 'Offline-capable model routing',
        detail: 'Pair NOVA with local inference servers when working on confidential files.',
      },
      {
        title: 'Open roadmap & early community',
        detail: 'Follow version 4.1.0 milestones publicly and submit workflow requests directly to maintainers.',
      },
    ],
    honestyNote:
      'All capability claims on this site distinguish clearly between currently available desktop features and planned future services.',
  },
};

export function SeoLandingPage({topic}: {topic: SeoTopicKey}) {
  const content = SEO_TOPICS[topic];

  return (
    <div>
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {content.kicker}
            </p>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-white">
              {content.headline}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              {content.lead}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/download"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download NOVA-AI
              </Link>
              <Link
                to="/features"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                Explore all capabilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 dark:border-slate-800/80 py-16 bg-white dark:bg-[#0D1016]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              {content.whyNovaHeading}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {content.whyNovaBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#11141B] p-6 space-y-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 mt-1 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#11141B] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
              Scope note: {content.honestyNote}
            </p>
            <Link
              to="/docs"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Read documentation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
