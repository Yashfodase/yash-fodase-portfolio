import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from '@/components/SectionHeader';

export default function About() {
  const { ref: headingRef } = useScrollReveal<HTMLDivElement>();
  const { ref: bodyRef } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative bg-ink-950 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-edge">
        <SectionHeader index="01" label="ABOUT" />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: oversized number + heading */}
          <div ref={headingRef} className="reveal lg:col-span-7">
            <span className="block font-display text-[26vw] font-semibold leading-none tracking-tightest text-ink-800 sm:text-[18vw] lg:text-[12vw]">
              01
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-paper-50 sm:text-5xl lg:text-6xl xl:text-7xl">
              CURIOUS MINDS
              <br />
              BUILD <span className="italic font-serif font-normal text-cobalt-400">differently.</span>
            </h2>
          </div>

          {/* Right: body copy */}
          <div ref={bodyRef} className="reveal lg:col-span-5 lg:pt-4">
            <div className="space-y-6 text-[16px] leading-[1.7] text-ink-300">
              <p>
                I'm a second-year <span className="text-paper-50">Computer Engineering</span> student
                drawn to the intersection of intelligent systems, software craft, and creative
                technology.
              </p>
              <p>
                My focus spans <span className="text-paper-50">AI engineering</span>, web
                development, programming fundamentals, and database systems — building a foundation
                one deliberate project at a time.
              </p>
              <p>
                I treat learning as a practice, not a checklist. Each project is an attempt to
                understand something more deeply than the last, and to build something worth showing.
              </p>
            </div>

            {/* Meta strip */}
            <dl className="mt-10 grid grid-cols-2 gap-px border border-white/10 bg-white/5">
              {[
                ['STUDY', 'B.Tech. Computer Eng'],
                ['YEAR', 'Second Year'],
                ['FOCUS', 'AI · Web · Systems'],
                ['STATUS', 'Learning daily'],
              ].map(([k, v]) => (
                <div key={k} className="bg-ink-950 px-5 py-4">
                  <dt className="font-mono text-[9px] tracking-wide3 text-ink-500">{k}</dt>
                  <dd className="mt-1.5 text-sm text-paper-100">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
