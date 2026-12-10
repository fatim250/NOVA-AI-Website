import 'dotenv/config';
import express, {type NextFunction, type Request, type Response} from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import type {
  CloudArchitectureStatus,
  EditionKey,
  GitHubReleaseAsset,
  ParsedRelease,
  ReleasesApiResponse,
} from './src/types/nova.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GITHUB_OWNER = 'fatim250';
const GITHUB_REPO = 'NOVA-AI';
const OFFICIAL_REPO_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;
const OFFICIAL_RELEASES_URL = `${OFFICIAL_REPO_URL}/releases`;
const GITHUB_RELEASES_API_URL = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases?per_page=15`;
const TARGET_DEV_VERSION = '4.1.0';
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Safe server-only storage path (never derived from user input)
const DATA_DIR = path.resolve(__dirname, 'data');
const SUBMISSIONS_FILE = path.resolve(DATA_DIR, 'submissions.json');

interface CachedReleases {
  timestamp: number;
  data: ReleasesApiResponse;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const FORCE_REFRESH_COOLDOWN_MS = 30 * 1000;
let releasesCache: CachedReleases | null = null;
let lastForceRefreshAt = 0;

// Sliding-window rate limiter per IP for public submission routes
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 12;
const ipRequestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const history = (ipRequestLog.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (history.length >= RATE_MAX_REQUESTS) {
    ipRequestLog.set(ip, history);
    return true;
  }
  history.push(now);
  ipRequestLog.set(ip, history);
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isTrustedGitHubUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    const allowedHosts = new Set([
      'github.com',
      'objects.githubusercontent.com',
      'release-assets.githubusercontent.com',
    ]);
    if (!allowedHosts.has(parsed.hostname)) {
      return false;
    }
    if (parsed.hostname === 'github.com') {
      return parsed.pathname.toLowerCase().startsWith(`/${GITHUB_OWNER.toLowerCase()}/${GITHUB_REPO.toLowerCase()}/`);
    }
    return true;
  } catch {
    return false;
  }
}

function classifyAsset(name: string): EditionKey | 'checksum' | 'other' {
  const lower = name.toLowerCase();
  if (
    lower.endsWith('.sha256') ||
    lower.endsWith('.sha256sum') ||
    lower.includes('sha256') ||
    lower.includes('checksum')
  ) {
    return 'checksum';
  }
  if (
    lower.includes('windowsnotchpro') ||
    lower.includes('windows-notch-pro') ||
    lower.includes('windows_notch_pro') ||
    lower.includes('notchpro') ||
    (lower.includes('nova') && lower.includes('pro'))
  ) {
    return 'windowsNotchPro';
  }
  if (
    lower.includes('windowsnotch') ||
    lower.includes('windows-notch') ||
    lower.includes('windows_notch') ||
    lower.includes('notch') ||
    lower.endsWith('.exe') ||
    lower.endsWith('.msi') ||
    lower.endsWith('.msix') ||
    lower.endsWith('.zip')
  ) {
    return 'windowsNotch';
  }
  return 'other';
}

function extractChecksumsFromNotes(body: string): Record<string, string> {
  const checksums: Record<string, string> = {};
  if (!body) return checksums;
  // Matches lines like "<64 hex chars>  filename.exe" or "filename.exe: <64 hex chars>"
  const lines = body.split(/\r?\n/);
  const hashFirst = /([a-fA-F0-9]{64})\s+\*?([A-Za-z0-9._-]+\.(?:exe|msi|msix|zip|7z))/;
  const nameFirst = /([A-Za-z0-9._-]+\.(?:exe|msi|msix|zip|7z))\s*[:=-]\s*`?([a-fA-F0-9]{64})`?/;

  for (const line of lines) {
    const m1 = line.match(hashFirst);
    if (m1) {
      checksums[m1[2]] = m1[1].toLowerCase();
      continue;
    }
    const m2 = line.match(nameFirst);
    if (m2) {
      checksums[m2[1]] = m2[2].toLowerCase();
    }
  }
  return checksums;
}

interface RawGitHubAsset {
  id?: number;
  name?: string;
  size?: number;
  download_count?: number;
  content_type?: string;
  browser_download_url?: string;
  updated_at?: string;
}

interface RawGitHubRelease {
  id?: number;
  tag_name?: string;
  name?: string;
  published_at?: string | null;
  draft?: boolean;
  prerelease?: boolean;
  html_url?: string;
  body?: string;
  assets?: RawGitHubAsset[];
}

function normalizeRelease(raw: RawGitHubRelease): ParsedRelease | null {
  if (raw.draft) return null;
  const htmlUrl = typeof raw.html_url === 'string' && isTrustedGitHubUrl(raw.html_url)
    ? raw.html_url
    : OFFICIAL_RELEASES_URL;
  const body = typeof raw.body === 'string' ? raw.body.slice(0, 12000) : '';
  const extractedChecksums = extractChecksumsFromNotes(body);

  const windowsNotchAssets: GitHubReleaseAsset[] = [];
  const windowsNotchProAssets: GitHubReleaseAsset[] = [];
  const checksumAssets: GitHubReleaseAsset[] = [];
  const otherAssets: GitHubReleaseAsset[] = [];

  const rawAssets = Array.isArray(raw.assets) ? raw.assets : [];
  for (const asset of rawAssets) {
    if (!asset || typeof asset.name !== 'string' || typeof asset.browser_download_url !== 'string') {
      continue;
    }
    if (!isTrustedGitHubUrl(asset.browser_download_url)) {
      continue;
    }
    const edition = classifyAsset(asset.name);
    const parsedAsset: GitHubReleaseAsset = {
      id: Number(asset.id) || 0,
      name: asset.name,
      size: Number(asset.size) || 0,
      downloadCount: Number(asset.download_count) || 0,
      contentType: typeof asset.content_type === 'string' ? asset.content_type : 'application/octet-stream',
      browserDownloadUrl: asset.browser_download_url,
      updatedAt: typeof asset.updated_at === 'string' ? asset.updated_at : '',
      edition,
      sha256: extractedChecksums[asset.name],
    };

    if (edition === 'windowsNotch') windowsNotchAssets.push(parsedAsset);
    else if (edition === 'windowsNotchPro') windowsNotchProAssets.push(parsedAsset);
    else if (edition === 'checksum') checksumAssets.push(parsedAsset);
    else otherAssets.push(parsedAsset);
  }

  return {
    id: Number(raw.id) || 0,
    tagName: typeof raw.tag_name === 'string' ? raw.tag_name : 'untagged',
    name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : (raw.tag_name || 'Release'),
    publishedAt: typeof raw.published_at === 'string' ? raw.published_at : null,
    prerelease: Boolean(raw.prerelease),
    htmlUrl,
    body,
    windowsNotchAssets,
    windowsNotchProAssets,
    checksumAssets,
    otherAssets,
    extractedChecksums,
  };
}

async function fetchOfficialReleases(forceRefresh = false): Promise<ReleasesApiResponse> {
  const now = Date.now();
  if (releasesCache) {
    const cacheValid = now - releasesCache.timestamp < CACHE_TTL_MS;
    const refreshAllowed = forceRefresh && now - lastForceRefreshAt > FORCE_REFRESH_COOLDOWN_MS;
    if (cacheValid && !refreshAllowed) {
      return {...releasesCache.data, cached: true};
    }
  }
  if (forceRefresh) {
    lastForceRefreshAt = now;
  }

  const checkedAt = new Date().toISOString();
  const baseResponse: Omit<ReleasesApiResponse, 'status'> = {
    repository: `${GITHUB_OWNER}/${GITHUB_REPO}`,
    officialRepoUrl: OFFICIAL_REPO_URL,
    officialReleasesUrl: OFFICIAL_RELEASES_URL,
    targetDevelopmentVersion: TARGET_DEV_VERSION,
    checkedAt,
    cached: false,
    latestStable: null,
    latestPrerelease: null,
    releases: [],
  };

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'NOVA-AI-Official-Website/4.1.0',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN.trim().length > 0) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(GITHUB_RELEASES_API_URL, {
      headers,
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (response.status === 404) {
      const payload: ReleasesApiResponse = {
        ...baseResponse,
        status: 'repo_unavailable',
        message:
          'No public GitHub releases are currently returned by the repository endpoint. Official packages will appear automatically here as soon as a public release is published on GitHub.',
      };
      releasesCache = {timestamp: now, data: payload};
      return payload;
    }

    if (response.status === 403 || response.status === 429) {
      const payload: ReleasesApiResponse = {
        ...baseResponse,
        status: 'rate_limited',
        message:
          'GitHub Releases API rate limit reached from this host. Visit the official GitHub Releases page directly to inspect and download verified assets.',
      };
      releasesCache = {timestamp: now, data: payload};
      return payload;
    }

    if (!response.ok) {
      const payload: ReleasesApiResponse = {
        ...baseResponse,
        status: 'network_error',
        message: `GitHub Releases API returned HTTP ${response.status}. You can check official builds directly on GitHub Releases.`,
      };
      return payload;
    }

    const rawData = (await response.json()) as unknown;
    if (!Array.isArray(rawData)) {
      const payload: ReleasesApiResponse = {
        ...baseResponse,
        status: 'no_releases',
        message: 'No published releases were found for fatim250/NOVA-AI yet.',
      };
      releasesCache = {timestamp: now, data: payload};
      return payload;
    }

    const parsed = rawData
      .map((item) => normalizeRelease(item as RawGitHubRelease))
      .filter((item): item is ParsedRelease => item !== null);

    if (parsed.length === 0) {
      const payload: ReleasesApiResponse = {
        ...baseResponse,
        status: 'no_releases',
        message:
          'The official GitHub repository does not have a published release package yet. Version 4.1.0 builds will populate automatically once published.',
      };
      releasesCache = {timestamp: now, data: payload};
      return payload;
    }

    const latestStable = parsed.find((r) => !r.prerelease) ?? null;
    const latestPrerelease = parsed.find((r) => r.prerelease) ?? null;

    const payload: ReleasesApiResponse = {
      ...baseResponse,
      status: 'ok',
      latestStable,
      latestPrerelease,
      releases: parsed,
    };
    releasesCache = {timestamp: now, data: payload};
    return payload;
  } catch {
    return {
      ...baseResponse,
      status: 'network_error',
      message:
        'Unable to reach GitHub Releases API right now. Please retry or open the official GitHub Releases page directly.',
    };
  }
}

// Validation helpers for community & contact forms
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SECRET_PATTERN = /(sk-[a-zA-Z0-9]{16,}|ghp_[a-zA-Z0-9]{20,}|AIza[0-9A-Za-z_-]{25,}|-----BEGIN [A-Z ]+PRIVATE KEY-----)/;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function containsSensitiveSecret(text: string): boolean {
  return SECRET_PATTERN.test(text);
}

interface StoredSubmission {
  referenceId: string;
  type: 'early-access' | 'feedback' | 'feature-request' | 'contact';
  submittedAt: string;
  payload: Record<string, string | boolean>;
}

function saveSubmission(entry: StoredSubmission): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  let existing: StoredSubmission[] = [];
  if (fs.existsSync(SUBMISSIONS_FILE)) {
    try {
      const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(entry);
  // Keep file bounded to latest 1000 entries
  if (existing.length > 1000) {
    existing = existing.slice(existing.length - 1000);
  }
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

function verifyAntiSpam(req: Request, res: Response): boolean {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    res.status(429).json({
      ok: false,
      message: 'Too many submissions from this address. Please wait a few minutes before trying again.',
    });
    return false;
  }

  const body = req.body as Record<string, unknown> | null;
  if (!body || typeof body !== 'object') {
    res.status(400).json({ok: false, message: 'Invalid submission payload.'});
    return false;
  }

  // Honeypot trap: automated bots fill hidden website field
  const honeypot = cleanString(body.website, 200);
  if (honeypot.length > 0) {
    res.status(200).json({
      ok: true,
      referenceId: `NOVA-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      message: 'Submission received.',
    });
    return false;
  }

  return true;
}

