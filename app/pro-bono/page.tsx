import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Pro Bono & Public Interest Work",
  description: "Social and public interest legal contributions by the chamber.",
};

export default function ProBonoPage() {
  const { proBono } = siteConfig;

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Pro Bono &amp; Public Interest Work
          </h1>
          <p className="text-charcoal-500 text-lg">
            Social and community legal contributions
          </p>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout title="Commitment to Public Service">
        <div className="space-y-8">
          <div className="bg-beige-50 rounded-lg p-8 border border-beige-200">
            <p className="text-charcoal-700 leading-relaxed text-lg">
              {proBono.description}
            </p>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-navy-800 text-xl mb-4">
              Activities &amp; Contributions
            </h3>
            <div className="space-y-3">
              {proBono.activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 bg-white rounded-lg p-4 border border-charcoal-100"
                >
                  <span className="w-8 h-8 bg-navy-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-navy-600 text-sm font-bold">
                      {index + 1}
                    </span>
                  </span>
                  <p className="text-charcoal-700 pt-1">{activity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionLayout>
    </>
  );
}
