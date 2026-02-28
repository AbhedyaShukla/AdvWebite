import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Professional Engagements",
  description: "Conferences, seminars, workshops, and professional legal activities.",
};

export default function EngagementsPage() {
  const { engagements } = siteConfig;

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Professional Engagements
          </h1>
          <p className="text-charcoal-500 text-lg">
            Conferences, seminars, workshops, and professional participation
          </p>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout
        title="Recent Engagements"
        subtitle="Professional activities and events attended by members of the chamber"
      >
        <div className="space-y-6">
          {engagements.map((engagement, index) => (
            <div
              key={index}
              className="card border-l-4 border-l-beige-500"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <span className="text-xs font-medium text-navy-600 bg-navy-50 px-2 py-1 rounded">
                    {engagement.type}
                  </span>
                </div>
                <span className="text-charcoal-400 text-sm">
                  {engagement.date}
                </span>
              </div>
              <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2">
                {engagement.title}
              </h3>
              <p className="text-charcoal-500 text-sm mb-2">
                Organized by: {engagement.organizer}
              </p>
              <p className="text-charcoal-600 text-sm leading-relaxed">
                {engagement.description}
              </p>
            </div>
          ))}
        </div>
      </SectionLayout>
    </>
  );
}
