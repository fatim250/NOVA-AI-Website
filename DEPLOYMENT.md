# NOVA-AI Website — Deployment & Operations Guide

This guide covers deploying the official NOVA-AI marketing and product website to a custom production domain with secure server-side configuration, live GitHub Releases integration, and privacy-respecting analytics.

---

## 1. Architecture Overview

- **Frontend**: React 19 + TypeScript + Tailwind CSS v4 (Vite production bundle in `dist/`).
- **Server (`server.ts`)**: Express runtime serving the built SPA, dynamic `/sitemap.xml`, live GitHub Releases API proxy (`/api/releases`), future NOVA Cloud readiness metadata (`/api/cloud/architecture`), and validated, rate-limited community/contact endpoints (`/api/community/*`, `/api/contact`).
- **Desktop Independence**: The Windows desktop applications (`WindowsNotch` and `WindowsNotchPro`) remain completely independent of this website and any future NOVA Cloud backend.

---

## 2. Environment Configuration

Copy `.env.example` to `.env` (or configure secrets in your cloud host's secret manager). Never commit `.env` files or expose secrets via `VITE_*` variables.

| Variable | Required | Scope | Purpose |
| :--- | :--- | :--- | :--- |
| `APP_URL` | Yes (Production) | Server | Canonical domain (e.g. `https://nova-ai.app`) used in `/sitemap.xml`. |
| `GITHUB_TOKEN` | Recommended | Server | Read-only fine-grained GitHub PAT (`public_repo`) raising Releases API quota from 60/hr to 5,000/hr. |
| `NOVA_CONTACT_EMAIL` | Optional | Server | Destination address metadata if you later connect SMTP or webhook forwarding. |
| `PORT` | Optional | Server | Listening port (defaults to `3000`). |
| `NODE_ENV` | Yes (Production) | Server | Set to `production` to serve prebuilt static assets from `dist/`. |

---

## 3. Production Build & Start

```bash
# 1. Install dependencies
npm ci

# 2. Run typecheck and build static client bundle
npm run lint
npm run build

# 3. Start production server
NODE_ENV=production PORT=3000 npm start
```

> **Note on Node.js runtime**: Node.js 22.6+ supports running TypeScript directly via `node server.ts` (or use `npx tsx server.ts` on Node 20 LTS).

---

## 4. Custom Domain & DNS Configuration

Recommended hosts: **Google Cloud Run**, **Render**, **Fly.io**, or **Railway** (any Node.js container host supporting `PORT` and HTTPS termination).

1. **Map your apex domain and `www` subdomain** in your hosting provider's custom domain console:
   - Apex (`nova-ai.app`): Point `A` / `AAAA` records (or `ALIAS`/`ANAME` if supported by your DNS provider) to your host's edge IPs.
   - Subdomain (`www.nova-ai.app`): Add a `CNAME` record targeting your provider's managed hostname and configure a `301` redirect to the canonical apex domain.
2. **TLS / HTTPS**: Enable managed Let's Encrypt or Google-managed TLS certificates and enforce HTTPS redirects.
3. **Update `APP_URL`**: Set `APP_URL=https://your-domain.com` in production environment variables so `/sitemap.xml` emits canonical URLs.
4. **Search Engine Verification**: Submit `https://your-domain.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

---

## 5. Adding Official v4.1.0 Product Screenshots & Demo Videos

To preserve complete honesty, the website never presents synthetic mockups as raw application screenshots. When you capture real WindowsNotch / WindowsNotchPro v4.1.0 screenshots or `.mp4`/`.webm` walkthrough clips:

1. Place real captures under `public/media/screenshots/` and `public/media/demos/`.
2. Register the file paths in `src/config/mediaManifest.ts`.
3. The demonstration sections on the Home and Features pages will automatically switch from the interactive architecture preview to your real captured media with captions and accessibility alt text.

---

## 6. Privacy-Conscious Analytics (Optional)

No third-party tracking scripts or cookies are enabled by default. If you add aggregate traffic analytics later:
- Prefer cookieless, privacy-first tools (Plausible, Umami, or Cloudflare Web Analytics).
- Gate optional analytics behind explicit visitor consent and honor `Do Not Track` / Global Privacy Control (`navigator.globalPrivacyControl`).
- Never send form inputs, emails, or prompt examples to analytics providers.

---

## 7. Future NOVA Cloud SaaS Readiness

The codebase isolates future cloud interfaces inside `src/services/cloudArchitecture.ts` and `/api/cloud/architecture`. When NOVA Cloud launches, add authentication, encrypted sync APIs, and billing webhooks strictly behind versioned `/api/v1/cloud/*` routes without breaking local-first WindowsNotch installations.
