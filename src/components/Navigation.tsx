import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '@/data/content';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-950/85 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-edge px-5 sm:px-8 lg:px-12">
        <div className="flex h-16 sm:h-[72px] items-center justify-between">
          {/* Monogram + name */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3"
            aria-label="Back to top"
          >
            <span className="grid h-9 w-9 place-items-center border border-white/15 font-display text-sm font-semibold tracking-tight text-paper-50 transition-colors group-hover:border-cobalt-500 group-hover:text-cobalt-400">
              {PROFILE.monogram}
            </span>
            <span className="hidden font-display text-[13px] font-medium tracking-wide3 text-paper-50 sm:block">
              {PROFILE.name.toUpperCase()}
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className={`font-mono text-[11px] tracking-wide3 transition-colors ${
                  active === l.href ? 'text-cobalt-400' : 'text-ink-300 hover:text-paper-50'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Availability pill */}
          <div className="hidden items-center gap-2.5 md:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cobalt-400" />
            </span>
            <span className="font-mono text-[10px] tracking-wide3 text-ink-300">
              {PROFILE.availability}
            </span>
          </div>

          {/* Mobile toggle */}
          <button
            className="grid h-9 w-9 place-items-center text-paper-50 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/[0.06] bg-ink-950/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-6">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="flex items-center justify-between border-b border-white/5 py-4 font-display text-lg font-medium text-paper-50"
            >
              {l.label}
              <span className="font-mono text-xs text-ink-400">0{NAV_LINKS.indexOf(l) + 1}</span>
            </button>
          ))}
          <div className="mt-4 flex items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cobalt-400" />
            </span>
            <span className="font-mono text-[10px] tracking-wide3 text-ink-300">
              {PROFILE.availability}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
