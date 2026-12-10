import React, {useState} from 'react';
import {AlertCircle, Check, ExternalLink} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import type {CommunitySubmissionResponse} from '../types/nova';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Technical Support');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CommunitySubmissionResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          email,
          topic,
          organization,
          message,
          privacyConsent: consent,
          website: honeypot,
        }),
      });
      const json = (await res.json()) as CommunitySubmissionResponse;
      setResult(json);
      if (json.ok) {
        setName('');
        setEmail('');
        setOrganization('');
        setMessage('');
        setConsent(false);
      }
    } catch {
      setResult({
        ok: false,
        message: 'Unable to submit your enquiry right now. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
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
              Contact & Support
            </p>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-white">
              Reach the NOVA-AI project team
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Use this form for technical support questions, responsible security disclosures, partnership enquiries, or future Business Edition discussions. For public bugs and pull requests, GitHub Issues is the fastest channel.
            </p>
          </div>
        </div>
      </section>

      {/* Form & Direct Channels */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                Send an enquiry
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Please do not include passwords, personal AI API keys, or confidential customer records.
              </p>
            </div>

            {result && (
              <div
                role="status"
                className={`rounded-lg border p-4 text-sm flex items-start gap-3 ${
                  result.ok
                    ? 'border-blue-600/40 bg-blue-50/70 dark:bg-blue-950/30 text-slate-900 dark:text-slate-100'
                    : 'border-red-500/40 bg-red-50/70 dark:bg-red-950/30 text-red-900 dark:text-red-200'
                }`}
              >
                {result.ok ? (
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                )}
                <div className="space-y-1">
                  <p className="font-medium">{result.message}</p>
                  {result.referenceId && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums-mono">
                      Reference ID: {result.referenceId}
                    </p>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="ct-website">Website</label>
                <input
                  id="ct-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="ct-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Your name *
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Ellis"
                    className={inputBase}
                  />
                  {result?.fieldErrors?.name && (
                    <p className="text-xs text-red-600 dark:text-red-400">{result.fieldErrors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ct-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Email address *
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={inputBase}
                  />
                  {result?.fieldErrors?.email && (
                    <p className="text-xs text-red-600 dark:text-red-400">{result.fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="ct-topic" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Enquiry type
                  </label>
                  <select
                    id="ct-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className={inputBase}
                  >
                    <option value="Technical Support">Technical Support</option>
                    <option value="Engineering Collaboration">Engineering Collaboration</option>
                    <option value="Security Disclosure">Security Disclosure</option>
                    <option value="Future Business Edition">Future Business Edition</option>
                    <option value="Press & Brand">Press & Brand</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ct-org" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Organization (Optional)
                  </label>
                  <input
                    id="ct-org"
                    type="text"
                    maxLength={120}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or team name"
                    className={inputBase}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ct-message" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Message *
                </label>
                <textarea
                  id="ct-message"
                  rows={5}
                  required
                  maxLength={2500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share relevant context (Windows version, edition, or collaboration goals)..."
                  className={inputBase}
                />
                {result?.fieldErrors?.message && (
                  <p className="text-xs text-red-600 dark:text-red-400">{result.fieldErrors.message}</p>
                )}
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 dark:border-slate-700 accent-blue-700"
                />
                <span>I consent to NOVA-AI using these details strictly to respond to my enquiry. *</span>
              </label>
              {result?.fieldErrors?.privacyConsent && (
                <p className="text-xs text-red-600 dark:text-red-400">{result.fieldErrors.privacyConsent}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors disabled:opacity-60 whitespace-nowrap"
              >
                {submitting ? 'Sending...' : 'Send enquiry'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                Direct project channels
              </h2>
              <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                <div className="py-3.5 first:pt-0 space-y-1">
                  <dt className="font-medium text-slate-900 dark:text-slate-200">Official Repository</dt>
                  <dd>
                    <a
                      href={SITE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                    >
                      github.com/fatim250/NOVA-AI
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-3.5 space-y-1">
                  <dt className="font-medium text-slate-900 dark:text-slate-200">Public Bug Reports</dt>
                  <dd>
                    <a
                      href={SITE_CONFIG.githubIssuesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                    >
                      GitHub Issue Tracker
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-3.5 last:pb-0 space-y-1">
                  <dt className="font-medium text-slate-900 dark:text-slate-200">Security Disclosures</dt>
                  <dd className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Select &ldquo;Security Disclosure&rdquo; in the enquiry form to report vulnerabilities responsibly before public discussion.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
