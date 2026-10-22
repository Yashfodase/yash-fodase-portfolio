import type { ReactNode } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface Props {
  index: string;
  label: string;
  children?: ReactNode;
}

/** Editorial section header: oversized number + mono label. */
export default function SectionHeader({ index, label }: Props) {
  const { ref } = useScrollReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal flex items-end justify-between border-b border-white/10 pb-6">
      <span className="font-mono text-[11px] tracking-wide3 text-ink-400">{label}</span>
      <span className="num-ring font-display text-sm font-medium text-ink-400">{index}</span>
    </div>
  );
}
