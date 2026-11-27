import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
  backHref?: string;
  backLabel?: string;
  meta?: ReactNode;
};

export function PageHero({ eyebrow, title, description, children, backHref, backLabel, meta }: Props) {
  return (
    <section className="relative overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-40">
      <div className="bg-radial-teal pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-[0.14] [mask-image:radial-gradient(70%_70%_at_30%_20%,black,transparent)]" aria-hidden="true" />
      <div className="shell relative">
        {backHref && (
          <Link
            href={backHref}
            className="mb-6 inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-slate-400 transition hover:text-brand-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {backLabel ?? "Back"}
          </Link>
        )}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.1rem,5.4vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
          {title}
        </h1>
        <div className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </div>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        {meta}
      </div>
    </section>
  );
}
