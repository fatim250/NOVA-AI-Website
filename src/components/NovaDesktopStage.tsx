import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  Check,
  ChevronRight,
  Lock,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {DEMO_MEDIA_MANIFEST} from '../config/mediaManifest';
import {NOVA_EASE} from './MotionPrimitives';

export type StageModeId =
  | 'windowsnotch'
  | 'windowsnotchpro'
  | 'task-planning'
  | 'approval-checkpoints'
  | 'task-execution'
  | 'voice-interaction'
  | 'privacy-controls';

interface StageScenario {
  id: StageModeId;
  label: string;
  edition: 'WindowsNotch' | 'WindowsNotchPro' | 'WindowsNotch & Pro';
  manifestKey: (typeof DEMO_MEDIA_MANIFEST)[number]['id'];
  summary: string;
}

const STAGE_SCENARIOS: StageScenario[] = [
  {
    id: 'windowsnotch',
    label: 'WindowsNotch',
    edition: 'WindowsNotch',
    manifestKey: 'opening-nova',
    summary: 'Compact top-edge bar that stays quiet while you work and expands cleanly on hotkey or click.',
  },
  {
    id: 'windowsnotchpro',
    label: 'WindowsNotchPro',
    edition: 'WindowsNotchPro',
    manifestKey: 'autonomous-tasks',
    summary: 'Adds the Task Center workspace alongside the notch for structured runs, approvals, and local logs.',
  },
  {
    id: 'task-planning',
    label: 'Task planning',
    edition: 'WindowsNotchPro',
    manifestKey: 'autonomous-tasks',
    summary: 'Breaks multi-step requests into readable, inspectable plans before any local tool executes.',
  },
  {
    id: 'approval-checkpoints',
    label: 'Approval checkpoints',
    edition: 'WindowsNotchPro',
    manifestKey: 'task-approvals',
    summary: 'Pauses prior to file writes or command actions so you inspect exact targets and approve or reject.',
  },
  {
    id: 'task-execution',
    label: 'Task execution',
    edition: 'WindowsNotchPro',
    manifestKey: 'task-history',
    summary: 'Runs approved steps sequentially with live progress, pause/cancel authority, and a local completion log.',
  },
  {
    id: 'voice-interaction',
    label: 'Voice interaction',
    edition: 'WindowsNotch & Pro',
    manifestKey: 'voice-interaction',
    summary: 'Push-to-talk capture converts speech into an editable prompt before dispatch—never silent listening.',
  },
  {
    id: 'privacy-controls',
    label: 'Privacy controls',
    edition: 'WindowsNotch & Pro',
    manifestKey: 'privacy-controls',
    summary: 'Granular local switches decide what context—if any—is visible to your configured AI provider.',
  },
];

const EXECUTION_STEPS = [
  {
    id: 'step-1',
    title: 'Index invoices in Documents\\Q4-Finance',
    scope: 'Read-only',
    duration: '0.4s',
    output: 'Found 14 PDF invoices across 3 vendor folders.',
  },
  {
    id: 'step-2',
    title: 'Extract totals and due dates locally',
    scope: 'Read-only',
    duration: '1.1s',
    output: 'Parsed line items into structured table (zero external upload).',
  },
  {
    id: 'step-3',
    title: 'Write Q4-Summary.md in Documents\\Q4-Finance',
    scope: 'Approved write',
    duration: '0.2s',
    output: 'Created Q4-Summary.md and saved local task audit entry.',
  },
];

