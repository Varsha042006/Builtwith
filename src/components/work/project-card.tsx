import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/work";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";

/**
 * Reusable project card for future BUILTWITH client work.
 * Only ever populated with delivered, client-approved projects.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <GlassHoverCard as="article" className="group flex h-full flex-col overflow-hidden">
      <div className="relative z-10 aspect-[16/10] overflow-hidden border-b border-white/8 bg-ink-900">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} — ${project.clientOrIndustry}`}
            width={800}
            height={500}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="bg-grid grid h-full w-full place-items-center bg-radial-teal">
            <span className="font-display text-xs uppercase tracking-[0.24em] text-slate-500">
              Project image
            </span>
          </div>
        )}
      </div>
      <div className="relative z-10 flex flex-1 flex-col p-6">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-brand-300">
          {project.clientOrIndustry} · {project.year}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold text-white transition-colors duration-300 group-hover:text-brand-100">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
          {project.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.65rem] text-slate-300 transition-colors duration-300 group-hover:border-brand-300/25"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.12em]">
          {project.caseStudyUrl && (
            <Link href={project.caseStudyUrl} className="inline-flex items-center gap-1.5 text-brand-200 transition hover:text-white">
              Case study <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
            >
              Live site <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </GlassHoverCard>
  );
}
