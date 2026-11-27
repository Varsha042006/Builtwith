import Link from "next/link";
import Image from "next/image";
import { logo } from "@/config/assets";

type Props = {
  href?: string;
  compact?: boolean;
  className?: string;
  markOnly?: boolean;
};

/**
 * The approved BUILTWITH logo is supplied through `src/config/assets.ts`.
 * The wordmark is rendered in the site's display typeface for crisp scaling;
 * the emblem image is the swappable asset. Replace `logo.markSrc` with the
 * approved emblem (or `logo.src` for the full lockup) when it is provided.
 */
export function Logo({ href = "/", compact = false, className = "", markOnly = false }: Props) {
  const content = (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid place-items-center">
        <span className="absolute inset-0 rounded-xl bg-brand-400/25 blur-lg transition group-hover:bg-brand-400/40" aria-hidden="true" />
        <Image
          src={logo.markSrc}
          alt=""
          width={40}
          height={40}
          unoptimized
          priority
          className="relative h-9 w-9 rounded-xl sm:h-10 sm:w-10"
          aria-hidden="true"
        />
      </span>
      {!markOnly && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] font-bold tracking-[0.2em] text-white sm:text-[1.15rem]">
            BUILT<span className="text-brand-300">WITH</span>
          </span>
          {!compact && (
            <span className="mt-1 hidden text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-slate-500 sm:block">
              Digital Solutions
            </span>
          )}
        </span>
      )}
      <span className="sr-only">BUILTWITH home</span>
    </span>
  );

  if (!href) return content;
  return (
    <Link href={href} aria-label="BUILTWITH — go to homepage" className="rounded-lg">
      {content}
    </Link>
  );
}
