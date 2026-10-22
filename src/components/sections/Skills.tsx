import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from '@/components/SectionHeader';

interface SkillGroup {
  title: string;
  index: string;
  items: string[];
}

const PRACTICED: SkillGroup[] = [
  { index: '01', title: 'Programming', items: ['C', 'C++', 'Java', 'JavaScript'] },
  { index: '02', title: 'Development', items: ['HTML', 'CSS', 'React', 'Node.js', 'REST APIs'] },
  { index: '03', title: 'Databases', items: ['MySQL', 'MongoDB'] },
  { index: '04', title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Vercel'] },
];

const LEARNING: SkillGroup[] = [
  {
    index: '05',
    title: 'AI',
    items: ['Python', 'Machine Learning Fundamentals', 'AI Application Development'],
  },
];

function SkillColumn({ group }: { group: SkillGroup }) {
  return (
    <div className="group flex flex-col">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-mono text-[10px] tracking-wide3 text-ink-500">{group.index}</span>
        <h3 className="font-mono text-[11px] tracking-wide3 text-ink-300">{group.title.toUpperCase()}</h3>
      </div>
      <ul className="mt-4 flex flex-col">
        {group.items.map((item) => (
          <li
            key={item}
            className="border-b border-white/[0.04] py-2.5 transition-colors hover:text-cobalt-400"
          >
            <span className="font-display text-lg font-medium tracking-tight text-paper-50 transition-colors group-hover:text-paper-100 sm:text-xl">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  const { ref: practRef } = useScrollReveal<HTMLDivElement>();
  const { ref: learnRef } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="skills" className="relative bg-ink-900 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-edge">
        <SectionHeader index="02" label="SKILLS" />

        {/* Section intro */}
        <div className="mt-12 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-paper-50 sm:text-4xl lg:text-5xl">
            A technical <span className="italic font-serif font-normal text-cobalt-400">toolkit</span>,
            sharpened by use.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-300">
            Technologies I've worked with directly — listed honestly, without invented proficiency
            scores.
          </p>
        </div>

        {/* Practiced */}
        <div ref={practRef} className="reveal-stagger mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">
          {PRACTICED.map((g) => (
            <SkillColumn key={g.title} group={g} />
          ))}
        </div>

        {/* Currently learning — visually separated */}
        <div ref={learnRef} className="reveal mt-20 border border-dashed border-cobalt-500/30 bg-cobalt-600/[0.04] p-8 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt-400" />
              </span>
              <h3 className="font-mono text-[11px] tracking-wide3 text-cobalt-400">
                CURRENTLY LEARNING
              </h3>
            </div>
            <div className="flex flex-1 flex-wrap gap-x-6 gap-y-2">
              {LEARNING.flatMap((g) => g.items).map((item) => (
                <span
                  key={item}
                  className="font-display text-lg font-medium tracking-tight text-paper-50 sm:text-xl"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
