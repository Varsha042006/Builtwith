import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-24">
      <div className="bg-radial-teal pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-[0.12]" aria-hidden="true" />
      <div className="shell">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-4 font-display text-[clamp(2.6rem,8vw,5rem)] font-semibold leading-none text-white">
          404<span className="text-brand-300">.</span>
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-slate-400">
          This page does not exist, or it has moved. Everything worth seeing is reachable from the
          navigation — or start a project and we will build the page for you.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to homepage
          </Link>
          <Link href="/services" className="btn btn-ghost">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
