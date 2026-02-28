import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the website of Advocate Amlaan Kumar Singh.",
};

export default function TermsOfUsePage() {
  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Terms of Use
          </h1>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout title="">
        <div className="max-w-3xl space-y-6 text-charcoal-700 leading-relaxed">
          <p>
            By accessing and using this website, you agree to be bound by the
            following terms and conditions.
          </p>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Purpose of the Website
            </h3>
            <p>
              This website is maintained for informational purposes only. It
              provides general information about the advocate, the chamber, and
              the areas of legal practice. The website does not constitute
              advertising, solicitation, or legal advice.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              No Advocate-Client Relationship
            </h3>
            <p>
              Accessing this website or communicating through the contact form
              does not create an advocate-client relationship. An
              advocate-client relationship is established only upon formal
              engagement and acceptance of terms of engagement by both parties.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Intellectual Property
            </h3>
            <p>
              All content on this website, including text, images, and design
              elements, is the intellectual property of Advocate Amlaan Kumar Singh and
              is protected under applicable copyright laws. Reproduction,
              distribution, or use of any content without prior written consent
              is prohibited.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Limitation of Liability
            </h3>
            <p>
              The chamber shall not be liable for any damages arising from the
              use of or inability to use this website, or from any information
              provided on this website. The information is provided on an
              &ldquo;as is&rdquo; basis without warranties of any kind.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Governing Law
            </h3>
            <p>
              These terms shall be governed by and construed in accordance with
              the laws of India. Any disputes arising from the use of this
              website shall be subject to the exclusive jurisdiction of the
              courts in New Delhi.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Modifications
            </h3>
            <p>
              The chamber reserves the right to modify these terms at any time
              without prior notice. Continued use of the website after
              modifications constitutes acceptance of the updated terms.
            </p>
          </div>

          <p className="text-charcoal-400 text-sm">
            Last updated: March 2026
          </p>
        </div>
      </SectionLayout>
    </>
  );
}
