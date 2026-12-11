import {ArrowRight, ExternalLink} from 'lucide-react';
import {MediaFrame} from '../components/MediaFrame';
import {PageHeader, RevealSection} from '../components/MotionPrimitives';
import {GENERATED_VISUALS, SITE_CONFIG} from '../config/siteConfig';
import {Link} from '../lib/router';

const PRINCIPLES = [
  {
    number: '01',
    title: 'User sovereignty over automation',
    body: 'Software running on your computer should answer to you. NOVA surfaces planned actions clearly and asks for explicit approval before sensitive operations execute.',
  },
  {
    number: '02',
    title: 'Restraint over visual noise',
    body: 'A desktop assistant should feel native to Windows, not like a flashy sci-fi cockpit competing with your actual work. WindowsNotch stays quiet until needed.',
  },
  {
    number: '03',
    title: 'Provider independence',
    body: 'Choose whether requests go to a hosted AI API or a local model running on your own machine—without being routed through a mandatory middleman.',
  },
  {
    number: '04',
    title: 'Honest engineering communication',
    body: 'We clearly separate currently available desktop capabilities from planned future cloud services and never present simulated previews as genuine recordings.',
  },
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="About NOVA-AI · Mission & Vision"
        title="Building a Windows desktop assistant worthy of your trust"
        description="Intelligent assistance belongs natively on Windows, anchored quietly at the top edge of your screen, with strict local permissions and verifiable official releases."
        actions={
          <>
            <Link
              to="/download"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap"
            >
              Official releases
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/[0.05] transition-colors whitespace-nowrap"
            >
              GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </>
        }
      />

      {/* Story + Visual */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0B0E14]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                  Development Story
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                  From a quiet notch utility to a structured dual-edition assistant
                </h2>
                <p>
                  NOVA-AI started with a clear engineering question: how can Windows users invoke capable AI models and voice commands in under a second without sacrificing screen space or handing over local privacy?
                </p>
                <p>
                  That foundation became <strong className="text-slate-900 dark:text-white">WindowsNotch</strong>—a disciplined top-edge command interface—and expanded into <strong className="text-slate-900 dark:text-white">WindowsNotchPro</strong> with Task Center, structured multi-step task plans, human-in-the-loop approval checkpoints, and inspectable local task history.
                </p>
                <p>
                  With <strong className="text-slate-900 dark:text-white">version 4.1.0</strong> and beyond, our focus stays grounded in reliability, verifiable SHA-256 GitHub Releases, clear documentation, and an early community that values craft over hype.
                </p>
              </div>

              <div className="lg:col-span-5 flex">
                <MediaFrame
                  src={GENERATED_VISUALS.privacyArchitecture}
                  alt="Architectural studio sculpture representing NOVA-AI's layered local privacy design"
                  aspectClass="aspect-[4/3] lg:h-full"
                  className="w-full"
                />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
                Engineering Ethos
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                Four commitments guiding every release
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="rounded-xl nova-surface p-6 sm:p-8 space-y-3"
                >
                  <span className="text-xs font-medium tabular-nums-mono text-blue-700 dark:text-blue-400">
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
          </RevealSection>
        </div>
      </section>

      {/* Vision */}
      <section className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 bg-white dark:bg-[#0B0E14]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Long-term vision
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                <p>
                  In the near term, NOVA-AI is focused squarely on making WindowsNotch and WindowsNotchPro dependable daily tools for Windows 10 and 11—sharpening Task Center approvals, local memory clarity, and built-in GitHub update flows.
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
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
