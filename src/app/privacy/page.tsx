import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { siteConfig } from "@/config/site";
import { founders } from "@/config/founders";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BUILTWITH collects, uses, stores and protects the information you submit through the website enquiry form.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const updated = "Last updated: January 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={
          <>
            This policy explains what happens to the information you share with BUILTWITH through this
            website. {updated}. It covers the current launch version of the site only.
          </>
        }
      />

      <div className="shell pb-16">
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] p-4 text-xs leading-relaxed text-amber-100/90">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Review notice:</strong> this policy is written honestly
            for the current website but has not been reviewed by a legal professional. Business
            registration details, a registered address and final retention periods are still to be
            confirmed. Have this reviewed before relying on it for a regulated or large-scale
            engagement.
          </p>
        </div>

        <div className="prose-brand max-w-3xl space-y-8 text-[0.92rem]">
          <section aria-labelledby="who">
            <h2 id="who" className="font-display text-xl font-semibold text-white">Who we are</h2>
            <p className="mt-3">
              BUILTWITH is an independent digital solutions agency based in {siteConfig.location.region},{" "}
              {siteConfig.location.country}. For privacy questions, contact a founder at{" "}
              <a className="text-brand-200 underline decoration-brand-400/40 underline-offset-2" href={`mailto:${founders[0].email}`}>
                {founders[0].email}
              </a>{" "}
              or{" "}
              <a className="text-brand-200 underline decoration-brand-400/40 underline-offset-2" href={`mailto:${founders[1].email}`}>
                {founders[1].email}
              </a>
              . An official business email address will replace these once confirmed.
            </p>
          </section>

          <section aria-labelledby="collect">
            <h2 id="collect" className="font-display text-xl font-semibold text-white">Information we collect</h2>
            <p className="mt-3">When you submit the project enquiry form we collect:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Your name, email address and phone/WhatsApp number</li>
              <li>Company or business name, if you provide it</li>
              <li>The service you selected, budget range and expected timeline</li>
              <li>Your project description and whether you gave consent</li>
              <li>The page you submitted from and a reference number we generate</li>
            </ul>
            <p className="mt-3">
              We also receive standard server information such as your IP address and browser user
              agent in request logs, which is used for security and abuse prevention. This website
              does not currently set advertising cookies or run third-party analytics.
            </p>
          </section>

          <section aria-labelledby="use">
            <h2 id="use" className="font-display text-xl font-semibold text-white">How we use it</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>To respond to your enquiry and discuss your project</li>
              <li>To prepare a quotation, proposal or scope of work</li>
              <li>To deliver and support a project if we agree to work together</li>
              <li>To protect the website against spam and abuse</li>
              <li>To meet legal or accounting obligations where applicable</li>
            </ul>
            <p className="mt-3">
              We do not sell your information, and we do not add you to marketing lists without a
              separate, explicit opt-in.
            </p>
          </section>

          <section aria-labelledby="storage">
            <h2 id="storage" className="font-display text-xl font-semibold text-white">Storage and sharing</h2>
            <p className="mt-3">
              Enquiries are stored in a database hosted on our hosting provider. If the email
              notification integration is configured, enquiry details are also transmitted to our
              transactional email provider (Resend) so that a notification reaches our business
              inbox. Those providers process data on our behalf under their own terms and security
              commitments.
            </p>
            <p className="mt-3">
              We may share information where required by law, or with a professional adviser under a
              duty of confidentiality. Project work may involve tools such as cloud hosting, version
              control and payment providers; when a project begins we tell you which services are
              involved.
            </p>
          </section>

          <section aria-labelledby="retention">
            <h2 id="retention" className="font-display text-xl font-semibold text-white">Retention</h2>
            <p className="mt-3">
              We keep enquiries for as long as needed to respond and, if a project proceeds, for the
              duration of the engagement plus any period required for legal and accounting records. A
              specific retention period is to be agreed with our advisers; you may ask us to delete
              your enquiry at any time and we will do so unless we are required to keep it.
            </p>
          </section>

          <section aria-labelledby="rights">
            <h2 id="rights" className="font-display text-xl font-semibold text-white">Your choices and rights</h2>
            <p className="mt-3">
              Depending on where you live, you may have the right to access, correct, export or delete
              the personal information we hold about you, or to object to certain processing. Contact a
              founder to make a request. If you are in the EU or UK, you may also have the right to
              complain to your local data protection authority. In India, rights are subject to
              applicable law including the Digital Personal Data Protection Act as it comes into force.
            </p>
          </section>

          <section aria-labelledby="security">
            <h2 id="security" className="font-display text-xl font-semibold text-white">Security</h2>
            <p className="mt-3">
              Enquiry submissions are validated on the server, rate-limited and stored with access
              limited to the founding team. Credentials for email and database services are kept in
              server-side environment variables and are never included in browser code. No system is
              perfectly secure, but we aim to keep our practices proportionate to the data we hold.
            </p>
          </section>

          <section aria-labelledby="children">
            <h2 id="children" className="font-display text-xl font-semibold text-white">Children</h2>
            <p className="mt-3">
              Our services are intended for businesses and adults. We do not knowingly collect
              information from children under 18. If you believe a child has submitted information,
              contact us and we will remove it.
            </p>
          </section>

          <section aria-labelledby="changes">
            <h2 id="changes" className="font-display text-xl font-semibold text-white">Changes and contact</h2>
            <p className="mt-3">
              We will update this page when our practices change, and revise the date at the top.
              Questions can be sent to the founder emails above or through the{" "}
              <Link href="/contact" className="text-brand-200 underline decoration-brand-400/40 underline-offset-2">
                contact page
              </Link>
              . We also publish{" "}
              <Link href="/terms" className="text-brand-200 underline decoration-brand-400/40 underline-offset-2">
                terms and conditions
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
