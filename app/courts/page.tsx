import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Courts of Practice",
  description: "Jurisdictions and courts where the advocate regularly appears and practices.",
};

export default function CourtsPage() {
  const { courts } = siteConfig;

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Courts of Practice
          </h1>
          <p className="text-charcoal-500 text-lg">
            Jurisdictions where the advocate maintains active practice
          </p>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout
        title="Jurisdictions"
        subtitle="The advocate appears before the following courts and tribunals"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courts.map((court) => (
            <div
              key={court.name}
              className="card border-l-4 border-l-beige-500"
            >
              <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
                {court.name}
              </h3>
              <p className="text-charcoal-600 text-sm leading-relaxed">
                {court.description}
              </p>
            </div>
          ))}
        </div>
      </SectionLayout>

      <SectionLayout
        title="Geographical Scope"
        className="bg-charcoal-50"
      >
        <div className="bg-white rounded-lg p-6 border border-charcoal-100">
          <p className="text-charcoal-700 leading-relaxed mb-4">
            The primary seat of practice is the National Capital Territory of
            Delhi. The advocate regularly appears before courts and tribunals
            located in Delhi, including the Patiala House Courts Complex, Tis
            Hazari Courts, Saket Courts, Dwarka Courts, Karkardooma Courts, and
            Rohini Courts.
          </p>
          <p className="text-charcoal-700 leading-relaxed">
            For matters before the Supreme Court of India, the advocate appears
            at the Supreme Court premises in New Delhi. Tribunal proceedings are
            attended at the respective locations of the NCLT, DRT, RERA, and
            other statutory bodies within the NCR region.
          </p>
        </div>
      </SectionLayout>
    </>
  );
}
