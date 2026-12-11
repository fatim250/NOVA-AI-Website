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
import {PageHeader, RevealSection} from '../components/MotionPrimitives';
import {SITE_CONFIG} from '../config/siteConfig';
import {formatBytes, formatReleaseDate, useReleases} from '../hooks/useReleases';
import {Link} from '../lib/router';
import type {GitHubReleaseAsset, ParsedRelease} from '../types/nova';

const SYSTEM_REQUIREMENTS = [
  {label: 'Operating System', value: 'Windows 11 or Windows 10 (64-bit, build 1903 or later)'},
  {label: 'Architecture', value: 'Windows x64 (64-bit Intel / AMD); ARM64 via Windows emulation'},
  {label: 'Memory (RAM)', value: '4 GB minimum (8 GB+ recommended for multi-step workflows)'},
  {label: 'Storage', value: '250 MB free disk space for desktop application and local logs'},
  {label: 'Audio (Optional)', value: 'Any standard Windows microphone for push-to-talk voice commands'},
  {label: 'AI Provider', value: 'Your own cloud provider API key or a local OpenAI-compatible server'},
];

const INSTALL_STEPS = [
  {
    title: 'Download an official package from GitHub Releases',
    detail:
      'Choose WindowsNotch or WindowsNotchPro from the verified links above. Always confirm the download origin is github.com/fatim250/NOVA-AI.',
  },
  {
    title: 'Verify the SHA-256 digest in Windows PowerShell',
    detail:
      'Run Get-FileHash on your downloaded archive or installer and compare the digest against the matching .sha256 file published with the release.',
  },
  {
    title: 'Extract or run setup and review privacy defaults',
    detail:
      'Complete installation, select your display placement, and confirm optional active-window and microphone scopes before starting.',
  },
  {
    title: 'Connect your AI provider locally',
    detail:
      'Configure your preferred cloud API key or local inference endpoint inside NOVA Settings. Credentials remain strictly local to Windows.',
  },
];

function detectArchitecture(assetName: string): string {
  const lower = assetName.toLowerCase();
  if (lower.includes('arm64')) return 'Windows ARM64';
  if (lower.includes('x64') || lower.includes('win64')) return 'Windows x64';
  if (lower.includes('x86') || lower.includes('win32')) return 'Windows x86';
  return 'Windows 64-bit';
}

