import {useEffect, useState} from 'react';
import {ArrowRight, Check} from 'lucide-react';
import {PageHeader, RevealSection} from '../components/MotionPrimitives';
import {Link} from '../lib/router';
import {DEFAULT_CLOUD_ARCHITECTURE, fetchCloudArchitectureStatus} from '../services/cloudArchitecture';
import type {CloudArchitectureStatus} from '../types/nova';

const TIERS = [
  {
    name: 'Community Edition',
    availability: 'Available Now',
    priceDisplay: '$0',
    priceSub: 'Free desktop software · Bring your own AI provider',
    summary:
      'Run WindowsNotch and WindowsNotchPro directly on your Windows PC via official GitHub Releases with zero NOVA-AI account or subscription required.',
    features: [
      'Full local WindowsNotch and WindowsNotchPro desktop applications',
      'Voice interaction, context intelligence, and local memory controls',
      'Task Center and multi-step approval workflows (WindowsNotchPro)',
      'Connect your own cloud provider API keys or local model servers',
      'SHA-256 verified downloads and built-in GitHub release updates',
    ],
    ctaLabel: 'Download Community Edition',
    ctaTo: '/download',
    primary: true,
  },
  {
    name: 'NOVA Cloud',
    availability: 'Planned Service · Not Active Yet',
    priceDisplay: 'TBD',
    priceSub: 'Optional future subscription · No billing open today',
    summary:
      'Optional companion cloud layer planned for users who want encrypted multi-device sync and managed continuity across Windows machines.',
    features: [
      'Optional NOVA user accounts (never required for local desktop use)',
      'End-to-end encrypted settings and workflow template synchronization',
      'Optional cloud memory vault with explicit export and purge controls',
      'Multi-device task history continuity between desktop and laptop',
      'Self-service subscription management once launched',
    ],
    ctaLabel: 'Join early-access waitlist',
    ctaTo: '/community',
    primary: false,
  },
  {
    name: 'Business Edition',
    availability: 'Planned Service · Not Active Yet',
    priceDisplay: 'TBD',
    priceSub: 'Future organization licensing · Architecture in design',
    summary:
      'Planned governance, shared workspaces, and auditability layer for engineering and operations teams deploying NOVA-AI across Windows fleets.',
    features: [
      'Team workspaces with shared approved automation playbooks',
      'Centralized AI provider routing and data-boundary policies',
      'Role-based approval guardrails and auditable task logs',
      'Volume deployment packaging (MSI / enterprise update channels)',
      'Dedicated technical onboarding and support agreements',
    ],
    ctaLabel: 'Discuss future team needs',
    ctaTo: '/contact',
    primary: false,
  },
];

export function PricingPage() {
  const [cloudStatus, setCloudStatus] = useState<CloudArchitectureStatus>(DEFAULT_CLOUD_ARCHITECTURE);

  useEffect(() => {
    void fetchCloudArchitectureStatus().then(setCloudStatus);
  }, []);

  return (
    <div>
      <PageHeader
        kicker="Honest Availability · Zero Fake Subscriptions"
        title="Free local desktop software today. Transparent plans for the future."
        description="NOVA-AI clearly separates what ships today from planned future cloud services. No fabricated checkout flows, no surprise paywalls, and permanent desktop independence."
      />

      {/* Tiers Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {TIERS.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8 ${
                  tier.primary
                    ? 'border border-blue-600/45 dark:border-blue-500/45 bg-white dark:bg-[#101520]'
                    : 'nova-surface'
                }`}
              >
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p
                      className={`text-xs font-medium ${
                        tier.primary
                          ? 'text-blue-700 dark:text-blue-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {tier.availability}
                    </p>
                    <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {tier.name}
                    </h2>
                  </div>

                  <div className="pb-5 border-b border-slate-200/80 dark:border-white/[0.08]">
                    <p className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums-mono">
                      {tier.priceDisplay}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {tier.priceSub}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {tier.summary}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <Check
                          className="h-4 w-4 mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={tier.ctaTo}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                    tier.primary
                      ? 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white'
                      : 'border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Future SaaS Architecture Independence Statement */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 bg-white dark:bg-[#0B0E14]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                Future SaaS Architecture · Desktop Independence Guarantee
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                How planned NOVA Cloud services stay separate from your Windows app
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Our web architecture defines clean boundaries for optional cloud continuity without coupling WindowsNotch or WindowsNotchPro to a remote server. Local desktop operation remains permanently standalone.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cloudStatus.plannedCapabilities.map((cap, idx) => (
                <div
                  key={cap.id}
                  className="rounded-xl nova-surface p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="tabular-nums-mono text-blue-700 dark:text-blue-400">0{idx + 1}</span>
                    <span>{cap.availability}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                    {cap.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {cap.summary}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