export function NovaDesktopStage({
  initialMode = 'windowsnotchpro',
  releaseTag,
}: {
  initialMode?: StageModeId;
  releaseTag?: string;
}) {
  const [activeMode, setActiveMode] = useState<StageModeId>(initialMode);

  // Interactive scenario states
  const [notchExpanded, setNotchExpanded] = useState(true);
  const [approvalDecision, setApprovalDecision] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [execStep, setExecStep] = useState<number>(1);
  const [execRunning, setExecRunning] = useState<boolean>(false);
  const [micActive, setMicActive] = useState<boolean>(false);
  const [transcript, setTranscript] = useState(
    'Summarize the open release checklist and prepare an approval plan for updating the changelog.'
  );
  const [privacyScopes, setPrivacyScopes] = useState({
    activeWindow: true,
    clipboard: false,
    localMemory: true,
    appExclusions: true,
  });

  const scenario =
    STAGE_SCENARIOS.find((item) => item.id === activeMode) ?? STAGE_SCENARIOS[0];
  const manifestEntry = DEMO_MEDIA_MANIFEST.find((m) => m.id === scenario.manifestKey);
  const hasGenuineCapture = Boolean(manifestEntry?.videoUrl || manifestEntry?.screenshotUrl);

  useEffect(() => {
    if (!execRunning) return;
    const timer = window.setInterval(() => {
      setExecStep((prev) => {
        if (prev >= EXECUTION_STEPS.length) {
          setExecRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [execRunning]);

  const handleToggleExec = () => {
    if (execRunning) {
      setExecRunning(false);
      return;
    }
    if (execStep >= EXECUTION_STEPS.length) {
      setExecStep(0);
    }
    setExecRunning(true);
  };

  return (
    <div className="space-y-5">
      {/* Interactive Scenario Selector Bar */}
      <div
        role="tablist"
        aria-label="Interactive NOVA-AI product showcase"
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#10141C]/90 p-1.5 backdrop-blur-md"
      >
        {STAGE_SCENARIOS.map((item) => {
          const isActive = item.id === activeMode;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveMode(item.id)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isActive
                  ? 'bg-slate-950 text-white dark:bg-blue-600 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Flagship Interactive Desktop Stage Frame */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/[0.09] bg-[#0B0E14] text-slate-100 shadow-[0_24px_70px_-28px_rgba(0,0,0,0.45)] dark:shadow-[0_28px_80px_-24px_rgba(0,0,0,0.8)]">
        {/* Top Transparency & Context Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0F131C] px-4 sm:px-6 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-300">
            <span className="font-medium text-white">{scenario.edition}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-400">{scenario.label}</span>
            {releaseTag && (
              <>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="tabular-nums-mono text-blue-400">{releaseTag}</span>
              </>
            )}
          </div>
          <span className="text-slate-400">
            {hasGenuineCapture
              ? 'Genuine desktop recording'
              : 'Interactive simulated preview · Real captures load from /public/media/'}
          </span>
        </div>

        {/* Genuine Capture Slot OR Live Interactive Windows Desktop Stage */}
        {manifestEntry?.videoUrl ? (
          <div className="bg-black p-4">
            <video
              src={manifestEntry.videoUrl}
              controls
              playsInline
              preload="metadata"
              className="mx-auto w-full max-h-[520px] rounded-lg object-contain"
            >
              Your browser does not support native video playback.
            </video>
          </div>
        ) : manifestEntry?.screenshotUrl ? (
          <div className="bg-[#090B10] p-4">
            <img
              src={manifestEntry.screenshotUrl}
              alt={manifestEntry.captureAlt}
              referrerPolicy="no-referrer"
              className="mx-auto w-full max-h-[520px] rounded-lg object-cover"
            />
          </div>
        ) : (
          <div className="relative min-h-[430px] sm:min-h-[470px] flex flex-col justify-between overflow-hidden nova-stage-grid bg-gradient-to-b from-[#0D1119] via-[#0B0E14] to-[#080A0F]">
            {/* Restrained overhead blue ambient reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(59,130,246,0.16),transparent_78%)]"
            />

            {/* Top-Edge WindowsNotch Hardware Anchor */}
            <div className="relative z-10 flex flex-col items-center px-4 pt-3 pb-6">
              {/* Notch Surface */}
              <motion.div
                layout
                transition={{duration: 0.24, ease: NOVA_EASE}}
                className={`w-full border border-white/[0.11] bg-[#090B10]/95 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] ${
                  activeMode === 'windowsnotch' && !notchExpanded
                    ? 'max-w-[230px] rounded-full px-4 py-2'
                    : 'max-w-3xl rounded-2xl p-4 sm:p-5'
                }`}
              >
                {/* Compact Idle Notch Bar */}
                {activeMode === 'windowsnotch' && !notchExpanded ? (
                  <button
                    type="button"
                    onClick={() => setNotchExpanded(true)}
                    className="w-full flex items-center justify-between gap-3 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span className="font-display font-semibold tracking-tight text-white">NOVA</span>
                    <span className="text-slate-400">Click to open</span>
                    <span className="tabular-nums-mono text-[11px] text-blue-400">Alt+Space</span>
                  </button>
                ) : (
                  <div className="space-y-4">
                    {/* Notch Top Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                      <div className="flex items-center gap-2.5 text-xs">
                        <span className="font-display font-semibold tracking-tight text-white">
                          {scenario.edition === 'WindowsNotchPro' ? 'NOVA · WindowsNotchPro' : 'NOVA · WindowsNotch'}
                        </span>
                        <span className="text-slate-600" aria-hidden="true">/</span>
                        <span className="text-slate-400">{scenario.label}</span>
                      </div>

                      <div className="flex items-center gap-3 text-[11px] text-slate-400 tabular-nums-mono">
                        <span>Provider: Local / BYOK</span>
                        {activeMode === 'windowsnotch' && (
                          <button
                            type="button"
                            onClick={() => setNotchExpanded(false)}
                            className="rounded-md border border-white/10 px-2 py-0.5 text-slate-300 hover:bg-white/5 hover:text-white transition-colors whitespace-nowrap"
                          >
                            Collapse notch
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Dynamic Scenario Canvas */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeMode}
                        initial={{opacity: 0, y: 6}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -4}}
                        transition={{duration: 0.18, ease: NOVA_EASE}}
                      >
                        {/* 1. WindowsNotch Core */}
                        {activeMode === 'windowsnotch' && (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#101520] px-4 py-3">
                              <span className="text-sm text-slate-200">
                                Ask NOVA, trigger voice, or reference active window...
                              </span>
                              <span className="text-xs tabular-nums-mono text-slate-400 whitespace-nowrap">
                                Esc to hide
                              </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                              {[
                                {
                                  label: 'Voice command',
                                  meta: 'Push-to-talk ready',
                                  target: 'voice-interaction' as StageModeId,
                                },
                                {
                                  label: 'Privacy scopes',
                                  meta: 'Active window only',
                                  target: 'privacy-controls' as StageModeId,
                                },
                                {
                                  label: 'Open Task Center',
                                  meta: 'WindowsNotchPro',
                                  target: 'windowsnotchpro' as StageModeId,
                                },
                              ].map((quick) => (
                                <button
                                  key={quick.label}
                                  type="button"
                                  onClick={() => setActiveMode(quick.target)}
                                  className="group flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] px-3.5 py-2.5 text-left transition-colors"
                                >
                                  <div>
                                    <p className="font-medium text-slate-200 group-hover:text-white">
                                      {quick.label}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-slate-400">{quick.meta}</p>
                                  </div>
                                  <ChevronRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-blue-400 transition-colors" aria-hidden="true" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 2. WindowsNotchPro Workspace */}
                        {activeMode === 'windowsnotchpro' && (
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            <div className="md:col-span-7 space-y-3 rounded-xl border border-white/[0.08] bg-[#101520] p-4">
                              <div className="flex items-center justify-between text-xs text-slate-400">
                                <span>Task Center · Active Queue</span>
                                <span className="tabular-nums-mono text-blue-400">Approval policy: Strict</span>
                              </div>
                              <div className="space-y-2.5 text-sm">
                                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                                  <div>
                                    <p className="font-medium text-white">Organize Q4 finance invoices</p>
                                    <p className="text-xs text-slate-400">2 read-only steps · 1 write step awaiting review</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => setActiveMode('approval-checkpoints')}
                                    className="rounded-md bg-blue-600 hover:bg-blue-500 px-2.5 py-1 text-xs font-medium text-white transition-colors whitespace-nowrap"
                                  >
                                    Review gate
                                  </button>
                                </div>
                                <div className="flex items-center justify-between text-xs text-slate-400 pt-0.5">
                                  <span>Prior run: Draft release notes summary</span>
                                  <span className="tabular-nums-mono text-slate-300">Completed · 1.9s</span>
                                </div>
                              </div>
                            </div>

                            <div className="md:col-span-5 space-y-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-xs">
                              <p className="font-medium text-slate-200">Local Session Boundaries</p>
                              <div className="space-y-2 text-slate-400">
                                <div className="flex items-center justify-between">
                                  <span>Model routing</span>
                                  <span className="text-slate-200">User API / Local</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span>Local memory</span>
                                  <span className="text-slate-200">Inspectable</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span>Write authority</span>
                                  <span className="text-blue-400">Manual approval</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 3. Task Planning */}
                        {activeMode === 'task-planning' && (
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                              <span>Prompt: &ldquo;Organize Q4 invoices and draft a markdown summary&rdquo;</span>
                              <span className="tabular-nums-mono text-blue-400">3 planned steps</span>
                            </div>
                            <ol className="divide-y divide-white/[0.07] rounded-xl border border-white/[0.08] bg-[#101520]">
                              {EXECUTION_STEPS.map((st, idx) => (
                                <li key={st.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm">
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span className="tabular-nums-mono text-xs text-slate-500">0{idx + 1}</span>
                                    <span className="text-slate-200 truncate">{st.title}</span>
                                  </div>
                                  <span
                                    className={`text-xs whitespace-nowrap ${
                                      st.scope === 'Read-only' ? 'text-slate-400' : 'text-blue-400 font-medium'
                                    }`}
                                  >
                                    {st.scope === 'Read-only' ? 'Read-only scan' : 'Requires approval'}
                                  </span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {/* 4. Interactive Approval Checkpoints */}
                        {activeMode === 'approval-checkpoints' && (
                          <div className="space-y-4">
                            <div className="rounded-xl border border-blue-500/35 bg-blue-500/[0.07] p-4 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-blue-300">
                                  Approval checkpoint · Step 03 of 03
                                </span>
                                <span className="tabular-nums-mono text-slate-300">File write action</span>
                              </div>
                              <p className="text-sm text-white">
                                NOVA requests permission to create <code className="tabular-nums-mono text-blue-200">Documents\Q4-Finance\Q4-Summary.md</code> (3.4 KB).
                              </p>
                              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                <button
                                  type="button"
                                  onClick={() => setApprovalDecision('approved')}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-medium text-white transition-colors whitespace-nowrap"
                                >
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  Approve write step
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setApprovalDecision('rejected')}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap"
                                >
                                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                                  Reject & pause
                                </button>
                                {approvalDecision !== 'pending' && (
                                  <button
                                    type="button"
                                    onClick={() => setApprovalDecision('pending')}
                                    className="text-xs text-slate-400 hover:text-white px-2 py-1"
                                  >
                                    Reset gate
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="text-xs text-slate-400 flex items-center justify-between">
                              <span>
                                Decision status:{' '}
                                <strong className="text-slate-200">
                                  {approvalDecision === 'pending'
                                    ? 'Paused — waiting for explicit user confirmation'
                                    : approvalDecision === 'approved'
                                      ? 'Approved by user — write permitted and logged locally'
                                      : 'Rejected by user — task halted cleanly with zero disk changes'}
                                </strong>
                              </span>
                            </div>
                          </div>
                        )}

                        {/* 5. Interactive Task Execution */}
                        {activeMode === 'task-execution' && (
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={handleToggleExec}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3 py-1.5 text-xs font-medium text-white transition-colors whitespace-nowrap"
                                >
                                  {execRunning ? (
                                    <>
                                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                                      Pause run
                                    </>
                                  ) : (
                                    <>
                                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                      {execStep >= EXECUTION_STEPS.length ? 'Replay run' : 'Run approved steps'}
                                    </>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setExecRunning(false);
                                    setExecStep(0);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-white/5 transition-colors whitespace-nowrap"
                                >
                                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                  Reset
                                </button>
                              </div>
                              <span className="text-xs tabular-nums-mono text-slate-400">
                                Progress: {Math.min(execStep, EXECUTION_STEPS.length)} / {EXECUTION_STEPS.length}
                              </span>
                            </div>

                            <div className="space-y-2">
                              {EXECUTION_STEPS.map((st, idx) => {
                                const done = idx < execStep;
                                const running = idx === execStep && execRunning;
                                return (
                                  <div
                                    key={st.id}
                                    className={`rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
                                      done
                                        ? 'border-blue-500/30 bg-blue-500/[0.06]'
                                        : running
                                          ? 'border-white/20 bg-white/[0.04]'
                                          : 'border-white/[0.07] bg-[#101520]/80'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="font-medium text-slate-100">
                                        0{idx + 1}. {st.title}
                                      </span>
                                      <span className="tabular-nums-mono text-slate-400 whitespace-nowrap">
                                        {done ? `Done · ${st.duration}` : running ? 'Running...' : 'Queued'}
                                      </span>
                                    </div>
                                    {done && <p className="mt-1 text-slate-400">{st.output}</p>}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* 6. Interactive Voice Interaction */}
                        {activeMode === 'voice-interaction' && (
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#101520] p-4">
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => setMicActive((prev) => !prev)}
                                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                                    micActive
                                      ? 'bg-blue-600 text-white hover:bg-blue-500'
                                      : 'border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.08]'
                                  }`}
                                >
                                  {micActive ? (
                                    <>
                                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                                      Listening (click to stop)
                                    </>
                                  ) : (
                                    <>
                                      <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                                      Hold / click to speak
                                    </>
                                  )}
                                </button>

                                {/* Restrained acoustic level bars */}
                                <div className="flex items-center gap-1 h-5" aria-hidden="true">
                                  {[0.35, 0.75, 1, 0.6, 0.85, 0.45, 0.7].map((h, i) => (
                                    <motion.span
                                      key={i}
                                      animate={
                                        micActive
                                          ? {scaleY: [0.3, h, 0.35]}
                                          : {scaleY: 0.25}
                                      }
                                      transition={
                                        micActive
                                          ? {
                                              duration: 0.9,
                                              repeat: Infinity,
                                              delay: i * 0.08,
                                              ease: 'easeInOut',
                                            }
                                          : {duration: 0.2}
                                      }
                                      className={`w-1 h-5 origin-center rounded-full ${
                                        micActive ? 'bg-blue-400' : 'bg-slate-700'
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>

                              <span className="text-xs text-slate-400">
                                {micActive ? 'Push-to-talk active' : 'Microphone idle'}
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              <label htmlFor="nova-stage-transcript" className="block text-xs text-slate-400">
                                Editable transcript preview (review before sending to provider):
                              </label>
                              <input
                                id="nova-stage-transcript"
                                type="text"
                                value={transcript}
                                onChange={(e) => setTranscript(e.target.value)}
                                className="w-full rounded-lg border border-white/10 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                          </div>
                        )}

                        {/* 7. Interactive Privacy Controls */}
                        {activeMode === 'privacy-controls' && (
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            <div className="md:col-span-7 space-y-2">
                              {(
                                [
                                  {
                                    key: 'activeWindow',
                                    label: 'Active window title context',
                                    note: 'Shares current app name only',
                                  },
                                  {
                                    key: 'clipboard',
                                    label: 'Clipboard text inspection',
                                    note: 'Opt-in per session',
                                  },
                                  {
                                    key: 'localMemory',
                                    label: 'Local preference memory',
                                    note: 'Stored on your Windows profile',
                                  },
                                  {
                                    key: 'appExclusions',
                                    label: 'Sensitive app exclusion rules',
                                    note: 'Blocks banking & password managers',
                                  },
                                ] as const
                              ).map((toggle) => {
                                const enabled = privacyScopes[toggle.key];
                                return (
                                  <button
                                    key={toggle.key}
                                    type="button"
                                    role="switch"
                                    aria-checked={enabled}
                                    onClick={() =>
                                      setPrivacyScopes((prev) => ({
                                        ...prev,
                                        [toggle.key]: !prev[toggle.key],
                                      }))
                                    }
                                    className="w-full flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-[#101520] hover:bg-[#141B29] px-3.5 py-2.5 text-left transition-colors"
                                  >
                                    <div>
                                      <p className="text-xs font-medium text-slate-100">{toggle.label}</p>
                                      <p className="text-[11px] text-slate-400">{toggle.note}</p>
                                    </div>
                                    <span
                                      className={`text-xs font-medium tabular-nums-mono whitespace-nowrap ${
                                        enabled ? 'text-blue-400' : 'text-slate-500'
                                      }`}
                                    >
                                      {enabled ? 'Enabled' : 'Blocked'}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>

                            <div className="md:col-span-5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 flex flex-col justify-between space-y-3 text-xs">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2 text-slate-200 font-medium">
                                  <Shield className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                                  Outbound context filter
                                </div>
                                <p className="text-slate-400 leading-relaxed">
                                  Active scopes:{' '}
                                  <span className="text-slate-200">
                                    {[
                                      privacyScopes.activeWindow && 'Window title',
                                      privacyScopes.clipboard && 'Clipboard',
                                      privacyScopes.localMemory && 'Local memory',
                                    ]
                                      .filter(Boolean)
                                      .join(', ') || 'Zero context (strict prompt only)'}
                                  </span>
                                </p>
                              </div>
                              <div className="pt-2 border-t border-white/[0.07] flex items-center gap-1.5 text-[11px] text-slate-400">
                                <Lock className="h-3 w-3 text-slate-500" aria-hidden="true" />
                                API keys never leave your Windows PC
                              </div>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Subtle Windows Desktop Environment Bottom Bar */}
            <div className="relative z-10 mt-auto border-t border-white/[0.06] bg-[#080A0F]/90 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>{scenario.summary}</span>
              </div>
              <span className="tabular-nums-mono text-slate-500 whitespace-nowrap">
                Windows 10 / 11 · x64
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
