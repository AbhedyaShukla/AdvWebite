import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Chambers – Firm Profile",
  description: `Professional profile of ${siteConfig.chamber.name}, established ${siteConfig.chamber.established}.`,
};

export default function ChambersPage() {
  const { chamber, advocate } = siteConfig;

  return (
    <>
      {/* Header */}
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            {chamber.name}
          </h1>
          <p className="text-charcoal-500 text-lg">{chamber.tagline}</p>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout title="Establishment Overview">
        <div className="prose max-w-none">
          <p className="text-charcoal-700 leading-relaxed mb-6">
            {chamber.name} was established in {chamber.established} by{" "}
            {advocate.name} with a commitment to providing competent legal
            representation across multiple jurisdictions. The chamber is located
            at the Patiala House Courts Complex, New Delhi, in proximity to the
            courts of practice.
          </p>
          <p className="text-charcoal-700 leading-relaxed mb-6">
            Over a period of {advocate.yearsOfPractice} years, the chamber has
            developed a structured legal practice encompassing civil, criminal,
            constitutional, corporate, and alternative dispute resolution
            matters.
          </p>
        </div>
      </SectionLayout>

      <SectionLayout
        title="Nature of Legal Practice"
        className="bg-charcoal-50"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-6 border border-charcoal-100">
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
              Litigation Practice
            </h3>
            <p className="text-charcoal-600 text-sm leading-relaxed">
              The chamber maintains an active litigation practice before the
              Supreme Court of India, High Court of Delhi, and various District
              Courts and Tribunals in Delhi. Matters include civil suits,
              criminal proceedings, writ petitions, and appellate work.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-charcoal-100">
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
              Advisory Practice
            </h3>
            <p className="text-charcoal-600 text-sm leading-relaxed">
              The chamber provides legal opinions and advisory services on
              corporate, contractual, property, and regulatory matters. Advisory
              work is undertaken with emphasis on thorough legal research and
              compliance-oriented guidance.
            </p>
          </div>
        </div>
      </SectionLayout>

      <SectionLayout title="Professional Philosophy">
        <div className="bg-beige-50 rounded-lg p-8 border border-beige-200">
          <blockquote className="text-charcoal-700 text-lg leading-relaxed italic font-serif">
            &ldquo;The practice of law is a responsibility to uphold justice,
            protect the rights of individuals, and contribute to the orderly
            functioning of the legal system. Every matter is approached with
            diligence, integrity, and adherence to the highest ethical
            standards.&rdquo;
          </blockquote>
          <p className="text-charcoal-500 text-sm mt-4">
            — {advocate.name}, Principal Advocate
          </p>
        </div>
      </SectionLayout>

      <SectionLayout title="Ethical Commitment" className="bg-charcoal-50">
        <div className="space-y-4">
          {[
            "Adherence to the Bar Council of India Rules on Professional Standards and Etiquette",
            "Maintaining confidentiality of client information and privileged communications",
            "Commitment to professional independence and unbiased legal advice",
            "Participation in legal aid and pro bono activities",
            "Continuous professional development through legal education and training",
            "Mentorship of junior advocates and law interns",
          ].map((item, index) => (
            <div key={index} className="flex items-start space-x-3">
              <span className="w-6 h-6 bg-navy-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-navy-600 text-xs font-bold">
                  {index + 1}
                </span>
              </span>
              <p className="text-charcoal-700">{item}</p>
            </div>
          ))}
        </div>
      </SectionLayout>
    </>
  );
}
