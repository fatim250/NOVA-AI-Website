/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Layout} from './components/Layout';
import {PageTransition} from './components/MotionPrimitives';
import {Link, RouterProvider, useRouter} from './lib/router';
import {ThemeProvider} from './lib/theme';
import {AboutPage} from './pages/AboutPage';
import {CommunityPage} from './pages/CommunityPage';
import {ContactPage} from './pages/ContactPage';
import {DocsPage} from './pages/DocsPage';
import {DownloadPage} from './pages/DownloadPage';
import {FeaturesPage} from './pages/FeaturesPage';
import {HomePage} from './pages/HomePage';
import {PricingPage} from './pages/PricingPage';
import {RoadmapPage} from './pages/RoadmapPage';
import {SeoLandingPage} from './pages/SeoLandingPage';

function NotFoundPage() {
  return (
    <section className="py-24 nova-hero-atmosphere">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 text-center space-y-5">
        <p className="text-xs font-medium tabular-nums-mono text-blue-700 dark:text-blue-400">
          404 · Page not found
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
          This page does not exist
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400">
          Return to the NOVA-AI home page or open the official Windows Download Center.
        </p>
        <div className="pt-2 flex items-center justify-center gap-4">
          <Link
            to="/"
            className="rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/download"
            className="rounded-lg border border-slate-300 dark:border-white/15 px-5 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/[0.05] transition-colors"
          >
            Download Center
          </Link>
        </div>
      </div>
    </section>
  );
}

function ActiveRoute() {
  const {path} = useRouter();

  const renderPage = () => {
    switch (path) {
      case '/':
        return <HomePage />;
      case '/features':
        return <FeaturesPage />;
      case '/download':
        return <DownloadPage />;
      case '/pricing':
        return <PricingPage />;
      case '/docs':
        return <DocsPage />;
      case '/roadmap':
        return <RoadmapPage />;
      case '/community':
        return <CommunityPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/ai-desktop-assistant':
        return <SeoLandingPage topic="ai-desktop-assistant" />;
      case '/windows-productivity-assistant':
        return <SeoLandingPage topic="windows-productivity-assistant" />;
      case '/autonomous-task-assistant':
        return <SeoLandingPage topic="autonomous-task-assistant" />;
      case '/ai-powered-desktop-productivity':
        return <SeoLandingPage topic="ai-powered-desktop-productivity" />;
      default:
        return <NotFoundPage />;
    }
  };

  return <PageTransition routeKey={path}>{renderPage()}</PageTransition>;
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <Layout>
          <ActiveRoute />
        </Layout>
      </RouterProvider>
    </ThemeProvider>
  );
}
