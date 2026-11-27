"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/data/process";
import { SectionHeading } from "@/components/ui/section-heading";
import { StartProjectButton } from "@/components/ui/start-project-button";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section relative">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading
              id="faq-heading"
              eyebrow="FAQ"
              title={
                <>
                  Straight answers, <span className="gradient-text">no fine print.</span>
                </>
              }
              description="If your question is not answered here, ask us directly — we will give you a real answer rather than a sales pitch."
            />
            <div className="mt-6">
              <StartProjectButton variant="ghost" size="sm">
                Ask us a question
              </StartProjectButton>
            </div>
          </div>

          <div>
            <ul className="space-y-2.5">
              {faqs.map((item, index) => {
                const isOpen = open === index;
                const buttonId = `${baseId}-faq-button-${index}`;
                const panelId = `${baseId}-faq-panel-${index}`;
                return (
                  <li
                    key={item.question}
                    className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                      isOpen
                        ? "border-brand-400/30 bg-brand-500/[0.05]"
                        : "border-white/8 bg-white/[0.02] hover:border-white/16"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="font-display text-[0.95rem] font-medium text-slate-100">
                          {item.question}
                        </span>
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition duration-300 ${
                            isOpen
                              ? "rotate-45 border-brand-300/60 bg-brand-400/15 text-brand-100"
                              : "border-white/12 text-slate-400"
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: reduceMotion ? 0.1 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
