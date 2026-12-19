import { ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from '@/components/SectionHeader';

interface Project {
  index: string;
  title: string;
  tagline?: string;
  description: string;
  tags: string[];
  github?: string;
  liveDemo?: string;
  preview: 'event' | 'portfolio' | 'tasknova' | 'glasscalc' | 'soon';
}

const PROJECTS: Project[] = [
  {
    index: '01',
    title: 'COLLEGE EVENT MANAGEMENT SYSTEM',
    description:
      'An academic project focused on managing college event information — handling event details, schedules, and coordination through a structured system built with web technologies and a relational database.',
    tags: ['Web', 'Database', 'Academic'],
    preview: 'event',
  },
  {
    index: '02',
    title: 'TASKNOVA',
    tagline: 'Plan Smarter. Focus Better. Get Things Done.',
    description:
      'TaskNova is a modern productivity web application designed to help users organize tasks, manage their daily workflow, and improve productivity through a clean, intuitive dashboard.',
    tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vite', 'Vercel'],
    github: 'https://lnkd.in/dpjBdhN4',
    liveDemo: 'https://lnkd.in/dQZgbFwr',
    preview: 'tasknova',
  },
  {
  index: '03',
  title: 'GLASSCALC',
  tagline: 'Calculate with Style.',
  description:
    'A modern calculator featuring a premium glassmorphism interface, blue and purple gradients, and an intuitive layout for everyday calculations.',
  tags: ['Web', 'Glassmorphism', 'UI Design'],
  liveDemo: 'https://yashfodase.github.io/GLASSCALC/',
  preview: 'glasscalc',
},
];

function Preview({ kind }: { kind: Project['preview'] }) {
  if (kind === 'event') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-ink-850">
        <img
          src="/images/college-event-management.png"
          alt="CampusPulse college event management dashboard with event navigation and discovery controls"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (kind === 'portfolio') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-ink-850">
        {/* abstract editorial layout motif */}
        <div className="absolute inset-0 flex">
          <div className="w-1/2 border-r border-white/10 p-6">
            <div className="space-y-2">
              <div className="h-3 w-2/3 bg-ink-600" />
              <div className="h-3 w-1/2 bg-ink-700" />
              <div className="mt-6 h-20 w-full bg-gradient-to-br from-ink-700 to-ink-800" />
            </div>
          </div>
          <div className="flex-1 p-6">
            <div className="grid h-full grid-cols-2 grid-rows-3 gap-2">
              <div className="bg-cobalt-600/30" />
              <div className="bg-ink-700" />
              <div className="bg-ink-700" />
              <div className="bg-ink-800" />
              <div className="col-span-2 bg-gradient-to-r from-ink-800 to-ink-700" />
            </div>
          </div>
        </div>
        <div className="absolute left-6 top-6 font-mono text-[10px] tracking-wide3 text-ink-400">
          EDITORIAL / WEB
        </div>
      </div>
    );
  }

  if (kind === 'tasknova') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-ink-850">
        <img
          src="/images/tasknova.png"
          alt="TaskNova productivity dashboard with task creation, filters, and schedule controls"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }
if (kind === 'glasscalc') {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-850">
      <img
        src="/images/glasscalc.web.png"
        alt="GLASSCALC modern glassmorphism calculator"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden bg-ink-850">
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute h-px w-full bg-ink-600"
            style={{ top: `${(i + 1) * 11}%` }}
          />
        ))}
      </div>
      <span className="font-mono text-[11px] tracking-wide3 text-ink-500">IN PROGRESS</span>
    </div>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const { ref } = useScrollReveal<HTMLDivElement>();
  return (
    <article
      ref={ref}
      className="reveal group grid grid-cols-1 gap-8 border-t border-white/10 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
    >
      {/* Number */}
      <div className="lg:col-span-1">
        <span className="num-ring font-display text-2xl font-semibold text-ink-500 transition-colors group-hover:text-cobalt-400">
          {project.index}
        </span>
      </div>

      {/* Preview */}
      <div className="lg:col-span-5">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 transition-all duration-700 group-hover:border-white/25">
          <div className="h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]">
            <Preview kind={project.preview} />
          </div>
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between lg:col-span-6">
        <div>
          <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-paper-50 sm:text-3xl lg:text-4xl">
            {project.title}
          </h3>
          {project.tagline && (
            <p className="mt-4 font-mono text-[11px] tracking-wide2 text-cobalt-400">{project.tagline}</p>
          )}
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-300">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="border border-white/10 px-3 py-1 font-mono text-[10px] tracking-wide2 text-ink-300"
              >
                {t}
              </span>
            ))}
          </div>
          {(project.liveDemo || project.github) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-cobalt-500 px-4 py-2.5 font-mono text-[10px] tracking-wide2 text-white transition-colors hover:bg-cobalt-400"
                >
                  LIVE DEMO
                  <ArrowUpRight size={13} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[10px] tracking-wide2 text-paper-50 transition-colors hover:border-cobalt-400 hover:text-cobalt-400"
                >
                  GITHUB REPOSITORY
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative bg-ink-950 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-edge">
        <SectionHeader index="03" label="PROJECTS" />

        <div className="mt-12 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-paper-50 sm:text-4xl lg:text-5xl">
            Built work, <span className="italic font-serif font-normal text-cobalt-400">in the open.</span>
          </h2>
        </div>

        <div className="mt-8">
          {PROJECTS.map((p) => (
            <ProjectRow key={p.index} project={p} />
          ))}
        </div>

        {/* Future experiments — restrained */}
        <div className="border-t border-white/10 py-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="num-ring font-display text-2xl font-semibold text-ink-500">03</span>
            <h3 className="font-display text-xl font-medium text-ink-300 sm:text-2xl">
              More projects in progress.
            </h3>
            <span className="font-mono text-[10px] tracking-wide3 text-ink-500">
              FUTURE EXPERIMENTS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
