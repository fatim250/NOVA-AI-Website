import {useState} from 'react';
import {Check, Copy, ExternalLink, Search} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {Link} from '../lib/router';

interface DocSection {
  id: string;
  number: string;
  title: string;
  summary: string;
  blocks: Array<{
    heading: string;
    body: string;
    code?: string;
    points?: string[];
  }>;
}

const DOC_SECTIONS: DocSection[] = [
  {
    id: 'installation',
    number: '01',
    title: 'Installation',
    summary:
      'Download verified WindowsNotch or WindowsNotchPro packages from official GitHub Releases and verify installer integrity prior to setup.',
    blocks: [
      {
        heading: 'Choosing your build',
        body: 'Download WindowsNotch if you want the streamlined top-edge voice and prompt assistant. Choose WindowsNotchPro if you rely on Task Center, multi-step autonomous execution, approval gates, and local task history.',
      },
      {
        heading: 'Verifying SHA-256 before running setup',
        body: 'Open Windows PowerShell in your Downloads directory and compare the file digest against the checksum published with the GitHub release.',
        code: 'Get-FileHash -Path ".\\WindowsNotch-Setup.exe" -Algorithm SHA256',
      },
      {
        heading: 'Windows SmartScreen guidance',
        body: 'New open-source Windows builds can trigger an initial SmartScreen reputation prompt before signing history accumulates. Only proceed after verifying the official GitHub origin and matching SHA-256 hash.',
      },
    ],
  },
  {
    id: 'configuration',
    number: '02',
    title: 'Configuration',
    summary:
      'Tailor notch display geometry, global keyboard shortcuts, startup behavior, and Task Center approval strictness to match your workstation.',
    blocks: [
      {
        heading: 'Notch positioning & multi-monitor setups',
        body: 'Select your primary display inside Settings > Appearance. You can choose compact auto-collapse behavior, hover delay sensitivity, and dark/light theme synchronization with Windows.',
      },
      {
        heading: 'Global shortcuts & voice triggers',
        body: 'Bind a conflict-free keyboard shortcut to open NOVA from any full-screen or windowed app, and choose between push-to-talk or manual click-to-speak microphone capture.',
      },
      {
        heading: 'Approval policy presets (WindowsNotchPro)',
        points: [
          'Strict (Recommended): Prompts for approval before any file write, shell execution, or external request.',
          'Balanced: Runs read-only inspection automatically while requiring approval for file modifications and commands.',
          'Review-only planning: Generates structured step plans without executing local tools.',
        ],
        body: 'Configure how Task Center handles multi-step autonomous tasks:',
      },
    ],
  },
  {
    id: 'ai-providers',
    number: '03',
    title: 'AI provider setup',
    summary:
      'Connect your preferred hosted AI APIs or local OpenAI-compatible inference servers directly from NOVA Settings.',
    blocks: [
      {
        heading: 'Local key storage boundary',
        body: 'API keys entered into WindowsNotch or WindowsNotchPro are stored locally on your Windows profile and sent directly to the provider endpoint you select. Never paste API keys into websites, GitHub issues, or community forms.',
      },
      {
        heading: 'Connecting local models (Offline workflow)',
        body: 'Point NOVA to a local OpenAI-compatible server (such as Ollama or LM Studio) when working with sensitive local files or offline environments.',
        code: 'Provider Type: OpenAI-Compatible Local\nBase URL:      http://127.0.0.1:11434/v1\nModel ID:      your-installed-local-model',
      },
      {
        heading: 'Switching models per workflow',
        body: 'Maintain separate provider profiles—for example, a fast lightweight model for quick voice lookups and a higher-reasoning model for multi-step Task Center plans.',
      },
    ],
  },
  {
    id: 'privacy',
    number: '04',
    title: 'Privacy controls',
    summary:
      'Understand exactly what stays on your PC, what is sent to your chosen AI provider, and how to restrict context visibility.',
    blocks: [
      {
        heading: 'Context scope boundaries',
        body: 'Active window title reading, clipboard inspection, and optional screen capture are governed by independent toggles. When toggled off, NOVA does not read or transmit those signals.',
      },
      {
        heading: 'Managing local memory & task history',
        points: [
          'Inspect stored memory entries in plain text at any time inside Settings > Memory.',
          'Toggle session-only mode when working on confidential documents.',
          'Clear individual task logs or reset local storage immediately with zero cloud delay.',
        ],
        body: 'Local memory and Task Center logs are stored under your Windows user profile:',
      },
      {
        heading: 'Application exclusion list',
        body: 'Add sensitive desktop applications (password managers, banking browsers, private key utilities) to the exclusion list so NOVA automatically disables context capture whenever those windows have focus.',
      },
    ],
  },
  {
    id: 'troubleshooting',
    number: '05',
    title: 'Troubleshooting',
    summary:
      'Resolve common Windows setup, microphone, hotkey, and provider connectivity issues cleanly.',
    blocks: [
      {
        heading: 'Microphone input not detected',
        body: 'Verify Windows Settings > Privacy & security > Microphone allows desktop apps to access your default input device, then reselect your microphone in NOVA Settings > Voice.',
      },
      {
        heading: 'Global hotkey conflict',
        body: 'If another utility (such as PowerToys or GPU overlay software) already claims your shortcut, assign a dedicated chord inside NOVA Settings > Shortcuts.',
      },
      {
        heading: 'Provider authentication or timeout errors',
        body: 'Confirm your endpoint URL, verify your provider account quota, and ensure local firewalls allow outbound HTTPS requests (or localhost loopback for local inference servers).',
      },
    ],
  },
  {
    id: 'updating',
    number: '06',
    title: 'Updating NOVA',
    summary:
      'Keep WindowsNotch and WindowsNotchPro up to date safely while preserving local preferences and privacy configurations.',
    blocks: [
      {
        heading: 'Built-in update checks (v4.1.0 target)',
        body: 'Open Settings > Updates to check official GitHub Releases for newer stable builds matching your installed edition. Release notes are shown before you confirm an upgrade.',
      },
      {
        heading: 'Manual upgrade from GitHub Releases',
        body: 'You can always download the newest installer directly from the Download page, verify its SHA-256 hash, and install over your existing version without losing local settings.',
      },
    ],
  },
];

