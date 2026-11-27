import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing use of the BUILTWITH website, enquiry submissions and the basis on which project engagements are discussed.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

const updated = "Last updated: January 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description={
          <>
            These terms govern the use of this website and the status of enquiries submitted through
            it. {updated}. Project engagements are governed by a separate written agreement.
          </>
        }
      />

      <div className="shell pb-16">
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] p-4 text-xs leading-relaxed text-amber-100/90">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Review notice:</strong> these are working terms prepared
            for launch and have not been reviewed by a legal professional. Payment terms, business
            registration details and jurisdiction specifics are placeholders pending finalisation.
          </p>
        </div>

        <div className="prose-brand max-w-3xl space-y-8 text-[0.92rem]">
          <section aria-labelledby="website">
            <h2 id="website" className="font-display text-xl font-semibold text-white">1. Using this website</h2>
            <p className="mt-3">
              This website is operated by BUILTWITH, an independent digital solutions agency based in{" "}
              {siteConfig.location.country}. By using it you agree to these terms. The content is
              provided for general information about our services. We aim for accuracy but do not
              warrant that every page is complete, current or error-free, and examples marked as
              illustrative are not client case studies.
            </p>
          </section>

          <section aria-labelledby="enquiries">
            <h2 id="enquiries" className="font-display text-xl font-semibold text-white">2. Enquiries are not a contract</h2>
            <p className="mt-3">
              Sending an enquiry, receiving a reply or discussing a project does not create a contract
              between you and BUILTWITH. No engagement exists until both parties sign or accept a
              written proposal that sets out scope, deliverables, exclusions, timeline, fees and
              payment terms. Prices shown anywhere on this site are indicative ranges at most; every
              project receives a custom quotation.
            </p>
          </section>

          <section aria-labelledby="services">
            <h2 id="services" className="font-display text-xl font-semibold text-white">3. Services and estimates</h2>
            <p className="mt-3">
              Timelines and effort estimates depend on the complexity and requirements of the project
              and on timely client input. Any estimate is given in good faith based on information
              available at the time. Third-party services (hosting, payment gateways, email providers,
              AI model providers) are subject to their own availability, pricing and Terms; we cannot
              guarantee them.
            </p>
            <p className="mt-3">
              We do not guarantee search rankings, traffic volumes, conversion rates, revenue or any
              other business outcome. Search positions are influenced by competition, content and
              algorithms outside our control.
            </p>
          </section>

          <section aria-labelledby="client">
            <h2 id="client" className="font-display text-xl font-semibold text-white">4. Client responsibilities</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Provide accurate information, content and materials required for the project</li>
              <li>Ensure you have rights to any content, images or data you supply</li>
              <li>Give timely feedback and approvals at agreed review points</li>
              <li>Maintain backups and credentials for third-party accounts you own</li>
              <li>Use the delivered product lawfully and in line with third-party terms</li>
            </ul>
          </section>

          <section aria-labelledby="ip">
            <h2 id="ip" className="font-display text-xl font-semibold text-white">5. Intellectual property</h2>
            <p className="mt-3">
              The BUILTWITH name, emblem and visual identity on this site remain our property and may
              not be reused without permission. Text, layouts and graphics on this website are
              protected as applicable. In project engagements, ownership and licensing of delivered
              code and design assets are stated in the project agreement; our default approach is a
              transparent handover on full payment.
            </p>
          </section>

          <section aria-labelledby="payment">
            <h2 id="payment" className="font-display text-xl font-semibold text-white">6. Fees and payment</h2>
            <p className="mt-3">
              Fees, payment milestones and any recurring maintenance charges are agreed in writing per
              project. Taxes are charged as applicable. Late or partial payment may pause delivery.
              Specific refund and cancellation terms are set out in each project agreement; these
              website terms do not grant a refund right by themselves.
            </p>
          </section>

          <section aria-labelledby="warranty">
            <h2 id="warranty" className="font-display text-xl font-semibold text-white">7. Support and warranty</h2>
            <p className="mt-3">
              Support is provided as agreed in writing. We will correct defects that are attributable
              to our work within the agreed support period. Support does not automatically include new
              features, third-party outages, content changes or issues caused by unauthorised
              modifications. Maintenance arrangements are quoted separately.
            </p>
          </section>

          <section aria-labelledby="liability">
            <h2 id="liability" className="font-display text-xl font-semibold text-white">8. Limitation of liability</h2>
            <p className="mt-3">
              To the extent permitted by law, BUILTWITH is not liable for indirect or consequential
              loss, loss of profit, loss of data or business interruption arising from use of this
              website or the delay of a project caused by factors outside our reasonable control. Any
              liability that cannot be excluded is limited to the amount paid for the relevant
              engagement, as further described in the project agreement. Nothing here limits liability
              that cannot lawfully be limited.
            </p>
          </section>

          <section aria-labelledby="links">
            <h2 id="links" className="font-display text-xl font-semibold text-white">9. Third-party links</h2>
            <p className="mt-3">
              This website links to external services such as LinkedIn, GitHub and WhatsApp. We are
              not responsible for their content or privacy practices. Social profiles marked as
              &ldquo;coming soon&rdquo; are not yet available and no URL is published for them.
            </p>
          </section>

          <section aria-labelledby="law">
            <h2 id="law" className="font-display text-xl font-semibold text-white">10. Governing law and changes</h2>
            <p className="mt-3">
              These terms are intended to be governed by the laws of India, with courts in Karnataka
              as the intended forum, subject to final confirmation in the project agreement and any
              mandatory consumer protections that apply where you live. We may update these terms; the
              date at the top will change accordingly.
            </p>
            <p className="mt-3">
              Questions about these terms can be sent through the{" "}
              <Link href="/contact" className="text-brand-200 underline decoration-brand-400/40 underline-offset-2">
                contact page
              </Link>
              . See also our{" "}
              <Link href="/privacy" className="text-brand-200 underline decoration-brand-400/40 underline-offset-2">
                privacy policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
