import {useState} from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {formatBytes, formatReleaseDate, useReleases} from '../hooks/useReleases';
import {Link} from '../lib/router';
import type {GitHubReleaseAsset, ParsedRelease} from '../types/nova';

const SYSTEM_REQUIREMENTS = [
  {label: 'Operating System', value: 'Windows 11 or Windows 10 (64-bit, build 1903 or later)'},
  {label: 'Processor', value: 'x64 or ARM64 dual-core CPU (quad-core recommended for local models)'},
  {label: 'Memory (RAM)', value: '4 GB minimum (8 GB+ recommended for multi-step workflows)'},
  {label: 'Storage', value: '250 MB free disk space for desktop application and local logs'},
  {label: 'Audio (Optional)', value: 'Any standard Windows microphone for push-to-talk voice commands'},
  {label: 'AI Provider', value: 'Your own cloud provider API key or a local OpenAI-compatible server'},
];

const INSTALL_STEPS = [
  {
    title: 'Download an official asset from GitHub Releases',
    detail:
      'Choose WindowsNotch or WindowsNotchPro from the verified links above. Always confirm the download origin is github.com/fatim250/NOVA-AI.',
  },
  {
    title: 'Verify the SHA-256 checksum in PowerShell',
    detail:
      'Compare the computed hash of your downloaded installer against the official checksum published with the release before launching setup.',
  },
  {
    title: 'Run the installer and review first-run permissions',
    detail:
      'Complete setup, choose your notch placement preference, and review privacy defaults before enabling optional active-window or microphone access.',
  },
  {
    title: 'Configure your AI provider locally',
    detail:
      'Enter your chosen AI provider credentials or local endpoint inside NOVA Settings. Credentials stay on your Windows machine.',
  },
];