export function DocsPage() {
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredSections = DOC_SECTIONS.filter((section) => {
    if (!normalizedQuery) return true;
    const blob = [
      section.title,
      section.summary,
      ...section.blocks.map((b) => `${b.heading} ${b.body} ${(b.points || []).join(' ')}`),
    ]
      .join(' ')
      .toLowerCase();
    return blob.includes(normalizedQuery);
  });

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="pt-14 pb-10 lg:pt-20 lg:pb-12 border-b border-slate-200 dark:border-slate-800/80">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Documentation · WindowsNotch & WindowsNotchPro
              </p>
              <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-white">
                Setup, privacy, and operations guide
              </h1>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Practical reference documentation for installing NOVA-AI on Windows, configuring providers safely, and verifying updates.
              </p>
            </div>

            <div className="w-full lg:w-80">
              <label htmlFor="docs-filter" className="sr-only">
                Filter documentation topics
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="docs-filter"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter guides (e.g. SHA-256, Ollama, privacy)"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11141B] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Docs Body */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Sticky Table of Contents */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24 space-y-6">
              <nav aria-label="Documentation chapters" className="space-y-1">
                <p className="px-3 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Chapters
                </p>
                {DOC_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#151923] hover:text-slate-950 dark:hover:text-white transition-colors"
                  >
                    <span className="text-xs tabular-nums-mono text-slate-400 dark:text-slate-500">
                      {sec.number}
                    </span>
                    <span>{sec.title}</span>
                  </a>
                ))}
              </nav>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-4 space-y-2.5 text-xs">
                <p className="font-semibold text-slate-900 dark:text-white">Need technical help?</p>
                <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                  Report reproducible bugs on GitHub Issues or send setup questions through our contact page.
                </p>
                <div className="flex flex-col gap-1.5 pt-1">
                  <a
                    href={SITE_CONFIG.githubIssuesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    GitHub Issue Tracker
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <Link
                    to="/contact"
                    className="font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                  >
                    Contact project team
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Documentation Chapters */}
          <div className="lg:col-span-9 space-y-14">
            {filteredSections.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-8 space-y-3">
                <p className="text-base font-semibold text-slate-950 dark:text-white">
                  No documentation chapters matched &ldquo;{query}&rdquo;
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Try clearing the filter or searching for installation, privacy, provider, or updates.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                >
                  Clear filter
                </button>
              </div>
            ) : (
              filteredSections.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 pb-12 border-b border-slate-200 dark:border-slate-800 last:border-b-0 space-y-6"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-medium tabular-nums-mono text-slate-500 dark:text-slate-400">
                      Chapter {section.number}
                    </span>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {section.title}
                    </h2>
                    <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
                      {section.summary}
                    </p>
                  </div>

                  <div className="space-y-6">
                    {section.blocks.map((block) => (
                      <div key={block.heading} className="space-y-2.5">
                        <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                          {block.heading}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-3xl">
                          {block.body}
                        </p>

                        {block.points && (
                          <ul className="space-y-2 pt-1 max-w-3xl">
                            {block.points.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                              >
                                <Check
                                  className="h-4 w-4 mt-0.5 shrink-0 text-blue-700 dark:text-blue-400"
                                  aria-hidden="true"
                                />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {block.code && (
                          <div className="mt-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-4 flex items-start justify-between gap-4 max-w-3xl">
                            <pre className="text-xs sm:text-sm tabular-nums-mono text-slate-800 dark:text-slate-200 overflow-x-auto whitespace-pre-wrap">
                              {block.code}
                            </pre>
                            <button
                              type="button"
                              onClick={() => void handleCopy(`${section.id}-${block.heading}`, block.code!)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white whitespace-nowrap shrink-0"
                            >
                              {copiedKey === `${section.id}-${block.heading}` ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  Copy
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
