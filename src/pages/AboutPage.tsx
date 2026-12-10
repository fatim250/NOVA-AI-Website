import {ArrowRight, ExternalLink} from 'lucide-react';
import {MediaFrame} from '../components/MediaFrame';
import {GENERATED_VISUALS, SITE_CONFIG} from '../config/siteConfig';
import {Link} from '../lib/router';

const PRINCIPLES = [
  {
    number: '01',
    title: 'User sovereignty over automation',
    body: 'Software that runs on your computer should answer to you. NOVA surfaces planned actions clearly and asks for approval before sensitive operations execute.',
  },
  {
    number: '02',
    title: 'Restraint over visual noise',
    body: 'A desktop assistant should feel like part of Windows, not a flashy sci-fi cockpit competing with your actual work. WindowsNotch stays quiet until needed.',
  },
  {
    number: '03',
    title: 'Provider independence',
    body: 'You should choose whether requests go to a hosted AI API or a local model running on your own GPU—without being forced through a proprietary middleman.',
  },
  {
    number: '04',
    title: 'Honest communication',
    body: 'We distinguish clearly between shipped capabilities, active v4.1.0 engineering, and planned future services like NOVA Cloud.',
  },
];

export function AboutPage() {
  return (
    <div>
      {/* Mission */}
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  About NOVA-AI · Mission & Vision
                </p>
                <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-950 dark:text-white">
                  Building a desktop assistant worthy of your trust
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                  Most modern AI tools pull you out of your operating system into browser tabs while demanding opaque cloud accounts and broad permissions. NOVA-AI starts from the opposite premise: intelligent assistance belongs natively on Windows, anchored quietly at the top edge of your screen, under strict local control.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/download"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap"
                >
                  Explore official releases
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  Inspect GitHub repository
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <MediaFrame
                src={GENERATED_VISUALS.privacyArchitecture}
                alt="Architectural studio model representing NOVA-AI's layered local privacy design"
                aspectClass="aspect-[4/3] lg:h-full"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Development Story */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20 bg-white dark:bg-[#0D1016]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Development story
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              NOVA-AI began with a straightforward engineering question: how can Windows users invoke capable AI models and voice commands in under a second without sacrificing desktop real estate or handing over system privacy?
            </p>
            <p>
              That work grew into <strong className="text-slate-900 dark:text-white">WindowsNotch</strong>—a disciplined top-edge command interface—and expanded into <strong className="text-slate-900 dark:text-white">WindowsNotchPro</strong> to introduce Task Center, structured multi-step task plans, human-in-the-loop approval gates, and inspectable local task history.
            </p>
            <p>
              As development progresses toward <strong className="text-slate-900 dark:text-white">version 4.1.0</strong>, our focus stays on reliability, verifiable distribution via GitHub Releases, clear documentation, and an early community that values transparent desktop engineering over hype.
            </p>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Engineering Ethos
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Four commitments guiding every release
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141B] p-6 sm:p-8 space-y-3"
              >
                <span className="text-xs font-medium tabular-nums-mono text-slate-500 dark:text-slate-400">
                  {item.number}
                </span>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="border-t border-slate-200 dark:border-slate-800/80 py-20 bg-white dark:bg-[#0D1016]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Long-term vision
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              In the near term, NOVA-AI is focused squarely on making WindowsNotch and WindowsNotchPro dependable daily tools for Windows 10 and 11—refining Task Center approvals, local memory clarity, and built-in GitHub update flows.
            </p>
            <p>
              Longer term, we are preparing clean architectural boundaries for optional <strong className="text-slate-900 dark:text-white">NOVA Cloud</strong> and <strong className="text-slate-900 dark:text-white">Business Edition</strong> services—encrypted multi-device continuity, optional cloud memory, and governed team workspaces—while preserving local standalone Windows operation permanently.
            </p>
            <div className="pt-2 flex flex-wrap gap-6 text-sm font-medium">
              <Link to="/roadmap" className="text-blue-700 dark:text-blue-400 hover:underline underline-offset-4">
                Read the public roadmap
              </Link>
              <Link to="/contact" className="text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white">
                Contact the project team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
