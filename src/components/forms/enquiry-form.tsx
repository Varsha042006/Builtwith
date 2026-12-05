"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig, whatsappGreeting } from "@/config/site";
import { founders } from "@/config/founders";
import { enquirySchema, type EnquiryApiResult } from "@/lib/enquiry-schema";
import { whatsappHref } from "@/lib/site";
import { EmailLink } from "@/components/ui/email-link";

type Values = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  description: string;
  budget: string;
  timeline: string;
  consent: boolean;
  website: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const initialValues: Values = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  description: "",
  budget: "Not decided yet",
  timeline: "",
  consent: false,
  website: "",
};

type Props = {
  presetService?: string;
  sourcePage?: string;
  onDone?: () => void;
};

export function EnquiryForm({ presetService = "", sourcePage = "", onDone }: Props) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ ...initialValues, service: presetService });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [result, setResult] = useState<EnquiryApiResult | null>(null);
  const [formMessage, setFormMessage] = useState("");
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const targetWhatsApp = siteConfig.business.whatsappNumber ?? "919964148474";
  const businessWhatsApp = whatsappHref(targetWhatsApp, whatsappGreeting);
  const founderWhatsApp = whatsappHref(targetWhatsApp, whatsappGreeting);

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage("");

    const parsed = enquirySchema.safeParse({
      ...values,
      company: values.company || undefined,
      budget: values.budget || undefined,
      timeline: values.timeline || undefined,
      sourcePage: sourcePage || undefined,
    });

    if (!parsed.success) {
      const nextErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setFormMessage("Please check the highlighted fields.");
      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey) {
        const element = document.getElementById(`${uid}-${firstKey}`);
        element?.focus();
      }
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = (await response.json().catch(() => null)) as EnquiryApiResult | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors as Errors);
        }
        setResult(payload);
        setFormMessage(
          payload?.message ??
            "Something went wrong while sending your enquiry. Please try again or contact us directly.",
        );
        setStatus("error");
        return;
      }

      setResult(payload);
      setStatus("success");
      setValues(initialValues);
    } catch {
      setFormMessage(
        "We could not reach the server. Check your connection and try again, or contact a founder directly.",
      );
      setStatus("error");
    }
  }

  if (status === "success" && result?.ok) {
    const emailDelivered = result.emailStatus === "sent";
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-2xl border border-brand-400/25 bg-brand-500/[0.07] p-5 sm:p-6"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-400/15 text-brand-200 ring-1 ring-brand-300/40">
            <Check className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Thank you for reaching out to BUILTWITH!
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              We have received your enquiry and look forward to discussing your project.
            </p>
          </div>
        </div>

        <dl className="mt-5 grid gap-3 rounded-xl border border-white/10 bg-black/30 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Reference
            </dt>
            <dd className="mt-1 font-mono text-brand-200">{result.reference ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Destination
            </dt>
            <dd className="mt-1 text-slate-300">
              {emailDelivered
                ? "Delivered directly to builtwith2026@gmail.com."
                : "Ready for builtwith2026@gmail.com."}
            </dd>
          </div>
        </dl>

        {!emailDelivered && (
          <p className="mt-4 rounded-xl border border-brand-400/25 bg-brand-500/[0.08] p-3.5 text-xs leading-relaxed text-slate-200">
            Click below to send your enquiry directly to <strong className="font-semibold text-brand-200">builtwith2026@gmail.com</strong> in Gmail with your project scope pre-filled.
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-2.5">
          {result.fallbackGmailUrl && !emailDelivered && (
            <EmailLink
              email="builtwith2026@gmail.com"
              gmailUrl={result.fallbackGmailUrl}
              mailtoUrl={result.fallbackMailtoUrl}
              className="btn btn-primary btn-sm"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Open in Gmail to Send
            </EmailLink>
          )}
          <a
            href={
              whatsappHref(
                targetWhatsApp,
                result?.reference
                  ? `Hello BUILTWITH! I submitted enquiry ${result.reference} and would like to discuss my project.`
                  : whatsappGreeting,
              ) ?? "#"
            }
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-sm ${emailDelivered ? "btn-primary" : "btn-ghost"}`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Continue on WhatsApp
          </a>
          {onDone && (
            <button type="button" onClick={onDone} className="btn btn-ghost btn-sm">
              Close
            </button>
          )}
        </div>
        <p className="mt-3 text-[0.68rem] text-slate-500">
          We are a small founding team, so replies are personal rather than instant.
        </p>
      </motion.div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={`${uid}-fullName`}
          label="Full name"
          required
          error={errors.fullName}
        >
          <input
            id={`${uid}-fullName`}
            ref={firstFieldRef}
            name="fullName"
            className="field"
            autoComplete="name"
            placeholder="Your name"
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${uid}-fullName-error` : undefined}
            disabled={submitting}
          />
        </Field>

        <Field id={`${uid}-email`} label="Email address" required error={errors.email}>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            inputMode="email"
            className="field"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            disabled={submitting}
          />
        </Field>

        <Field
          id={`${uid}-phone`}
          label="WhatsApp / phone"
          required
          hint="Include country code"
          error={errors.phone}
        >
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            className="field"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
            disabled={submitting}
          />
        </Field>

        <Field id={`${uid}-company`} label="Company / business" hint="Optional" error={errors.company}>
          <input
            id={`${uid}-company`}
            name="company"
            className="field"
            autoComplete="organization"
            placeholder="Company name"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            disabled={submitting}
          />
        </Field>

        <Field id={`${uid}-service`} label="Service required" required error={errors.service}>
          <select
            id={`${uid}-service`}
            name="service"
            className="field pr-9"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? `${uid}-service-error` : undefined}
            disabled={submitting}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Multiple services / not sure yet">
              Multiple services / not sure yet
            </option>
          </select>
        </Field>

        <Field id={`${uid}-budget`} label="Estimated budget" hint="Optional" error={errors.budget}>
          <select
            id={`${uid}-budget`}
            name="budget"
            className="field"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            disabled={submitting}
          >
            {siteConfig.budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={`${uid}-timeline`}
          label="Expected timeline"
          hint="Optional"
          error={errors.timeline}
          className="sm:col-span-2"
        >
          <select
            id={`${uid}-timeline`}
            name="timeline"
            className="field"
            value={values.timeline}
            onChange={(event) => update("timeline", event.target.value)}
            disabled={submitting}
          >
            <option value="">Select a timeline</option>
            {siteConfig.timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id={`${uid}-description`}
        label="Project description"
        required
        error={errors.description}
        hint={`${values.description.length}/4000`}
      >
        <textarea
          id={`${uid}-description`}
          name="description"
          rows={4}
          className="field resize-y"
          placeholder="What are you building? Who is it for? Share any links, must-have features or deadlines."
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? `${uid}-description-error` : undefined}
          disabled={submitting}
          maxLength={4000}
        />
      </Field>

      {/* Honeypot — hidden from humans and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor={`${uid}-consent`}
          className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-black/25 p-3.5 text-xs leading-relaxed text-slate-400 transition hover:border-brand-300/30"
        >
          <input
            id={`${uid}-consent`}
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
            disabled={submitting}
            className="mt-0.5 h-4 w-4 shrink-0 accent-brand-400"
          />
          <span>
            {siteConfig.privacyConsentLabel}{" "}
            <Link href="/privacy" className="text-brand-200 underline decoration-brand-400/40 underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${uid}-consent-error`} className="mt-1.5 text-xs text-red-300">
            {errors.consent}
          </p>
        )}
      </div>

      <div aria-live="polite" className="min-h-0">
        <AnimatePresence>
          {formMessage && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mb-3 rounded-lg border p-3 text-xs ${
                status === "error"
                  ? "border-red-400/30 bg-red-500/10 text-red-200"
                  : "border-amber-300/25 bg-amber-300/5 text-amber-100"
              }`}
            >
              {formMessage}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={submitting} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-70">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending enquiry
            </>
          ) : (
            <>
              Submit Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="flex items-center gap-2 text-[0.7rem] text-slate-500">
          <ShieldCheck className="h-4 w-4 text-brand-400/80" aria-hidden="true" />
          Server-validated. Nothing is shared with third parties.
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  children,
  error,
  hint,
  required,
  className = "",
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        <span>
          {label}
          {required && <span className="ml-1 text-brand-300">*</span>}
        </span>
        {hint && <span className="text-[0.62rem] normal-case tracking-normal text-slate-500">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
