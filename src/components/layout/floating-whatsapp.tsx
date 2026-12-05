"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import { siteConfig, whatsappGreeting } from "@/config/site";
import { founders } from "@/config/founders";
import { mailtoHref, whatsappHref } from "@/lib/site";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const businessHref = whatsappHref(siteConfig.business.whatsappNumber, whatsappGreeting);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 z-40 flex flex-col items-start gap-3 sm:left-5">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-strong w-[min(20rem,calc(100vw-2rem))] rounded-2xl p-4 shadow-2xl"
            role="dialog"
            aria-label="WhatsApp contact options"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand-300">
                  WhatsApp
                </p>
                <p className="mt-1 text-sm leading-snug text-slate-200">
                  {businessHref
                    ? "Chat with the BUILTWITH team on WhatsApp."
                    : "The official BUILTWITH WhatsApp Business number is still being set up."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp options"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-slate-300 hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {businessHref ? (
              <a
                href={businessHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm mt-4 w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Open WhatsApp
              </a>
            ) : (
              <>
                <p className="mt-3 text-[0.7rem] leading-relaxed text-slate-500">
                  In the meantime you can message a founder directly. These are personal founder
                  contacts, not the business channel.
                </p>
                <ul className="mt-3 space-y-2">
                  {founders.map((founder) => {
                    const href = whatsappHref(founder.phoneHref, whatsappGreeting);
                    return (
                      <li key={founder.id}>
                        {href && (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-slate-200 transition hover:border-brand-300/40 hover:text-white"
                          >
                            <span>
                              {founder.name}
                              <span className="block text-[0.65rem] text-slate-500">{founder.roleShort}</span>
                            </span>
                            <Phone className="h-4 w-4 text-brand-300" aria-hidden="true" />
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <a
                  href={mailtoHref(founders[0].email, "Hello BUILTWITH")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm mt-3 w-full"
                >
                  Email a founder instead
                </a>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => {
          if (businessHref) {
            window.open(businessHref, "_blank", "noopener,noreferrer");
            return;
          }
          setOpen((current) => !current);
        }}
        aria-expanded={open}
        aria-label="Contact BUILTWITH on WhatsApp"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-300 to-brand-600 text-ink-950 shadow-[0_16px_40px_-16px_rgba(20,184,166,0.9)] ring-1 ring-brand-200/50"
      >
        <span className="absolute inset-0 -z-10 animate-pulse-soft rounded-full bg-brand-400/40 blur-lg" aria-hidden="true" />
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </motion.button>
    </div>
  );
}
