import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from '@/components/SectionHeader';

interface Milestone {
  num: string;
  title: string;
  detail: string;
}

const MILESTONES: Milestone[] = [
  {
    num: '01',
    title: 'Computer Engineering',
    detail:
      'Began a formal B.Tech. in Computer Engineering — building the structural foundation for everything that follows.',
  },
  {
    num: '02',
    title: 'Programming Fundamentals',
    detail:
      'Strengthened core logic and problem-solving through C, C++, and Java — the grammar behind every system.',
  },
  {
    num: '03',
    title: 'Web Development',
    detail:
      'Moved from static pages to interactive interfaces with HTML, CSS, JavaScript, and React.',
  },
  {
    num: '04',
    title: 'Database Integration',
    detail:
      'Connected frontends to structured data with MySQL and MongoDB — systems that remember.',
  },
  {
    num: '05',
    title: 'AI & Machine Learning',
    detail:
      'Currently exploring Python, ML fundamentals, and AI application development — the next frontier.',
  },
];

function MilestoneRow({ m, last }: { m: Milestone; last: boolean }) {
  const { ref } = useScrollReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal group relative grid grid-cols-12 gap-4 sm:gap-8">
      {/* Number */}
      <div className="col-span-3 sm:col-span-2">
        <span className="num-ring font-display text-2xl font-semibold text-ink-500 transition-colors group-hover:text-cobalt-400 sm:text-3xl">
          {m.num}
        </span>
      </div>

      {/* Line + dot */}
      <div className="relative col-span-1 flex justify-start">
        <div className="relative flex h-full w-full items-start justify-center">
          <span className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink-600 bg-ink-950 transition-colors group-hover:border-cobalt-400" />
          {!last && (
            <span className="absolute top-4 h-[calc(100%+2rem)] w-px bg-gradient-to-b from-ink-600 via-ink-700 to-transparent" />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="col-span-8 sm:col-span-9 pb-12">
        <h3 className="font-display text-xl font-semibold tracking-tight text-paper-50 sm:text-2xl">
          {m.title}
        </h3>
        <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-ink-300">{m.detail}</p>
      </div>
    </div>
  );
}

export default function LearningJourney() {
  return (
    <section
      id="journey"
      className="relative bg-ink-900 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-edge">
        <SectionHeader index="04" label="LEARNING JOURNEY" />

        <div className="mt-12 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-paper-50 sm:text-4xl lg:text-5xl">
            A path, <span className="italic font-serif font-normal text-cobalt-400">not a sprint.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-300">
            A record of progression — not fabricated achievements or employment. Each milestone is a
            real stage of learning.
          </p>
        </div>

        <div className="mt-16 max-w-3xl">
          {MILESTONES.map((m, i) => (
            <MilestoneRow key={m.num} m={m} last={i === MILESTONES.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
