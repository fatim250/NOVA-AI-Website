import React, {useState} from 'react';
import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {Link, useRouter} from '../lib/router';
import {useTheme} from '../lib/theme';
import {NOVA_EASE} from './MotionPrimitives';

const PRIMARY_NAV = [
  {to: '/features', label: 'Features'},
  {to: '/download', label: 'Download'},
  {to: '/pricing', label: 'Pricing'},
  {to: '/docs', label: 'Docs'},
  {to: '/roadmap', label: 'Roadmap'},
];

const FOOTER_PRODUCT = [
  {to: '/', label: 'Home'},
  {to: '/features', label: 'Features'},
  {to: '/download', label: 'Download'},
  {to: '/pricing', label: 'Pricing'},
  {to: '/roadmap', label: 'Roadmap'},
];

const FOOTER_RESOURCES = [
  {to: '/docs', label: 'Documentation'},
  {to: '/community', label: 'Community'},
  {to: '/about', label: 'About NOVA-AI'},
  {to: '/contact', label: 'Contact'},
];

const FOOTER_GUIDES = [
  {to: '/ai-desktop-assistant', label: 'AI Desktop Assistant'},
  {to: '/windows-productivity-assistant', label: 'Windows Productivity Assistant'},
  {to: '/autonomous-task-assistant', label: 'Autonomous Task Assistant'},
  {to: '/ai-powered-desktop-productivity', label: 'AI-Powered Desktop Productivity'},
];

export function NovaLogoMark({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="2.25"
        y="4.25"
        width="19.5"
        height="15.5"
        rx="3.75"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <rect x="7.75" y="6.85" width="8.5" height="2.35" rx="1.175" fill="currentColor" />
      <path
        d="M8.5 14.75L11.2 12.1L15.5 15.25"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Layout({children}: {children: React.ReactNode}) {
  const {path} = useRouter();
  const {theme, setTheme} = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#090B10] dark:text-slate-100 transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        {/* Strict 3-Zone Top Bar Contract with restrained frosted graphite glass */}
        <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-white/[0.07] bg-[#F8FAFC]/85 dark:bg-[#090B10]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
            {/* Zone 1: Single-element Brand Wordmark */}
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
            >
              <NovaLogoMark className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span className="font-display tracking-[-0.02em]">NOVA-AI</span>
            </Link>

            {/* Zone 2: 5 concise single-line navigation links */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
              {PRIMARY_NAV.map((item) => {
                const active = path === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-slate-950 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nova-nav-indicator"
                        transition={{duration: 0.2, ease: NOVA_EASE}}
                        className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-blue-600 dark:bg-blue-400"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: 1 primary CTA (+ mobile menu trigger on narrow screens) */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/download"
                onClick={() => setMobileMenuOpen(false)}
                className="hidden sm:inline-flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2 text-sm font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090B10]"
              >
                Download NOVA
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Animated Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{opacity: 0, y: -6}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.18, ease: NOVA_EASE}}
                className="md:hidden border-t border-slate-200 dark:border-white/[0.07] bg-white/95 dark:bg-[#0E121A]/95 backdrop-blur-xl"
              >
                <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-5 py-5 flex flex-col gap-1">
                  {[
                    {to: '/', label: 'Home'},
                    ...PRIMARY_NAV,
                    {to: '/community', label: 'Community'},
                    {to: '/about', label: 'About'},
                    {to: '/contact', label: 'Contact'},
                  ].map((item) => {
                    const active = path === item.to;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                          active
                            ? 'bg-slate-100 dark:bg-white/[0.07] text-slate-950 dark:text-white'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}

                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/[0.08] flex items-center justify-between gap-4">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Appearance</span>
                    <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-white/10 p-1 bg-slate-100 dark:bg-[#090B10]">
                      <button
                        type="button"
                        onClick={() => setTheme('light')}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          theme === 'light'
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                        Light
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheme('dark')}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          theme === 'dark'
                            ? 'bg-slate-800 text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                        Dark
                      </button>
                    </div>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main id="main-content" className="flex-1">
          {children}
        </main>

        {/* Quiet Editorial Graphite Footer */}
        <footer className="border-t border-slate-200/80 dark:border-white/[0.07] bg-white dark:bg-[#0B0E14]">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-4 space-y-4">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-950 dark:text-white"
                >
                  <NovaLogoMark className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-display">NOVA-AI</span>
                </Link>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-xs">
                  {SITE_CONFIG.tagline} Native Windows desktop intelligence built around WindowsNotch and WindowsNotchPro.
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Appearance</span>
                  <div
                    role="group"
                    aria-label="Color theme preference"
                    className="inline-flex items-center rounded-lg border border-slate-200 dark:border-white/10 p-0.5 bg-slate-100/90 dark:bg-[#090B10]"
                  >
                    <button
                      type="button"
                      onClick={() => setTheme('light')}
                      aria-pressed={theme === 'light'}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        theme === 'light'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      Light
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme('dark')}
                      aria-pressed={theme === 'dark'}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        theme === 'dark'
                          ? 'bg-white/10 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      Dark
                    </button>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 space-y-3.5">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">Product</h3>
                <ul className="space-y-2.5">
                  {FOOTER_PRODUCT.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3 space-y-3.5">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">Project & Support</h3>
                <ul className="space-y-2.5">
                  {FOOTER_RESOURCES.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a
                      href={SITE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                    >
                      GitHub Repository
                    </a>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-3 space-y-3.5">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">Workflow Guides</h3>
                <ul className="space-y-2.5">
                  {FOOTER_GUIDES.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-14 pt-6 border-t border-slate-200/80 dark:border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
              <p>
                © {new Date().getFullYear()} NOVA-AI. WindowsNotch and WindowsNotchPro run independently on Windows without requiring cloud services.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/docs#privacy" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">
                  Privacy Architecture
                </Link>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_CONFIG.githubReleasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
                >
                  Official Releases
                </a>
                <span aria-hidden="true">·</span>
                <Link to="/contact" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
