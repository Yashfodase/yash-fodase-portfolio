import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/data/content';

export default function Hero() {
  const scrollToWork = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="grain relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-ink-950 pt-24 sm:pt-28"
    >
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-40 top-1/4 h-[60vh] w-[60vh] rounded-full bg-cobalt-600/10 blur-[140px]" />
        <div className="absolute right-0 top-0 h-[50vh] w-[40vw] bg-ink-800/40 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-edge grid-cols-1 gap-10 px-5 pb-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-20">
        {/* Portrait — asymmetric, spans right columns on desktop */}
        <div className="order-1 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 sm:aspect-[3/4] lg:aspect-[4/5.2]">
            <img
              src="/Gemini_Generated_Image_4ub0l24ub0l24ub0.png"
              alt="Portrait of Yash Fodase"
              className="h-full w-full object-cover object-center grayscale-[0.15] contrast-[1.05]"
              loading="eager"
              fetchPriority="high"
              width={1400}
              height={2100}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-ink-950/20" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            {/* Caption tag */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <span className="font-mono text-[10px] tracking-wide3 text-paper-100/70">
                YF — 2026
              </span>
              <span className="font-mono text-[10px] tracking-wide3 text-paper-100/70">
                PORTRAIT ·01
              </span>
            </div>
          </div>
        </div>

        {/* Oversized type */}
        <div className="order-2 lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <div className="flex flex-col gap-1">
            <span className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-wide3 text-ink-400">
              <span className="h-px w-10 bg-ink-600" />
              PORTFOLIO / VOL.01
            </span>
            <h1 className="font-display text-[19vw] font-semibold leading-[0.86] tracking-tightest text-paper-50 sm:text-[15vw] lg:text-[10.5vw] xl:text-[150px]">
              <span className="block animate-fade-up [animation-delay:0.1s]">THINK.</span>
              <span className="block animate-fade-up [animation-delay:0.25s] text-ink-500">BUILD.</span>
              <span className="block animate-fade-up [animation-delay:0.4s]">
                EVOLVE<span className="text-cobalt-400">.</span>
              </span>
            </h1>
          </div>
        </div>

        {/* Identity block + CTA */}
        <div className="order-3 flex flex-col justify-between gap-8 border-t border-white/10 pt-8 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:flex-row lg:items-end lg:gap-12 lg:pt-10">
          <div className="max-w-md">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-paper-50 sm:text-3xl">
              {PROFILE.name}
            </h2>
            <p className="mt-1.5 font-mono text-[11px] tracking-wide3 text-cobalt-400">
              {PROFILE.tagline}
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              {PROFILE.intro}
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <button
              onClick={scrollToWork}
              className="group inline-flex items-center gap-3 border border-paper-50 bg-paper-50 px-7 py-3.5 font-mono text-[11px] font-medium tracking-wide3 text-ink-950 transition-all hover:bg-transparent hover:text-paper-50"
            >
              EXPLORE MY WORK
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[9px] tracking-wide3 text-ink-500 transition-colors group-hover:text-ink-300">
          SCROLL
        </span>
        <ArrowDown size={14} className="text-ink-500 transition-colors group-hover:text-cobalt-400" />
        <span className="h-10 w-px bg-gradient-to-b from-ink-600 to-transparent" />
      </button>
    </section>
  );
}
