export interface DemoMediaEntry {
  id:
    | 'opening-nova'
    | 'voice-interaction'
    | 'autonomous-tasks'
    | 'task-approvals'
    | 'task-history'
    | 'ai-provider-selection'
    | 'privacy-controls'
    | 'updating-nova';
  title: string;
  shortLabel: string;
  editionScope: 'WindowsNotch & Pro' | 'WindowsNotchPro';
  status: 'Available in desktop app' | 'Target in v4.1.0';
  summary: string;
  /**
   * Drop real captured PNG/WebP screenshots into /public/media/screenshots/
   * and set screenshotUrl (e.g. '/media/screenshots/opening-nova.png') to display
   * authentic application captures automatically.
   */
  screenshotUrl: string | null;
  /**
   * Drop real screen recordings (.mp4 / .webm) into /public/media/demos/
   * and set videoUrl to render native video playback automatically.
   */
  videoUrl: string | null;
  captureAlt: string;
  steps: Array<{
    step: string;
    detail: string;
    controlNote: string;
  }>;
}

export const DEMO_MEDIA_MANIFEST: DemoMediaEntry[] = [
  {
    id: 'opening-nova',
    title: 'Opening NOVA from the desktop notch',
    shortLabel: 'Opening NOVA',
    editionScope: 'WindowsNotch & Pro',
    status: 'Available in desktop app',
    summary:
      'NOVA sits quietly at the top edge of your Windows display. Trigger it with a global shortcut or pointer hover without covering active application windows.',
    screenshotUrl: null,
    videoUrl: null,
    captureAlt: 'NOVA-AI WindowsNotch top-edge desktop invocation workflow',
    steps: [
      {
        step: 'Idle notch state',
        detail: 'Restrained compact bar anchored to the top bezel, keeping your workspace unobstructed.',
        controlNote: 'Zero desktop takeover when inactive.',
      },
      {
        step: 'Hotkey or hover reveal',
        detail: 'Press the configured global shortcut or glide to the notch to expand the command surface.',
        controlNote: 'Instant local focus without launching a browser tab.',
      },
      {
        step: 'Ready for text or voice',
        detail: 'Type a request, switch to voice input, or open Task Center directly from the expanded strip.',
        controlNote: 'Press Escape anytime to collapse cleanly.',
      },
    ],
  },
  {
    id: 'voice-interaction',
    title: 'Voice interaction with push-to-talk discipline',
    shortLabel: 'Voice interaction',
    editionScope: 'WindowsNotch & Pro',
    status: 'Available in desktop app',
    summary:
      'Speak natural instructions to NOVA using explicit microphone controls. Audio capture runs only when triggered and shows live input feedback.',
    screenshotUrl: null,
    videoUrl: null,
    captureAlt: 'NOVA-AI voice command capture and transcription workflow',
    steps: [
      {
        step: 'Explicit activation',
        detail: 'Start voice input via push-to-talk or manual toggle rather than silent background listening.',
        controlNote: 'Clear visual microphone state inside the notch.',
      },
      {
        step: 'Speech transcription',
        detail: 'Spoken commands convert into inspectable text before any multi-step action begins.',
        controlNote: 'Review or edit the recognized intent before execution.',
      },
      {
        step: 'Spoken or quiet response',
        detail: 'Receive concise text responses or optional voice readback based on your workspace preference.',
        controlNote: 'Mute toggle respected across sessions.',
      },
    ],
  },
  {
    id: 'autonomous-tasks',
    title: 'Multi-step autonomous tasks in Task Center',
    shortLabel: 'Autonomous tasks',
    editionScope: 'WindowsNotchPro',
    status: 'Target in v4.1.0',
    summary:
      'Break complex desktop objectives into structured, inspectable steps inside Task Center so you can observe progress instead of trusting a black box.',
    screenshotUrl: null,
    videoUrl: null,
    captureAlt: 'NOVA-AI WindowsNotchPro multi-step autonomous task planning workflow',
    steps: [
      {
        step: 'Structured step plan',
        detail: 'NOVA drafts an ordered plan listing files, applications, or system actions involved.',
        controlNote: 'Every step is readable in plain language before execution.',
      },
      {
        step: 'Sequential execution',
        detail: 'Each step updates status cleanly in Task Center with elapsed timing and output summary.',
        controlNote: 'Pause or cancel execution between steps at any moment.',
      },
      {
        step: 'Completion summary',
        detail: 'Review modified artifacts and command results in a concise post-run ledger.',
        controlNote: 'Full audit trail stored locally on your PC.',
      },
    ],
  },
  {
    id: 'task-approvals',
    title: 'Explicit task approvals before sensitive actions',
    shortLabel: 'Task approvals',
    editionScope: 'WindowsNotchPro',
    status: 'Target in v4.1.0',
    summary:
      'Sensitive operations—such as modifying files, running shell commands, or interacting with external services—pause for explicit user confirmation.',
    screenshotUrl: null,
    videoUrl: null,
    captureAlt: 'NOVA-AI human-in-the-loop task approval gate workflow',
    steps: [
      {
        step: 'Permission boundary check',
        detail: 'NOVA classifies each planned action by local impact before running it.',
        controlNote: 'Read-only inspection and write actions are clearly separated.',
      },
      {
        step: 'Approve or reject gate',
        detail: 'Task Center highlights the exact target path or command and waits for your decision.',
        controlNote: 'Rejecting a step halts cleanly without partial side effects.',
      },
      {
        step: 'Logged decision record',
        detail: 'Your approval or rejection is recorded alongside the task run for future reference.',
        controlNote: 'You remain the authority on your Windows machine.',
      },
    ],
  },
  {
    id: 'task-history',
    title: 'Inspectable local task history',
    shortLabel: 'Task history',
    editionScope: 'WindowsNotchPro',
    status: 'Target in v4.1.0',
    summary:
      'Search, review, and clear prior sessions and autonomous runs locally without sending your operational logs to a third-party cloud.',
    screenshotUrl: null,
    videoUrl: null,
    captureAlt: 'NOVA-AI local task history ledger and retention controls',
    steps: [
      {
        step: 'Chronological run log',
        detail: 'Browse completed, paused, and canceled tasks with timestamps and step outcomes.',
        controlNote: 'Stored locally in your user profile directory.',
      },
      {
        step: 'Step-level inspection',
        detail: 'Open any previous run to review prompts, approvals, and final outputs.',
        controlNote: 'Useful for repeating reliable workflows consistently.',
      },
      {
        step: 'Selective deletion',
        detail: 'Delete individual entries or clear full local history in one action.',
        controlNote: 'Immediate local removal with no hidden retention window.',
      },
    ],
  },
  {
    id: 'ai-provider-selection',
    title: 'Bring-your-own AI provider selection',
    shortLabel: 'AI providers',
    editionScope: 'WindowsNotch & Pro',
    status: 'Available in desktop app',
    summary:
      'Choose the AI model provider that fits your budget, latency needs, and privacy standards—including cloud APIs or local model endpoints.',
    screenshotUrl: null,
    videoUrl: null,
    captureAlt: 'NOVA-AI provider switching and model configuration workflow',
    steps: [
      {
        step: 'Provider profile setup',
        detail: 'Configure your preferred provider credentials directly on your Windows machine.',
        controlNote: 'NOVA-AI never routes your personal API keys through a mandatory proxy.',
      },
      {
        step: 'Model & endpoint selection',
        detail: 'Switch between hosted providers and local inference servers per workflow.',
        controlNote: 'Test connectivity cleanly inside settings.',
      },
      {
        step: 'Transparent request routing',
        detail: 'Always know which provider is active in the current session.',
        controlNote: 'No silent model fallback without your configuration.',
      },
    ],
  },
  {
    id: 'privacy-controls',
    title: 'Granular local privacy controls',
    shortLabel: 'Privacy controls',
    editionScope: 'WindowsNotch & Pro',
    status: 'Available in desktop app',
    summary:
      'Control exactly what context NOVA can observe, whether local memory is enabled, and when microphone or screen context access is allowed.',
    screenshotUrl: null,
    videoUrl: null,
    captureAlt: 'NOVA-AI local privacy toggles and context boundaries workflow',
    steps: [
      {
        step: 'Context scope toggles',
        detail: 'Enable or restrict active-window context, clipboard reading, and screen capture independently.',
        controlNote: 'Disabled scopes are never read or sent to providers.',
      },
      {
        step: 'Local memory governance',
        detail: 'Inspect stored memory facts, disable memory entirely, or wipe entries on demand.',
        controlNote: 'Memory stays local to your desktop installation.',
      },
      {
        step: 'Zero mandatory telemetry',
        detail: 'Run NOVA without creating an online account or subscribing to a cloud backend.',
        controlNote: 'Designed around local-first ownership.',
      },
    ],
  },
  {
    id: 'updating-nova',
    title: 'Built-in verified updates',
    shortLabel: 'Updating NOVA',
    editionScope: 'WindowsNotch & Pro',
    status: 'Target in v4.1.0',
    summary:
      'Check for new official GitHub Releases directly inside NOVA, review release notes before installing, and verify package integrity.',
    screenshotUrl: null,
    videoUrl: null,
    captureAlt: 'NOVA-AI built-in updater checking official GitHub Releases',
    steps: [
      {
        step: 'Release check against GitHub',
        detail: 'Compares your installed version against official published releases for your edition.',
        controlNote: 'No silent forced restarts while you work.',
      },
      {
        step: 'Changelog preview',
        detail: 'Displays release notes and version highlights before you choose to update.',
        controlNote: 'Supports stable channel by default.',
      },
      {
        step: 'Checksum-verified install',
        detail: 'Downloads the official package and preserves your local settings and privacy preferences.',
        controlNote: 'Manual SHA-256 verification also supported from the Download page.',
      },
    ],
  },
];
