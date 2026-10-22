import { ArrowUpRight, Mail, Github, Linkedin } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from '@/components/SectionHeader';
import { PROFILE } from '@/data/content';

export default function Contact() {
  const { ref } = useScrollReveal<HTMLDivElement>();
  const { ref: ctaRef } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="contact" className="grain relative overflow-hidden bg-ink-950 px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-48">
      {/* ambient */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-1/2 top-0 h-[50vh] w-[80vw] -translate-x-1/2 rounded-full bg-cobalt-600/8 blur-[160px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-edge">
        <SectionHeader index="05" label="CONTACT" />

        <div ref={ctaRef} className="reveal mt-16 lg:mt-24">
          <h2 className="font-display text-[15vw] font-semibold leading-[0.9] tracking-tightest text-paper-50 sm:text-[11vw] lg:text-[9vw] xl:text-[128px]">
            LET'S BUILD
            <br />
            WHAT'S <span className="italic font-serif font-normal text-cobalt-400">next.</span>
          </h2>
        </div>

        <div ref={ref} className="reveal mt-14 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="max-w-md text-[16px] leading-relaxed text-ink-300">
              Open to learning, collaboration, and opportunities in software engineering, web
              development, and AI. If something here resonates, reach out.
            </p>
            <span className="mt-6 inline-flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt-400" />
              </span>
              <span className="font-mono text-[10px] tracking-wide3 text-ink-300">
                {PROFILE.availability}
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-px border border-white/10 bg-white/5 lg:col-span-7">
            <a
              href={PROFILE.socials.email}
              className="group flex items-center justify-between bg-ink-950 px-6 py-7 transition-colors hover:bg-ink-900"
            >
              <span className="flex items-center gap-4">
                <Mail size={18} className="text-ink-400 group-hover:text-cobalt-400" />
                <span className="font-display text-lg font-medium tracking-tight text-paper-50">Email</span>
              </span>
              <ArrowUpRight size={18} className="text-ink-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cobalt-400" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-ink-950 px-6 py-7 transition-colors hover:bg-ink-900"
            >
              <span className="flex items-center gap-4">
                <Github size={18} className="text-ink-400 group-hover:text-cobalt-400" />
                <span className="font-display text-lg font-medium tracking-tight text-paper-50">GitHub</span>
              </span>
              <ArrowUpRight size={18} className="text-ink-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cobalt-400" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-ink-950 px-6 py-7 transition-colors hover:bg-ink-900"
            >
              <span className="flex items-center gap-4">
                <Linkedin size={18} className="text-ink-400 group-hover:text-cobalt-400" />
                <span className="font-display text-lg font-medium tracking-tight text-paper-50">LinkedIn</span>
              </span>
              <ArrowUpRight size={18} className="text-ink-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cobalt-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
