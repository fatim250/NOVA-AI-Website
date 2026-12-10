import React, {useState} from 'react';
import {AlertCircle, Check, ExternalLink} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import type {CommunitySubmissionResponse} from '../types/nova';

type FormTab = 'early-access' | 'feedback' | 'feature-request';

export function CommunityPage() {
  const [activeTab, setActiveTab] = useState<FormTab>('early-access');

  // Early-access state
  const [eaName, setEaName] = useState('');
  const [eaEmail, setEaEmail] = useState('');
  const [eaEdition, setEaEdition] = useState('WindowsNotchPro');
  const [eaUseCase, setEaUseCase] = useState('');
  const [eaUpdates, setEaUpdates] = useState(true);
  const [eaConsent, setEaConsent] = useState(false);
  const [eaHoneypot, setEaHoneypot] = useState('');

  // Feedback state
  const [fbName, setFbName] = useState('');
  const [fbEmail, setFbEmail] = useState('');
  const [fbEdition, setFbEdition] = useState('WindowsNotch');
  const [fbArea, setFbArea] = useState('Voice interaction');
  const [fbMessage, setFbMessage] = useState('');
  const [fbConsent, setFbConsent] = useState(false);
  const [fbHoneypot, setFbHoneypot] = useState('');

  // Feature request state
  const [frTitle, setFrTitle] = useState('');
  const [frCategory, setFrCategory] = useState('Autonomous Tasks & Task Center');
  const [frEmail, setFrEmail] = useState('');
  const [frDetails, setFrDetails] = useState('');
  const [frConsent, setFrConsent] = useState(false);
  const [frHoneypot, setFrHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [responseState, setResponseState] = useState<CommunitySubmissionResponse | null>(null);

  const switchTab = (next: FormTab) => {
    setActiveTab(next);
    setResponseState(null);
  };

  const postJson = async (endpoint: string, payload: Record<string, unknown>) => {
    setSubmitting(true);
    setResponseState(null);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as CommunitySubmissionResponse;
      setResponseState(json);
      return json.ok;
    } catch {
      setResponseState({
        ok: false,
        message: 'Could not reach the server right now. Please try again in a moment.',
      });
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleEarlyAccessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await postJson('/api/community/early-access', {
      name: eaName,
      email: eaEmail,
      editionInterest: eaEdition,
      primaryUseCase: eaUseCase,
      emailUpdates: eaUpdates,
      privacyConsent: eaConsent,
      website: eaHoneypot,
    });
    if (ok) {
      setEaName('');
      setEaEmail('');
      setEaUseCase('');
      setEaConsent(false);
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await postJson('/api/community/feedback', {
      name: fbName,
      email: fbEmail,
      edition: fbEdition,
      area: fbArea,
      message: fbMessage,
      privacyConsent: fbConsent,
      website: fbHoneypot,
    });
    if (ok) {
      setFbName('');
      setFbEmail('');
      setFbMessage('');
      setFbConsent(false);
    }
  };

  const handleFeatureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await postJson('/api/community/feature-request', {
      title: frTitle,
      category: frCategory,
      email: frEmail,
      details: frDetails,
      privacyConsent: frConsent,
      website: frHoneypot,
    });
    if (ok) {
      setFrTitle('');
      setFrEmail('');
      setFrDetails('');
      setFrConsent(false);
    }
  };

  const inputBase =
    'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-[#FAFAFB] dark:bg-[#0B0E14] px-3.5 py-2.5 text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600';

  return (
    <div>
      {/* Header */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Early Community · Open Collaboration
            </p>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-white">
              Build NOVA-AI alongside early Windows users
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Register for early-access release notes, share practical workflow feedback, suggest features for the v4.1.0+ roadmap, or contribute directly on GitHub. We collect only minimal information and never ask for passwords or API keys.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Grid: Forms + GitHub Collaboration */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Early Access / Feedback / Feature Request Forms */}
          <div
            id="feature-request"
            className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 space-y-6"
          >
            <div
              role="tablist"
              aria-label="Community submission forms"
              className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B0E14] p-1"
            >
              {(
                [
                  {id: 'early-access', label: 'Early-access registration'},
                  {id: 'feedback', label: 'Product feedback'},
                  {id: 'feature-request', label: 'Feature request'},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => switchTab(tab.id)}
                  className={`rounded-md px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {responseState && (
              <div
                role="status"
                className={`rounded-lg border p-4 text-sm flex items-start gap-3 ${
                  responseState.ok
                    ? 'border-blue-600/40 bg-blue-50/70 dark:bg-blue-950/30 text-slate-900 dark:text-slate-100'
                    : 'border-red-500/40 bg-red-50/70 dark:bg-red-950/30 text-red-900 dark:text-red-200'
                }`}
              >
                {responseState.ok ? (
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                )}
                <div className="space-y-1">
                  <p className="font-medium">{responseState.message}</p>
                  {responseState.referenceId && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums-mono">
                      Reference ID: {responseState.referenceId}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Tab 1: Early Access Registration */}
            {activeTab === 'early-access' && (
              <form onSubmit={handleEarlyAccessSubmit} className="space-y-5" noValidate>
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                    Early-access community registration
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No account password or AI provider key is ever requested here.
                  </p>
                </div>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="ea-website">Website</label>
                  <input
                    id="ea-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={eaHoneypot}
                    onChange={(e) => setEaHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="ea-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Name or GitHub handle *
                    </label>
                    <input
                      id="ea-name"
                      type="text"
                      required
                      maxLength={80}
                      value={eaName}
                      onChange={(e) => setEaName(e.target.value)}
                      placeholder="Alex Rivera"
                      className={inputBase}
                    />
                    {responseState?.fieldErrors?.name && (
                      <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="ea-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Email address *
                    </label>
                    <input
                      id="ea-email"
                      type="email"
                      required
                      maxLength={160}
                      value={eaEmail}
                      onChange={(e) => setEaEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className={inputBase}
                    />
                    {responseState?.fieldErrors?.email && (
                      <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ea-edition" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Primary edition of interest
                  </label>
                  <select
                    id="ea-edition"
                    value={eaEdition}
                    onChange={(e) => setEaEdition(e.target.value)}
                    className={inputBase}
                  >
                    <option value="WindowsNotch">WindowsNotch (Core Assistant)</option>
                    <option value="WindowsNotchPro">WindowsNotchPro (Task Center & Autonomous Workflows)</option>
                    <option value="Future NOVA Cloud">Future NOVA Cloud / Multi-device updates</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ea-usecase" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    How do you plan to use NOVA on Windows? (Optional)
                  </label>
                  <textarea
                    id="ea-usecase"
                    rows={3}
                    maxLength={400}
                    value={eaUseCase}
                    onChange={(e) => setEaUseCase(e.target.value)}
                    placeholder="e.g., Voice notes during coding, local file organization with approval gates..."
                    className={inputBase}
                  />
                  {responseState?.fieldErrors?.primaryUseCase && (
                    <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.primaryUseCase}</p>
                  )}
                </div>

                <div className="space-y-3 pt-1">
                  <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={eaUpdates}
                      onChange={(e) => setEaUpdates(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 dark:border-slate-700 accent-blue-700"
                    />
                    <span>Send occasional email notifications for official v4.1.0 releases and early previews (optional, opt-out anytime).</span>
                  </label>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={eaConsent}
                      onChange={(e) => setEaConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 dark:border-slate-700 accent-blue-700"
                    />
                    <span>
                      I consent to NOVA-AI storing this registration strictly for early community communications and never selling or sharing my email with third parties. *
                    </span>
                  </label>
                  {responseState?.fieldErrors?.privacyConsent && (
                    <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.privacyConsent}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  {submitting ? 'Submitting...' : 'Register for early community'}
                </button>
              </form>
            )}

            {/* Tab 2: Product Feedback */}
            {activeTab === 'feedback' && (
              <form onSubmit={handleFeedbackSubmit} className="space-y-5" noValidate>
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                    Share product feedback
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Tell us what works smoothly and where WindowsNotch or WindowsNotchPro can improve.
                  </p>
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="fb-website">Website</label>
                  <input
                    id="fb-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={fbHoneypot}
                    onChange={(e) => setFbHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="fb-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Name (Optional)
                    </label>
                    <input
                      id="fb-name"
                      type="text"
                      maxLength={80}
                      value={fbName}
                      onChange={(e) => setFbName(e.target.value)}
                      placeholder="Optional"
                      className={inputBase}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="fb-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Email for follow-up (Optional)
                    </label>
                    <input
                      id="fb-email"
                      type="email"
                      maxLength={160}
                      value={fbEmail}
                      onChange={(e) => setFbEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className={inputBase}
                    />
                    {responseState?.fieldErrors?.email && (
                      <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="fb-edition" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Edition
                    </label>
                    <select
                      id="fb-edition"
                      value={fbEdition}
                      onChange={(e) => setFbEdition(e.target.value)}
                      className={inputBase}
                    >
                      <option value="WindowsNotch">WindowsNotch</option>
                      <option value="WindowsNotchPro">WindowsNotchPro</option>
                      <option value="Website / Docs">Website & Documentation</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="fb-area" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Focus area
                    </label>
                    <select
                      id="fb-area"
                      value={fbArea}
                      onChange={(e) => setFbArea(e.target.value)}
                      className={inputBase}
                    >
                      <option value="Voice interaction">Voice interaction</option>
                      <option value="Task Center & Approvals">Task Center & Approvals</option>
                      <option value="Privacy & Local Memory">Privacy & Local Memory</option>
                      <option value="AI Provider Setup">AI Provider Setup</option>
                      <option value="Installation & Updates">Installation & Updates</option>
                      <option value="General">General usability</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="fb-message" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Feedback *
                  </label>
                  <textarea
                    id="fb-message"
                    rows={4}
                    required
                    maxLength={2000}
                    value={fbMessage}
                    onChange={(e) => setFbMessage(e.target.value)}
                    placeholder="Share concrete observations from your Windows workflow (never paste API keys)..."
                    className={inputBase}
                  />
                  {responseState?.fieldErrors?.message && (
                    <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.message}</p>
                  )}
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={fbConsent}
                    onChange={(e) => setFbConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 dark:border-slate-700 accent-blue-700"
                  />
                  <span>I acknowledge this feedback is stored solely for product improvement and contains no private credentials. *</span>
                </label>
                {responseState?.fieldErrors?.privacyConsent && (
                  <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.privacyConsent}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  {submitting ? 'Sending...' : 'Send feedback'}
                </button>
              </form>
            )}

            {/* Tab 3: Feature Request */}
            {activeTab === 'feature-request' && (
              <form onSubmit={handleFeatureSubmit} className="space-y-5" noValidate>
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                    Submit a feature request
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Propose a practical capability for NOVA-AI&rsquo;s roadmap or open an issue directly on GitHub.
                  </p>
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="fr-website">Website</label>
                  <input
                    id="fr-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={frHoneypot}
                    onChange={(e) => setFrHoneypot(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="fr-title" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Feature title *
                  </label>
                  <input
                    id="fr-title"
                    type="text"
                    required
                    maxLength={120}
                    value={frTitle}
                    onChange={(e) => setFrTitle(e.target.value)}
                    placeholder="e.g., Export Task Center run history to Markdown"
                    className={inputBase}
                  />
                  {responseState?.fieldErrors?.title && (
                    <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.title}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="fr-category" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Category
                    </label>
                    <select
                      id="fr-category"
                      value={frCategory}
                      onChange={(e) => setFrCategory(e.target.value)}
                      className={inputBase}
                    >
                      <option value="Autonomous Tasks & Task Center">Autonomous Tasks & Task Center</option>
                      <option value="Voice & Shortcuts">Voice & Shortcuts</option>
                      <option value="Context & Local Memory">Context & Local Memory</option>
                      <option value="AI Providers & Local Models">AI Providers & Local Models</option>
                      <option value="Privacy & Security">Privacy & Security</option>
                      <option value="Future NOVA Cloud">Future NOVA Cloud</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="fr-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Contact email (Optional)
                    </label>
                    <input
                      id="fr-email"
                      type="email"
                      maxLength={160}
                      value={frEmail}
                      onChange={(e) => setFrEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className={inputBase}
                    />
                    {responseState?.fieldErrors?.email && (
                      <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="fr-details" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Workflow & expected benefit *
                  </label>
                  <textarea
                    id="fr-details"
                    rows={4}
                    required
                    maxLength={2000}
                    value={frDetails}
                    onChange={(e) => setFrDetails(e.target.value)}
                    placeholder="Describe the Windows workflow this would solve and any privacy or approval considerations..."
                    className={inputBase}
                  />
                  {responseState?.fieldErrors?.details && (
                    <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.details}</p>
                  )}
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={frConsent}
                    onChange={(e) => setFrConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 dark:border-slate-700 accent-blue-700"
                  />
                  <span>I consent to this suggestion being reviewed for the public NOVA-AI roadmap. *</span>
                </label>
                {responseState?.fieldErrors?.privacyConsent && (
                  <p className="text-xs text-red-600 dark:text-red-400">{responseState.fieldErrors.privacyConsent}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  {submitting ? 'Submitting...' : 'Submit feature request'}
                </button>
              </form>
            )}
          </div>

          {/* Right: GitHub Repository, Bug Reporting, Contribution Guide */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                Official GitHub Channels
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                <div className="py-3.5 first:pt-0 space-y-1">
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-950 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    GitHub Repository
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Inspect source updates, releases, and technical milestones at fatim250/NOVA-AI.
                  </p>
                </div>

                <div className="py-3.5 space-y-1">
                  <a
                    href={SITE_CONFIG.githubBugReportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-950 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    Report a Bug on GitHub
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Include your Windows version, edition (WindowsNotch or Pro), release version, and reproduction steps—never attach API keys or private logs.
                  </p>
                </div>

                <div className="py-3.5 last:pb-0 space-y-1">
                  <a
                    href={SITE_CONFIG.githubFeatureRequestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-950 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    Public GitHub Feature Tracker
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Discuss enhancement proposals openly with maintainers and other Windows power users.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                How to Contribute
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Contributions are welcome across Windows client engineering, UI polish, documentation clarity, and real-world Windows 10/11 testing.
              </p>
              <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li>01. Open or comment on an issue before starting large architectural changes.</li>
                <li>02. Keep privacy defaults strict—new permissions must stay opt-in.</li>
                <li>03. Document user-facing configuration changes clearly in your pull request.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