function EditionDownloadCard({
  title,
  subtitle,
  assets,
  release,
  loading,
}: {
  title: string;
  subtitle: string;
  assets: GitHubReleaseAsset[];
  release: ParsedRelease | null;
  loading: boolean;
}) {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const handleCopyHash = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(hash);
      window.setTimeout(() => setCopiedHash(null), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 flex flex-col justify-between space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>{subtitle}</span>
          <span className="tabular-nums-mono">
            {release ? release.tagName : `Target v${SITE_CONFIG.targetVersion}`}
          </span>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
          {title}
        </h2>
      </div>

      {loading ? (
        <div className="space-y-3 py-4" aria-busy="true" aria-label={`Checking ${title} release assets`}>
          <div className="h-11 w-full rounded-lg bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
          <div className="h-4 w-2/3 rounded bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
        </div>
      ) : assets.length > 0 ? (
        <div className="space-y-4">
          {assets.map((asset) => (
            <div
              key={asset.id || asset.name}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#0B0E14] p-4 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-950 dark:text-white truncate tabular-nums-mono">
                    {asset.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums-mono">
                    {formatBytes(asset.size)} · Verified GitHub Release Asset
                  </p>
                </div>
                <a
                  href={asset.browserDownloadUrl}
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </a>
              </div>

              {asset.sha256 && (
                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                  <code className="truncate tabular-nums-mono text-slate-600 dark:text-slate-400">
                    SHA-256: {asset.sha256}
                  </code>
                  <button
                    type="button"
                    onClick={() => void handleCopyHash(asset.sha256!)}
                    className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0"
                  >
                    {copiedHash === asset.sha256 ? (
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
      ) : (
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#0B0E14] p-5 space-y-3">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            No {title} binary asset detected in the current public API response
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            We never generate synthetic or unverified download links. Check the official GitHub Releases page directly for newly published builds or source releases.
          </p>
          <a
            href={release?.htmlUrl || SITE_CONFIG.githubReleasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
          >
            Open official GitHub Releases
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}

export function DownloadPage() {
  const {data, loading, error, refresh} = useReleases();
  const [selectedReleaseId, setSelectedReleaseId] = useState<number | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const activeRelease: ParsedRelease | null =
    (selectedReleaseId !== null
      ? data?.releases.find((r) => r.id === selectedReleaseId)
      : null) ??
    data?.latestStable ??
    data?.latestPrerelease ??
    data?.releases[0] ??
    null;

  const verifyCommand = 'Get-FileHash -Path ".\\WindowsNotch-Setup.exe" -Algorithm SHA256';

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(verifyCommand);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div>
      {/* Header + Live Release Status */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Official Distribution · Connected to GitHub Releases API
              </p>
              <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-white">
                Download NOVA-AI for Windows
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                All installers are retrieved dynamically from the official{' '}
                <a
                  href={SITE_CONFIG.githubReleasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-900 dark:text-slate-100 underline decoration-slate-300 dark:decoration-slate-700 underline-offset-4 hover:decoration-blue-600"
                >
                  fatim250/NOVA-AI
                </a>{' '}
                GitHub Releases feed. Every link points directly to GitHub—never a third-party mirror.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => void refresh()}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11141B] hover:bg-slate-50 dark:hover:bg-[#171C26] px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors disabled:opacity-60 whitespace-nowrap"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
                Refresh release feed
              </button>
              <a
                href={SITE_CONFIG.githubReleasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 px-4 py-2.5 text-sm font-medium text-white dark:text-slate-950 transition-colors whitespace-nowrap"
              >
                GitHub Releases
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Transparent live release feed status summary */}
          <div className="mt-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Latest stable release</p>
                <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums-mono">
                  {loading
                    ? 'Checking GitHub...'
                    : data?.latestStable
                      ? data.latestStable.tagName
                      : 'Pending publication'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Development target</p>
                <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums-mono">
                  v{SITE_CONFIG.targetVersion}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Published date</p>
                <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums-mono">
                  {activeRelease?.publishedAt ? formatReleaseDate(activeRelease.publishedAt) : 'Not yet published'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Source repository</p>
                <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums-mono">
                  fatim250/NOVA-AI
                </p>
              </div>
            </div>

            {(error || (data && data.status !== 'ok')) && (
              <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                <AlertCircle className="h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-medium text-slate-950 dark:text-white">
                    {error ? 'Release API temporarily unreachable' : 'Live GitHub Releases status'}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {error || data?.message}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Edition Download Cards */}
      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 space-y-6">
          {data && data.releases.length > 1 && (
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="release-selector" className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Inspect release version:
              </label>
              <select
                id="release-selector"
                value={activeRelease?.id ?? ''}
                onChange={(e) => setSelectedReleaseId(Number(e.target.value))}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11141B] px-3 py-1.5 text-sm text-slate-900 dark:text-slate-100 tabular-nums-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {data.releases.map((rel) => (
                  <option key={rel.id} value={rel.id}>
                    {rel.tagName} {rel.prerelease ? '(Pre-release)' : '(Stable)'} — {formatReleaseDate(rel.publishedAt)}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EditionDownloadCard
              title="WindowsNotch"
              subtitle="Core Windows Assistant"
              assets={activeRelease?.windowsNotchAssets ?? []}
              release={activeRelease}
              loading={loading}
            />
            <EditionDownloadCard
              title="WindowsNotchPro"
              subtitle="Autonomous Workflow Suite"
              assets={activeRelease?.windowsNotchProAssets ?? []}
              release={activeRelease}
              loading={loading}
            />
          </div>

          {/* Checksum / Other Assets if published on GitHub */}
          {activeRelease && activeRelease.checksumAssets.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                Official Checksum Files ({activeRelease.tagName})
              </h3>
              <ul className="mt-3 divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {activeRelease.checksumAssets.map((file) => (
                  <li key={file.id || file.name} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                    <span className="tabular-nums-mono text-slate-700 dark:text-slate-300">{file.name}</span>
                    <a
                      href={file.browserDownloadUrl}
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      Download checksum ({formatBytes(file.size)})
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Release Notes */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-16 bg-white dark:bg-[#0D1016]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Release Notes
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              {activeRelease ? `${activeRelease.name} (${activeRelease.tagName})` : `Upcoming Version ${SITE_CONFIG.targetVersion} Focus`}
            </h2>

            {activeRelease && activeRelease.body.trim().length > 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#11141B] p-6">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeRelease.body}
                </pre>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#11141B] p-6 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <p>
                  Published release notes will appear here verbatim as soon as a release is published on{' '}
                  <span className="tabular-nums-mono text-slate-900 dark:text-slate-200">fatim250/NOVA-AI</span>.
                </p>
                <p>
                  Current development toward <strong className="text-slate-900 dark:text-white">v4.1.0</strong> focuses on Task Center approval reliability, multi-step autonomous execution clarity, built-in release update checks, and expanded privacy scope toggles.
                </p>
                <Link
                  to="/roadmap"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                >
                  Inspect full v4.1.0 roadmap
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SHA-256 Verification + System Requirements + Installation Guide */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* SHA-256 Verification & Requirements */}
          <div className="lg:col-span-6 space-y-8">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-slate-950 dark:text-white">
                <ShieldCheck className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <h2 className="text-lg font-semibold tracking-tight">SHA-256 Verification</h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Verify your downloaded installer in Windows PowerShell and confirm the returned hash matches the digest published on the official GitHub release page.
              </p>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-[#0A0C10] p-3.5 flex items-center justify-between gap-3">
                <code className="text-xs tabular-nums-mono text-slate-800 dark:text-slate-200 overflow-x-auto">
                  {verifyCommand}
                </code>
                <button
                  type="button"
                  onClick={() => void handleCopyCommand()}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedCmd ? (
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
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                System Requirements
              </h2>
              <dl className="divide-y divide-slate-200/80 dark:divide-slate-800/80 text-sm">
                {SYSTEM_REQUIREMENTS.map((req) => (
                  <div key={req.label} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="font-medium text-slate-900 dark:text-slate-200">{req.label}</dt>
                    <dd className="sm:col-span-2 text-slate-600 dark:text-slate-400">{req.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Installation Guide */}
          <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                Installation Guide
              </h2>
              <ol className="space-y-6">
                {INSTALL_STEPS.map((step, idx) => (
                  <li key={step.title} className="space-y-1.5">
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">
                      0{idx + 1}. {step.title}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/docs"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
              >
                Full installation & troubleshooting docs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/community"
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                Need help? Join Community
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
