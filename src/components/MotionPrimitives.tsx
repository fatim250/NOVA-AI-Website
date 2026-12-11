import React from 'react';
import {motion} from 'motion/react';

export const NOVA_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PageTransition({
  routeKey,
  children,
}: {
  routeKey: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      key={routeKey}
      initial={{opacity: 0, y: 8}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.24, ease: NOVA_EASE}}
    >
      {children}
    </motion.div>
  );
}

export function RevealSection({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{opacity: 0, y: 14}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.36, delay, ease: NOVA_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHeader({
  kicker,
  title,
  description,
  actions,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/[0.07] nova-hero-atmosphere pt-16 pb-14 lg:pt-24 lg:pb-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
              {kicker}
            </p>
            <h1 className="text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 dark:text-white">
              {title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
              {description}
            </p>
          </div>
          {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
