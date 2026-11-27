"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";

type OpenOptions = { service?: string; source?: string };

type EnquiryContextValue = {
  isOpen: boolean;
  open: (options?: OpenOptions) => void;
  close: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  }
  return context;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<string>("");
  const [source, setSource] = useState<string>("");
  const reduceMotion = useReducedMotion();

  const open = useCallback((options?: OpenOptions) => {
    setPreset(options?.service ?? "");
    setSource(options?.source ?? (typeof window !== "undefined" ? window.location.pathname : ""));
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-md sm:items-center sm:py-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-dialog-title"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.99 }}
              transition={{ duration: reduceMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong relative w-full max-w-2xl rounded-3xl p-5 shadow-[0_60px_140px_-60px_rgba(20,184,166,0.55)] sm:p-8"
            >
              <div className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-brand-300/70 to-transparent" />
              <button
                type="button"
                onClick={close}
                aria-label="Close enquiry form"
                className="absolute right-3.5 top-3.5 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-brand-300/50 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="eyebrow">Start a Project</p>
              <h2
                id="enquiry-dialog-title"
                className="mt-3 pr-12 font-display text-2xl font-semibold text-white sm:text-3xl"
              >
                Tell us what you want to build.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                A few details help us respond with something useful. We review every enquiry
                personally before replying.
              </p>
              <EnquiryForm presetService={preset} sourcePage={source} onDone={close} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EnquiryContext.Provider>
  );
}
