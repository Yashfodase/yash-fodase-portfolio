import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '@/data/content';
import { NAV_LINKS } from '@/data/content';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-ink-950 px-5 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-edge">
        {/* Marquee strip */}
        <div className="relative mb-12 overflow-hidden border-y border-white/10 py-5">
          <div className="flex whitespace-nowrap">
            <div className="flex animate-marquee items-center">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="mx-6 font-display text-xl font-medium tracking-tight text-ink-500"
                >
                  THINK. BUILD. EVOLVE.
                  <span className="mx-3 text-cobalt-500">✦</span>
                </span>
              ))}
            </div>
            <div className="flex animate-marquee items-center" aria-hidden>
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="mx-6 font-display text-xl font-medium tracking-tight text-ink-500"
                >
                  THINK. BUILD. EVOLVE.
                  <span className="mx-3 text-cobalt-500">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-12">
          {/* Monogram + name */}
          <div className="sm:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border border-white/15 font-display text-sm font-semibold text-paper-50">
                {PROFILE.monogram}
              </span>
              <span className="font-display text-base font-medium tracking-tight text-paper-50">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">
              Computer Engineering student exploring intelligent systems, software, and creative
              technology.
            </p>
          </div>

          {/* Nav */}
          <div className="sm:col-span-3">
            <h4 className="font-mono text-[10px] tracking-wide3 text-ink-500">INDEX</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-mono text-[11px] tracking-wide2 text-ink-300 transition-colors hover:text-cobalt-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="sm:col-span-4">
            <h4 className="font-mono text-[10px] tracking-wide3 text-ink-500">ELSEWHERE</h4>
            <div className="mt-4 flex gap-3">
              {[
                { href: PROFILE.socials.github, icon: <Github size={16} />, label: 'GitHub' },
                { href: PROFILE.socials.linkedin, icon: <Linkedin size={16} />, label: 'LinkedIn' },
                { href: PROFILE.socials.email, icon: <Mail size={16} />, label: 'Email' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center border border-white/10 text-ink-300 transition-all hover:border-cobalt-400 hover:text-cobalt-400"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <span className="font-mono text-[10px] tracking-wide2 text-ink-500">
            © {year} {PROFILE.name}. All rights reserved.
          </span>
          <span className="font-mono text-[10px] tracking-wide2 text-ink-500">
            BUILT WITH REACT · VITE · TAILWIND
          </span>
        </div>
      </div>
    </footer>
  );
}
