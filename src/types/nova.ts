export type EditionKey = 'windowsNotch' | 'windowsNotchPro';

export interface GitHubReleaseAsset {
  id: number;
  name: string;
  size: number;
  downloadCount: number;
  contentType: string;
  browserDownloadUrl: string;
  updatedAt: string;
  edition: EditionKey | 'checksum' | 'other';
  sha256?: string;
}

export interface ParsedRelease {
  id: number;
  tagName: string;
  name: string;
  publishedAt: string | null;
  prerelease: boolean;
  htmlUrl: string;
  body: string;
  windowsNotchAssets: GitHubReleaseAsset[];
  windowsNotchProAssets: GitHubReleaseAsset[];
  checksumAssets: GitHubReleaseAsset[];
  otherAssets: GitHubReleaseAsset[];
  extractedChecksums: Record<string, string>;
}

export type ReleaseFetchStatus =
  | 'ok'
  | 'no_releases'
  | 'repo_unavailable'
  | 'rate_limited'
  | 'network_error';

export interface ReleasesApiResponse {
  status: ReleaseFetchStatus;
  repository: string;
  officialRepoUrl: string;
  officialReleasesUrl: string;
  targetDevelopmentVersion: string;
  checkedAt: string;
  cached: boolean;
  message?: string;
  latestStable: ParsedRelease | null;
  latestPrerelease: ParsedRelease | null;
  releases: ParsedRelease[];
}

export interface CommunitySubmissionResponse {
  ok: boolean;
  referenceId?: string;
  submittedAt?: string;
  message: string;
  fieldErrors?: Record<string, string>;
}

export interface CloudArchitectureStatus {
  phase: 'planned';
  desktopIndependent: boolean;
  billingActive: boolean;
  plannedCapabilities: Array<{
    id: string;
    name: string;
    summary: string;
    availability: 'Planned';
  }>;
}
