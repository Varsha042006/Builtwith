"use client";

import { useEffect, useState } from "react";
import Link, { useLinkStatus } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig, whatsappGreeting } from "@/config/site";
import { Logo } from "@/components/brand/logo";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { whatsappHref } from "@/lib/site";

function NavPendingBar() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-brand-200 transition-opacity duration-150 ${
        pending ? "animate-pulse opacity-90 delay-100" : "opacity-0"
      }`}
    />
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const businessWhatsApp = whatsappHref(siteConfig.business.whatsappNumber, whatsappGreeting);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const item of siteConfig.nav) {
        router.prefetch(item.href);
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [router]);

  useEffect(() => {
    if (!menuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-ink-950/80 backdrop-blur-lg"
          : "border-b border-transparent bg-gradient-to-b from-black/45 to-transparent"
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Logo compact />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onMouseEnter={() => router.prefetch(item.href)}
                onFocus={() => router.prefetch(item.href)}
                aria-current={active ? "page" : undefined}
                className={`group relative rounded-full px-3.5 py-2 text-[0.8rem] font-medium tracking-wide transition ${
                  active ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gradient-to-r from-brand-300 to-brand-500 transition-transform duration-200 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                  aria-hidden="true"
                />
                <NavPendingBar />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <StartProjectButton size="sm" className="hidden sm:inline-flex">
            Start a Project
          </StartProjectButton>
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/5 text-white transition hover:border-brand-300/50 hover:bg-brand-400/10 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/8 bg-ink-950/95 backdrop-blur-lg lg:hidden"
          >
            <div className="shell max-h-[calc(100dvh-4.5rem)] overflow-y-auto py-5">
              <nav aria-label="Mobile" className="flex flex-col">
                {siteConfig.nav.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.025 * index, duration: 0.18 }}
                  >
                    <Link
                      href={item.href}
                      prefetch={true}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between border-b border-white/5 py-3.5 font-display text-lg ${
                        isActive(item.href) ? "text-brand-200" : "text-slate-200"
                      }`}
                    >
                      {item.label}
                      <ArrowUpRight className="h-4 w-4 text-slate-600" aria-hidden="true" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-5 flex flex-col gap-2.5">
                <StartProjectButton className="w-full" />
                {businessWhatsApp ? (
                  <a
                    href={businessWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost w-full"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                ) : (
                  <p className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-center text-xs text-slate-500">
                    Official WhatsApp Business channel coming soon.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
