import type {CloudArchitectureStatus} from '../types/nova';

/**
 * Future NOVA Cloud Service Boundary
 *
 * Keeps all planned SaaS capabilities cleanly isolated from the current
 * local-first WindowsNotch / WindowsNotchPro desktop ecosystem.
 * No fake checkout, subscription billing, or account lock-in is implemented here.
 */
export const DEFAULT_CLOUD_ARCHITECTURE: CloudArchitectureStatus = {
  phase: 'planned',
  desktopIndependent: true,
  billingActive: false,
  plannedCapabilities: [
    {
      id: 'accounts',
      name: 'Optional NOVA Accounts',
      summary: 'Opt-in sign-in for syncing settings across machines while keeping offline local use permanent.',
      availability: 'Planned',
    },
    {
      id: 'sync',
      name: 'Encrypted Cloud Synchronization',
      summary: 'Sync preferences, shortcuts, and approved task templates securely across Windows devices.',
      availability: 'Planned',
    },
    {
      id: 'cloud-memory',
      name: 'Cloud Memory Vault',
      summary: 'Optional synced memory store with explicit user retention, export, and purge controls.',
      availability: 'Planned',
    },
    {
      id: 'multi-device',
      name: 'Multi-Device Continuity',
      summary: 'Reference task history and context seamlessly between workstation and laptop.',
      availability: 'Planned',
    },
    {
      id: 'workspaces',
      name: 'Team Workspaces',
      summary: 'Shared governance policies, approved automation playbooks, and audit visibility for teams.',
      availability: 'Planned',
    },
    {
      id: 'billing',
      name: 'Subscription Management',
      summary: 'Transparent self-service billing portal once NOVA Cloud enters general availability.',
      availability: 'Planned',
    },
  ],
};

export async function fetchCloudArchitectureStatus(): Promise<CloudArchitectureStatus> {
  try {
    const res = await fetch('/api/cloud/architecture');
    if (!res.ok) return DEFAULT_CLOUD_ARCHITECTURE;
    return (await res.json()) as CloudArchitectureStatus;
  } catch {
    return DEFAULT_CLOUD_ARCHITECTURE;
  }
}
