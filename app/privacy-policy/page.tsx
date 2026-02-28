import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the website of Advocate Amlaan Kumar Singh.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Privacy Policy
          </h1>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout title="">
        <div className="max-w-3xl space-y-6 text-charcoal-700 leading-relaxed">
          <p>
            This privacy policy outlines how Advocate Amlaan Kumar Singh handles
            information collected through this website.
          </p>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Information Collection
            </h3>
            <p>
              The website may collect personal information such as name, email
              address, and phone number when voluntarily submitted through
              contact or internship forms. No information is collected
              automatically beyond standard web server logs.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Use of Information
            </h3>
            <p>
              Personal information submitted through this website is used solely
              for the purpose of responding to inquiries or processing internship
              applications. Information is not sold, shared, or distributed to
              third parties except as required by law.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Cookies
            </h3>
            <p>
              This website may use cookies for essential functionality such as
              storing the disclaimer acceptance. No tracking or advertising
              cookies are used.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Data Security
            </h3>
            <p>
              Reasonable measures are taken to protect information submitted
              through this website. However, no method of electronic
              transmission or storage is completely secure.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Third-Party Services
            </h3>
            <p>
              The website may use third-party services (such as form processing
              tools and embedded maps) that have their own privacy policies. The
              chamber is not responsible for the privacy practices of third-party
              services.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
              Changes to This Policy
            </h3>
            <p>
              This privacy policy may be updated from time to time. Continued
              use of the website constitutes acceptance of the updated policy.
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
