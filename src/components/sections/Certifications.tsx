import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SectionHeader from '@/components/SectionHeader';

interface Certification {
  issuer: string;
  title: string;
  recipient: string;
  date: string;
  certificatePath: string;
  verificationLabel?: string;
  verificationUrl?: string;
  code?: string;
  icon: 'award' | 'shield';
}

const CERTIFICATIONS: Certification[] = [
  {
    issuer: 'IBM SKILLSBUILD',
    title: 'Enterprise Design Thinking Practitioner',
    recipient: 'Yash Fodase',
    date: '31 August 2026',
    certificatePath: '/certificates/EnterpriseDesignThinkingPractitioner_Badge20260831-20-lon5g8.pdf',
    verificationLabel: 'VERIFY ON CREDLY',
    verificationUrl: 'https://www.credly.com/go/7vPX3K9r',
    icon: 'award',
  },
  {
    issuer: 'INFOSYS',
    title: 'Data Structures and Algorithms Using Java - An Interactive Way',
    recipient: 'Yash Fodase',
    date: '2 April 2026',
    certificatePath: '/certificates/infosis_Data_Structures_and_Algorithms_Using_Java_certificate.pdf',
    verificationLabel: 'VERIFY ON WINGSPAN',
    verificationUrl: 'https://verify.onwingspan.com',
    icon: 'award',
  },
  {
    issuer: 'GOOGLE CLOUD',
    title: 'Trust and Security with Google Cloud',
    recipient: 'Yash Fodase',
    date: '20 October 2026',
    certificatePath: '/certificates/Trust_and_Security_with_Google_Cloud.pdf',
    code: '10917741',
    icon: 'shield',
  },
];

function CertificationCard({ certification }: { certification: Certification }) {
  const { ref } = useScrollReveal<HTMLDivElement>();
  const IssuerIcon = certification.icon === 'shield' ? ShieldCheck : Award;

  return (
    <article
      ref={ref}
      className="reveal group flex h-full flex-col border border-white/10 bg-ink-900/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cobalt-400/50 hover:bg-ink-900 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center border border-cobalt-400/30 text-cobalt-400 transition-colors group-hover:border-cobalt-400 group-hover:bg-cobalt-400/10">
            <IssuerIcon size={17} strokeWidth={1.7} />
          </span>
          <span className="font-mono text-[10px] tracking-wide3 text-ink-300">{certification.issuer}</span>
        </div>
        <span className="font-mono text-[10px] tracking-wide3 text-ink-500">CERTIFICATE</span>
      </div>

      <div className="mt-8 flex-1">
        <h3 className="max-w-sm font-display text-xl font-semibold leading-tight tracking-tight text-paper-50 sm:text-2xl">
          {certification.title}
        </h3>
        <div className="mt-6 space-y-2 border-t border-white/10 pt-4 font-mono text-[10px] tracking-wide2 text-ink-300">
          <p>
            <span className="text-ink-500">RECIPIENT / </span>
            {certification.recipient}
          </p>
          <p>
            <span className="text-ink-500">DATE / </span>
            {certification.date}
          </p>
          {certification.code && (
            <p>
              <span className="text-ink-500">CODE / </span>
              {certification.code}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={certification.certificatePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-cobalt-500 px-4 py-2.5 font-mono text-[10px] tracking-wide2 text-white transition-colors hover:bg-cobalt-400"
        >
          VIEW CERTIFICATE
          <ExternalLink size={13} />
        </a>
        {certification.verificationUrl && certification.verificationLabel && (
          <a
            href={certification.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[10px] tracking-wide2 text-paper-50 transition-colors hover:border-cobalt-400 hover:text-cobalt-400"
          >
            {certification.verificationLabel}
            <ExternalLink size={13} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative bg-ink-900 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-edge">
        <SectionHeader index="05" label="CERTIFICATIONS & ACHIEVEMENTS" />

        <div className="mt-12 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-paper-50 sm:text-4xl lg:text-5xl">
            Proof of <span className="italic font-serif font-normal text-cobalt-400">progress.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-300">
            A curated record of completed learning experiences from recognized platforms and institutions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {CERTIFICATIONS.map((certification) => (
            <CertificationCard key={certification.title} certification={certification} />
          ))}
        </div>
      </div>
    </section>
  );
}
