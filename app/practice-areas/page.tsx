import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Practice Areas",
  description: "Areas of legal practice and expertise covered by the advocate.",
};

export default function PracticeAreasPage() {
  const { practiceAreas } = siteConfig;

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Practice Areas
          </h1>
          <p className="text-charcoal-500 text-lg">
            Areas of legal practice undertaken by the chamber
          </p>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout
        title="Areas of Practice"
        subtitle="An overview of the areas in which the chamber provides legal representation and advisory"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {practiceAreas.map((area) => (
            <PracticeAreaCard
              key={area.title}
              title={area.title}
              icon={area.icon}
              description={area.description}
            />
          ))}
        </div>
      </SectionLayout>

      {/* Nature of Matters Handled */}
      <SectionLayout
        title="Nature of Matters Handled"
        subtitle="A general description of the nature and scope of professional work"
        className="bg-charcoal-50"
      >
        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 border border-charcoal-100">
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
              Litigation & Court Work
            </h3>
            <p className="text-charcoal-600 text-sm leading-relaxed">
              The chamber handles a diverse range of litigation matters across
              civil, criminal, and constitutional jurisdictions. Work includes
              drafting and filing of plaints, written statements, petitions,
              applications, and appeals. Court appearances are made for
              arguments, examination of witnesses, and procedural hearings.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-charcoal-100">
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
              Advisory & Opinions
            </h3>
            <p className="text-charcoal-600 text-sm leading-relaxed">
              Legal opinions and advisory notes are prepared on matters relating
              to contracts, property transactions, corporate compliance,
              regulatory requirements, and general legal queries. Advisory work
              is research-intensive and involves analysis of applicable statutes,
              rules, and judicial precedents.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-charcoal-100">
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
              Documentation & Drafting
            </h3>
            <p className="text-charcoal-600 text-sm leading-relaxed">
              The chamber undertakes drafting of legal documents including
              agreements, deeds, memoranda of understanding, notices,
              representations, and other instruments required for legal and
              business transactions.
            </p>
          </div>
          <div className="bg-beige-50 border border-beige-200 rounded-lg p-4">
            <p className="text-charcoal-600 text-sm italic">
              Note: The description above is a general outline of the nature of
              professional work. It does not constitute a guarantee of any
              particular outcome. Specific details of matters handled are
              confidential and subject to advocate-client privilege.
            </p>
          </div>
        </div>
      </SectionLayout>
    </>
  );
}