function EditionDownloadCard({
  title,
  subtitle,
  description,
  highlighted = false,
  assets,
  checksumAssets,
  release,
  loading,
}: {
  title: string;
  subtitle: string;
  description: string;
  highlighted?: boolean;
  assets: GitHubReleaseAsset[];
  checksumAssets: GitHubReleaseAsset[];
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
    <div
      className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 ${
        highlighted
          ? 'border border-blue-600/40 dark:border-blue-500/40 bg-white dark:bg-[#101520]'
          : 'nova-surface'
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span
            className={
              highlighted
                ? 'font-medium text-blue-700 dark:text-blue-400'
                : 'text-slate-500 dark:text-slate-400'
            }
          >
            {subtitle}
          </span>
          <span className="tabular-nums-mono text-slate-500 dark:text-slate-400">
            {release ? release.tagName : `Target v${SITE_CONFIG.targetVersion}`}
          </span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          {title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>
      </div>

      {loading ? (
        <div className="space-y-3 py-4" aria-busy="true" aria-label={`Checking ${title} release assets`}>
          <div className="h-14 w-full rounded-xl bg-slate-100 dark:bg-white/[0.06] animate-pulse" />
          <div className="h-4 w-2/3 rounded bg-slate-100 dark:bg-white/[0.06] animate-pulse" />
        </div>
      ) : assets.length > 0 ? (
        <div className="space-y-4">
          {assets.map((asset) => {
            const matchingChecksumFile = checksumAssets.find((c) =>
              c.name.toLowerCase().startsWith(asset.name.toLowerCase())
            );
            return (
              <div
                key={asset.id || asset.name}
                className="rounded-xl nova-surface-recessed p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-slate-950 dark:text-white truncate tabular-nums-mono">
                      {asset.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums-mono">
                      {detectArchitecture(asset.name)} · {formatBytes(asset.size)} · Official GitHub Asset
                    </p>
                  </div>
                  <a
                    href={asset.browserDownloadUrl}
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2.5 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>
                </div>

                {matchingChecksumFile && (
                  <div className="pt-2.5 border-t border-slate-200/80 dark:border-white/[0.07] flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-500 dark:text-slate-400 truncate tabular-nums-mono">
                      Checksum: {matchingChecksumFile.name}
                    </span>
                    <a
                      href={matchingChecksumFile.browserDownloadUrl}
                      rel="noopener noreferrer"
                      className="font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Download .sha256
                    </a>
                  </div>
                )}

                {asset.sha256 && (
                  <div className="pt-2.5 border-t border-slate-200/80 dark:border-white/[0.07] flex items-center justify-between gap-2 text-xs">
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
                          <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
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
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl nova-surface-recessed p-5 space-y-3">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            No {title} binary asset detected in the current GitHub release
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            We never invent download URLs. Open official GitHub Releases directly to inspect published files and build artifacts.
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

  const sampleFilename =
    activeRelease?.windowsNotchAssets[0]?.name || 'NOVA-WindowsNotch-v4.1.0-win-x64.zip';
  const verifyCommand = `Get-FileHash -Path ".\\${sampleFilename}" -Algorithm SHA256`;

  const detectedArch = activeRelease?.windowsNotchAssets[0]
    ? detectArchitecture(activeRelease.windowsNotchAssets[0].name)
    : 'Windows x64';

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
      <PageHeader
        kicker="Official Download Center · Live GitHub Releases API"
        title="Download NOVA-AI for Windows"
        description="Every package is retrieved dynamically from the official fatim250/NOVA-AI GitHub Releases feed with verified origins, architecture metadata, and SHA-256 verification files."
        actions={
          <>
            <button
              type="button"
              onClick={() => void refresh()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              Refresh feed
            </button>
            <a
              href={activeRelease?.htmlUrl || SITE_CONFIG.githubReleasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 px-4 py-2.5 text-sm font-medium text-white dark:text-slate-950 transition-colors whitespace-nowrap"
            >
              GitHub Releases
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </>
        }
      >
        {/* Live Release Metadata Strip */}
        <div className="rounded-xl nova-surface p-5 sm:p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Latest stable release</p>
              <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums-mono">
                {loading
                  ? 'Checking...'
                  : data?.latestStable
                    ? data.latestStable.tagName
                    : 'Not published'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Architecture</p>
              <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums-mono">
                {detectedArch}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Published date</p>
              <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums-mono">
                {activeRelease?.publishedAt ? formatReleaseDate(activeRelease.publishedAt) : 'Pending'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Official source</p>
              <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums-mono">
                fatim250/NOVA-AI
              </p>
            </div>
          </div>

          {(error || (data && data.status !== 'ok')) && (
            <div className="mt-5 pt-5 border-t border-slate-200/80 dark:border-white/[0.08] flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
              <AlertCircle className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-medium text-slate-950 dark:text-white">
                  {error ? 'Release service temporarily unreachable' : 'GitHub Releases status'}
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {error || data?.message}
                </p>
              </div>
            </div>
          )}
        </div>
      </PageHeader>

      {/* Edition Packages */}
      <section className="py-16">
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
                className="rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#10141C] px-3 py-1.5 text-sm text-slate-900 dark:text-slate-100 tabular-nums-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {data.releases.map((rel) => (
                  <option key={rel.id} value={rel.id}>
                    {rel.tagName} {rel.prerelease ? '(Pre-release)' : '(Stable)'} — {formatReleaseDate(rel.publishedAt)}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <EditionDownloadCard
              title="WindowsNotch"
              subtitle="Core Windows Assistant"
              description={SITE_CONFIG.editions.standard.summary}
              assets={activeRelease?.windowsNotchAssets ?? []}
              checksumAssets={activeRelease?.checksumAssets ?? []}
              release={activeRelease}
              loading={loading}
            />
            <EditionDownloadCard
              title="WindowsNotchPro"
              subtitle="Autonomous Workflow Suite"
              description={SITE_CONFIG.editions.pro.summary}
              highlighted
              assets={activeRelease?.windowsNotchProAssets ?? []}
              checksumAssets={activeRelease?.checksumAssets ?? []}
              release={activeRelease}
              loading={loading}
            />
          </div>

          {/* All Checksum & Manifest Assets */}
          {activeRelease &&
            (activeRelease.checksumAssets.length > 0 || activeRelease.otherAssets.length > 0) && (
              <div className="rounded-xl nova-surface p-6">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  Verification Checksums & Release Artifacts ({activeRelease.tagName})
                </h3>
                <ul className="mt-3 divide-y divide-slate-200/70 dark:divide-white/[0.07]">
                  {[...activeRelease.checksumAssets, ...activeRelease.otherAssets].map((file) => (
                    <li
                      key={file.id || file.name}
                      className="py-2.5 flex flex-wrap items-center justify-between gap-4 text-sm"
                    >
                      <span className="tabular-nums-mono text-slate-700 dark:text-slate-300">
                        {file.name}
                      </span>
                      <a
                        href={file.browserDownloadUrl}
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        Download ({formatBytes(file.size)})
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </div>
      </section>

      {/* Release Notes */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-16 bg-white dark:bg-[#0B0E14]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                Release Notes
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {activeRelease
                  ? `${activeRelease.name} (${activeRelease.tagName})`
                  : `Version ${SITE_CONFIG.targetVersion} Overview`}
              </h2>

              {activeRelease && activeRelease.body.trim().length > 0 ? (
                <div className="rounded-xl nova-surface p-6 sm:p-7">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeRelease.body}
                  </pre>
                </div>
              ) : (
                <div className="rounded-xl nova-surface p-6 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  <p>
                    Official GitHub release notes populate here verbatim whenever published on{' '}
                    <span className="tabular-nums-mono text-slate-900 dark:text-slate-200">
                      fatim250/NOVA-AI
                    </span>
                    .
                  </p>
                  <Link
                    to="/roadmap"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    Inspect full roadmap
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SHA-256 Verification, System Requirements & Installation Guide */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-6">
                <div className="rounded-xl nova-surface p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 text-slate-950 dark:text-white">
                    <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <h2 className="text-lg font-semibold tracking-tight">SHA-256 Integrity Check</h2>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Verify your downloaded Windows package in PowerShell and match the digest against the corresponding <code className="tabular-nums-mono text-slate-800 dark:text-slate-300">.sha256</code> file from GitHub Releases.
                  </p>
                  <div className="rounded-lg nova-surface-recessed p-3.5 flex items-center justify-between gap-3">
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
                          <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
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

                <div className="rounded-xl nova-surface p-6 sm:p-8 space-y-4">
                  <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                    System Requirements
                  </h2>
                  <dl className="divide-y divide-slate-200/70 dark:divide-white/[0.07] text-sm">
                    {SYSTEM_REQUIREMENTS.map((req) => (
                      <div key={req.label} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                        <dt className="font-medium text-slate-900 dark:text-slate-200">{req.label}</dt>
                        <dd className="sm:col-span-2 text-slate-600 dark:text-slate-400">{req.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-xl nova-surface p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                    Installation Guide
                  </h2>
                  <ol className="space-y-6">
                    {INSTALL_STEPS.map((step, idx) => (
                      <li key={step.title} className="space-y-1.5">
                        <p className="text-sm font-semibold text-slate-950 dark:text-white">
                          <span className="tabular-nums-mono text-blue-700 dark:text-blue-400 mr-1.5">
                            0{idx + 1}.
                          </span>
                          {step.title}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {step.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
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
                    Join Community
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