const CLOUD_ARCHITECTURE: CloudArchitectureStatus = {
  phase: 'planned',
  desktopIndependent: true,
  billingActive: false,
  plannedCapabilities: [
    {
      id: 'accounts',
      name: 'Optional NOVA Accounts',
      summary: 'Opt-in identity layer for cross-device preferences without requiring an account for local desktop use.',
      availability: 'Planned',
    },
    {
      id: 'sync',
      name: 'Encrypted Cloud Synchronization',
      summary: 'End-to-end encrypted configuration and workflow sync across multiple Windows machines.',
      availability: 'Planned',
    },
    {
      id: 'cloud-memory',
      name: 'Cloud Memory Vault',
      summary: 'Optional user-controlled memory synchronization with explicit retention and delete controls.',
      availability: 'Planned',
    },
    {
      id: 'multi-device',
      name: 'Multi-Device Continuity',
      summary: 'Hand off task histories and approved templates across desktop and laptop installations.',
      availability: 'Planned',
    },
    {
      id: 'workspaces',
      name: 'Team Workspaces',
      summary: 'Shared prompt policies, provider governance, and audited task templates for organizations.',
      availability: 'Planned',
    },
    {
      id: 'billing',
      name: 'Subscription Management',
      summary: 'Transparent billing portal once NOVA Cloud launches. No paid plans are charged today.',
      availability: 'Planned',
    },
  ],
};

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Security headers (preserve iframe compatibility by not emitting X-Frame-Options: DENY)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({limit: '32kb'}));

  // Official GitHub Releases API proxy
  app.get('/api/releases', async (req: Request, res: Response) => {
    const forceRefresh = req.query.refresh === '1';
    const data = await fetchOfficialReleases(forceRefresh);
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.json(data);
  });

  // Future NOVA Cloud Architecture status (transparently planned, zero fake billing)
  app.get('/api/cloud/architecture', (_req: Request, res: Response) => {
    res.json(CLOUD_ARCHITECTURE);
  });

  // Early-access community registration
  app.post('/api/community/early-access', (req: Request, res: Response) => {
    if (!verifyAntiSpam(req, res)) return;
    const body = req.body as Record<string, unknown>;
    const name = cleanString(body.name, 80);
    const email = cleanString(body.email, 160).toLowerCase();
    const editionInterest = cleanString(body.editionInterest, 40) || 'WindowsNotch';
    const primaryUseCase = cleanString(body.primaryUseCase, 400);
    const emailUpdates = Boolean(body.emailUpdates);
    const privacyConsent = Boolean(body.privacyConsent);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = 'Please enter your name or handle (at least 2 characters).';
    if (!EMAIL_REGEX.test(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (!privacyConsent) fieldErrors.privacyConsent = 'Please confirm the privacy notice to register.';
    if (containsSensitiveSecret(`${name} ${primaryUseCase}`)) {
      fieldErrors.primaryUseCase = 'Please do not include API keys, tokens, or passwords in community forms.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({ok: false, message: 'Please review the highlighted fields.', fieldErrors});
      return;
    }

    const referenceId = `NOVA-EA-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    saveSubmission({
      referenceId,
      type: 'early-access',
      submittedAt,
      payload: {name, email, editionInterest, primaryUseCase, emailUpdates, privacyConsent},
    });

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt,
      message: 'You are registered for the NOVA-AI early community. We never ask for passwords or API keys.',
    });
  });

  // Product feedback submission
  app.post('/api/community/feedback', (req: Request, res: Response) => {
    if (!verifyAntiSpam(req, res)) return;
    const body = req.body as Record<string, unknown>;
    const name = cleanString(body.name, 80);
    const email = cleanString(body.email, 160).toLowerCase();
    const edition = cleanString(body.edition, 40) || 'WindowsNotch';
    const area = cleanString(body.area, 60) || 'General';
    const message = cleanString(body.message, 2000);
    const privacyConsent = Boolean(body.privacyConsent);

    const fieldErrors: Record<string, string> = {};
    if (email && !EMAIL_REGEX.test(email)) fieldErrors.email = 'Please enter a valid email address or leave blank.';
    if (message.length < 12) fieldErrors.message = 'Please share at least 12 characters of feedback.';
    if (!privacyConsent) fieldErrors.privacyConsent = 'Please acknowledge the privacy notice before sending.';
    if (containsSensitiveSecret(message)) {
      fieldErrors.message = 'Detected a possible API key or credential. Please remove secrets before submitting.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({ok: false, message: 'Please review the highlighted fields.', fieldErrors});
      return;
    }

    const referenceId = `NOVA-FB-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    saveSubmission({
      referenceId,
      type: 'feedback',
      submittedAt,
      payload: {name: name || 'Anonymous', email, edition, area, message, privacyConsent},
    });

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt,
      message: 'Feedback recorded. Thank you for helping shape NOVA-AI 4.1.0 and beyond.',
    });
  });

  // Feature request submission
  app.post('/api/community/feature-request', (req: Request, res: Response) => {
    if (!verifyAntiSpam(req, res)) return;
    const body = req.body as Record<string, unknown>;
    const title = cleanString(body.title, 120);
    const category = cleanString(body.category, 60) || 'Autonomous Tasks';
    const email = cleanString(body.email, 160).toLowerCase();
    const details = cleanString(body.details, 2000);
    const privacyConsent = Boolean(body.privacyConsent);

    const fieldErrors: Record<string, string> = {};
    if (title.length < 6) fieldErrors.title = 'Please provide a concise title (at least 6 characters).';
    if (details.length < 20) fieldErrors.details = 'Please describe the workflow and expected benefit (20+ characters).';
    if (email && !EMAIL_REGEX.test(email)) fieldErrors.email = 'Please enter a valid email address or leave blank.';
    if (!privacyConsent) fieldErrors.privacyConsent = 'Please acknowledge the privacy notice before submitting.';
    if (containsSensitiveSecret(`${title} ${details}`)) {
      fieldErrors.details = 'Detected a possible API key or secret. Please remove credentials before submitting.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({ok: false, message: 'Please review the highlighted fields.', fieldErrors});
      return;
    }

    const referenceId = `NOVA-FR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    saveSubmission({
      referenceId,
      type: 'feature-request',
      submittedAt,
      payload: {title, category, email, details, privacyConsent},
    });

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt,
      message: 'Feature request logged for roadmap triage.',
    });
  });

  // Contact & collaboration enquiry
  app.post('/api/contact', (req: Request, res: Response) => {
    if (!verifyAntiSpam(req, res)) return;
    const body = req.body as Record<string, unknown>;
    const name = cleanString(body.name, 80);
    const email = cleanString(body.email, 160).toLowerCase();
    const topic = cleanString(body.topic, 60) || 'Support';
    const organization = cleanString(body.organization, 120);
    const message = cleanString(body.message, 2500);
    const privacyConsent = Boolean(body.privacyConsent);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = 'Please enter your name.';
    if (!EMAIL_REGEX.test(email)) fieldErrors.email = 'Please provide a valid return email address.';
    if (message.length < 15) fieldErrors.message = 'Please include enough detail so we can respond accurately.';
    if (!privacyConsent) fieldErrors.privacyConsent = 'Please confirm the privacy notice to submit your enquiry.';
    if (containsSensitiveSecret(message)) {
      fieldErrors.message = 'Please remove any API keys or private credentials before sending.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({ok: false, message: 'Please review the highlighted fields.', fieldErrors});
      return;
    }

    const referenceId = `NOVA-CT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    saveSubmission({
      referenceId,
      type: 'contact',
      submittedAt,
      payload: {name, email, topic, organization, message, privacyConsent},
    });

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt,
      message: 'Enquiry received. We review support and collaboration messages directly.',
    });
  });

  // Dynamic sitemap.xml respecting APP_URL
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const configuredBase = (process.env.APP_URL || '').replace(/\/+$/, '');
    const rawHost = (req.get('host') || 'localhost:3000').replace(/[^a-zA-Z0-9.:-]/g, '');
    const safeProto = req.protocol === 'https' ? 'https' : 'http';
    let hostBase = `${safeProto}://${rawHost}`;
    if (configuredBase && !configuredBase.includes('MY_APP_URL')) {
      try {
        const parsed = new URL(configuredBase);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
          hostBase = `${parsed.protocol}//${parsed.host}`;
        }
      } catch {
        // Fallback to sanitized request host
      }
    }
    const routes = [
      '/',
      '/features',
      '/download',
      '/pricing',
      '/docs',
      '/roadmap',
      '/community',
      '/about',
      '/contact',
      '/ai-desktop-assistant',
      '/windows-productivity-assistant',
      '/autonomous-task-assistant',
      '/ai-powered-desktop-productivity',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map(
        (route) =>
          `  <url><loc>${hostBase}${route}</loc><changefreq>${route === '/download' ? 'daily' : 'weekly'}</changefreq><priority>${route === '/' ? '1.0' : '0.8'}</priority></url>`
      )
      .join('\n')}\n</urlset>`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  // Mount Vite dev middleware or serve production dist
  if (!IS_PROD) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {maxAge: '1h', index: false}));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NOVA-AI website listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start NOVA-AI server:', err);
  process.exit(1);
});
