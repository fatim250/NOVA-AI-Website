import {useEffect, useState} from 'react';
import {ArrowRight, Check, Pause, Play, RotateCcw} from 'lucide-react';
import {DEMO_MEDIA_MANIFEST, type DemoMediaEntry} from '../config/mediaManifest';
import {Link} from '../lib/router';

interface ProductDemoShowcaseProps {
  compact?: boolean;
}

export function ProductDemoShowcase({compact = false}: ProductDemoShowcaseProps) {
  const [selectedId, setSelectedId] = useState<DemoMediaEntry['id']>(DEMO_MEDIA_MANIFEST[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const selectedDemo =
    DEMO_MEDIA_MANIFEST.find((item) => item.id === selectedId) ?? DEMO_MEDIA_MANIFEST[0];

  useEffect(() => {
    setActiveStepIndex(0);
    setIsPlaying(false);
  }, [selectedId]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= selectedDemo.steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, selectedDemo.steps.length]);

  const currentStep = selectedDemo.steps[activeStepIndex] ?? selectedDemo.steps[0];

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeStepIndex >= selectedDemo.steps.length - 1) {
      setActiveStepIndex(0);
    }
    setIsPlaying(true);
  };

  return (
    <section
      aria-labelledby="demo-showcase-heading"
      className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
            Workflow Architecture · 8 Desktop Flows
          </p>
          <h2
            id="demo-showcase-heading"
            className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white"
          >
            Step-by-step transparency across every NOVA capability
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Inspect how NOVA handles invocation, voice capture, multi-step plans, approvals, history, AI providers, privacy scopes, and verified updates. Genuine recordings render automatically when placed in <code className="tabular-nums-mono text-slate-800 dark:text-slate-300">/public/media/</code>; simulated sequences are always clearly labeled.
          </p>
        </div>

        {/* Interactive workflow selector */}
        <div
          role="tablist"
          aria-label="NOVA-AI workflow demonstrations"
          className="mt-10 flex flex-wrap gap-1.5 border-b border-slate-200/80 dark:border-white/[0.07] pb-4"
        >
          {DEMO_MEDIA_MANIFEST.map((entry) => {
            const active = entry.id === selectedDemo.id;
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(entry.id)}
                className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? 'bg-slate-950 text-white dark:bg-blue-600 dark:text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]'
                }`}
              >
                {entry.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Selected demonstration panel */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl nova-surface p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {selectedDemo.editionScope} <span aria-hidden="true">·</span> {selectedDemo.status}
                </span>
                <span className="tabular-nums-mono">
                  Step {activeStepIndex + 1} / {selectedDemo.steps.length}
                </span>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {selectedDemo.title}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {selectedDemo.summary}
              </p>

              {selectedDemo.videoUrl ? (
                <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-white/10 bg-black">
                  <video
                    src={selectedDemo.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video object-contain"
                  >
                    Your browser does not support native video playback.
                  </video>
                </div>
              ) : selectedDemo.screenshotUrl ? (
                <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#090B10]">
                  <img
                    src={selectedDemo.screenshotUrl}
                    alt={selectedDemo.captureAlt}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-video object-cover"
                  />
                </div>
              ) : (
                <div className="mt-6 rounded-xl nova-surface-recessed p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/[0.07] pb-3.5 text-xs text-slate-500 dark:text-slate-400">
                    <span>Simulated workflow sequence</span>
                    <span>Genuine v4.1.0 capture slot</span>
                  </div>

                  <div className="space-y-4 py-1">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-600 text-xs font-semibold text-white tabular-nums-mono">
                        0{activeStepIndex + 1}
                      </span>
                      <p className="text-base font-semibold text-slate-950 dark:text-white">
                        {currentStep.step}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {currentStep.detail}
                    </p>

                    <div className="pt-2 border-t border-slate-200/80 dark:border-white/[0.07] flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                      <span>User control boundary: {currentStep.controlNote}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/[0.09] transition-colors whitespace-nowrap"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            Pause sequence
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            Play sequence
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setActiveStepIndex(0);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Reset
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5" aria-label="Walkthrough progress">
                      {selectedDemo.steps.map((st, idx) => (
                        <button
                          key={st.step}
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            setActiveStepIndex(idx);
                          }}
                          aria-label={`Jump to step ${idx + 1}: ${st.step}`}
                          className={`h-1.5 rounded-full transition-all duration-200 ${
                            idx === activeStepIndex
                              ? 'w-7 bg-blue-600 dark:bg-blue-500'
                              : 'w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!compact && (
              <p className="mt-5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Real v4.1.0 captures placed in{' '}
                <code className="tabular-nums-mono text-slate-700 dark:text-slate-300">/public/media/</code> and linked via{' '}
                <code className="tabular-nums-mono text-slate-700 dark:text-slate-300">src/config/mediaManifest.ts</code> replace this simulated walkthrough automatically.
              </p>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl nova-surface p-6 sm:p-8">
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Execution Sequence
              </p>
              <ol className="divide-y divide-slate-200/80 dark:divide-white/[0.07]">
                {selectedDemo.steps.map((step, idx) => {
                  const isCurrent = idx === activeStepIndex;
                  return (
                    <li key={step.step} className="py-4 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setActiveStepIndex(idx);
                        }}
                        className="w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span
                            className={`text-sm font-semibold transition-colors ${
                              isCurrent
                                ? 'text-blue-700 dark:text-blue-400'
                                : 'text-slate-900 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400'
                            }`}
                          >
                            0{idx + 1}. {step.step}
                          </span>
                          <span className="text-xs tabular-nums-mono text-slate-400 dark:text-slate-500">
                            {isCurrent ? 'Viewing' : 'Select'}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {step.detail}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/[0.07] flex items-center justify-between gap-4">
              <Link
                to="/docs"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
              >
                Read setup documentation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/download"
                className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                Get releases
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
