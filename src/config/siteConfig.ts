export const SITE_CONFIG = {
  brandName: 'NOVA-AI',
  tagline: 'Your computer. Your assistant. Your control.',
  targetVersion: '4.1.0',
  githubUrl: 'https://github.com/fatim250/NOVA-AI',
  githubReleasesUrl: 'https://github.com/fatim250/NOVA-AI/releases',
  githubIssuesUrl: 'https://github.com/fatim250/NOVA-AI/issues',
  githubBugReportUrl: 'https://github.com/fatim250/NOVA-AI/issues/new?labels=bug&title=%5BBug%5D+',
  githubFeatureRequestUrl: 'https://github.com/fatim250/NOVA-AI/issues/new?labels=enhancement&title=%5BFeature%5D+',
  githubDiscussionsUrl: 'https://github.com/fatim250/NOVA-AI/discussions',
  editions: {
    standard: {
      name: 'WindowsNotch',
      subtitle: 'Core desktop assistant for Windows',
      summary:
        'Lightweight notch interface for Windows 10 and 11 with instant voice interaction, context intelligence, local privacy settings, and bring-your-own AI provider setup.',
    },
    pro: {
      name: 'WindowsNotchPro',
      subtitle: 'Extended autonomous workflow suite',
      summary:
        'Adds expanded Task Center controls, multi-step autonomous execution with step-by-step approval gates, extended task history, and advanced local memory workflows.',
    },
  },
} as const;

export const GENERATED_VISUALS = {
  heroWorkstation: '/src/assets/images/nova_hero_workstation_1796930491484.jpg',
  voiceDesk: '/src/assets/images/nova_voice_desk_1796930492372.jpg',
  privacyArchitecture: '/src/assets/images/nova_privacy_architecture_1796930492543.jpg',
  editionsWorkspace: '/src/assets/images/nova_editions_workspace_1796930493139.jpg',
} as const;

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  navLabel?: string;
}

export const ROUTE_METADATA: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    title: 'NOVA-AI — Your Computer. Your Assistant. Your Control.',
    description:
      'Official website for NOVA-AI WindowsNotch and WindowsNotchPro. Privacy-conscious AI desktop assistant for Windows with voice interaction, Task Center, and autonomous task execution.',
    navLabel: 'Home',
  },
  '/features': {
    path: '/features',
    title: 'Features — NOVA-AI WindowsNotch & WindowsNotchPro',
    description:
      'Explore NOVA-AI v4.1.0 capabilities: autonomous task execution, Task Center approvals, voice interaction, context intelligence, local memory, AI provider choice, and privacy controls.',
    navLabel: 'Features',
  },
  '/download': {
    path: '/download',
    title: 'Download NOVA-AI — Official WindowsNotch & WindowsNotchPro Releases',
    description:
      'Download official WindowsNotch and WindowsNotchPro installers directly from GitHub Releases with SHA-256 verification, release notes, and Windows installation steps.',
    navLabel: 'Download',
  },
  '/pricing': {
    path: '/pricing',
    title: 'Pricing — NOVA-AI Community Edition & Planned Cloud Services',
    description:
      'Compare NOVA-AI Community Edition (available now) with clearly labeled planned future NOVA Cloud and Business editions. No fake subscriptions or paywalls.',
    navLabel: 'Pricing',
  },
  '/docs': {
    path: '/docs',
    title: 'Documentation — NOVA-AI Setup, Privacy & Troubleshooting',
    description:
      'Official NOVA-AI documentation covering Windows installation, initial configuration, AI provider setup, local privacy controls, troubleshooting, and built-in updates.',
    navLabel: 'Docs',
  },
  '/roadmap': {
    path: '/roadmap',
    title: 'Roadmap — NOVA-AI Version 4.1.0 & Future Milestones',
    description:
      'Follow active NOVA-AI v4.1.0 development, completed milestones, planned capabilities, and community suggestions.',
    navLabel: 'Roadmap',
  },
  '/community': {
    path: '/community',
    title: 'Community — Early Access, Feedback & GitHub Collaboration | NOVA-AI',
    description:
      'Join the NOVA-AI early community, register for release updates, submit feedback or feature requests, report bugs on GitHub, and learn how to contribute.',
    navLabel: 'Community',
  },
  '/about': {
    path: '/about',
    title: 'About NOVA-AI — Mission, Development Story & Vision',
    description:
      'Learn why NOVA-AI is built around local user control, transparent task execution, and privacy-respecting desktop intelligence for Windows.',
    navLabel: 'About',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact — Support & Collaboration Enquiries | NOVA-AI',
    description:
      'Contact the NOVA-AI project team for technical support guidance, security disclosures, or engineering collaboration.',
    navLabel: 'Contact',
  },
  '/ai-desktop-assistant': {
    path: '/ai-desktop-assistant',
    title: 'AI Desktop Assistant for Windows — NOVA-AI',
    description:
      'Discover an AI desktop assistant built for Windows users who want native voice control, transparent task approvals, and bring-your-own AI provider privacy.',
  },
  '/windows-productivity-assistant': {
    path: '/windows-productivity-assistant',
    title: 'Windows Productivity Assistant — WindowsNotch & WindowsNotchPro',
    description:
      'Stay in flow with a quiet Windows productivity assistant anchored cleanly at the top of your screen, combining Task Center and context intelligence.',
  },
  '/autonomous-task-assistant': {
    path: '/autonomous-task-assistant',
    title: 'Autonomous Task Assistant with Human Approvals — NOVA-AI',
    description:
      'Run multi-step desktop workflows with an autonomous task assistant that shows every planned step and waits for explicit user approval before acting.',
  },
  '/ai-powered-desktop-productivity': {
    path: '/ai-powered-desktop-productivity',
    title: 'AI-Powered Desktop Productivity Under Your Control — NOVA-AI',
    description:
      'Bring AI-powered desktop productivity to Windows 10 and 11 while keeping your API keys, memory controls, and provider choices strictly local.',
  },
};
