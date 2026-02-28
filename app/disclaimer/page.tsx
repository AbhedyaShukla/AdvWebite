import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Legal disclaimer for the website of Advocate Amlaan Kumar Singh.",
};

export default function DisclaimerPage() {
  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Disclaimer
          </h1>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout title="">
        <div className="max-w-3xl space-y-6">
          <div className="bg-beige-50 border border-beige-200 rounded-lg p-6">
            <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
              Bar Council of India Compliance
            </h3>
            <p className="text-charcoal-700 leading-relaxed">
              As per the rules of the Bar Council of India, advocates are not
              permitted to solicit work or advertise. This website is meant
              solely for the purpose of providing information about the advocate
              and the chamber. By accessing this website, the user acknowledges
              that there has been no advertisement, personal communication,
              solicitation, invitation, or inducement of any sort whatsoever from
              the advocate or any member of the chamber to solicit any work
              through this website.
            </p>
          </div>

          <div className="space-y-4 text-charcoal-700 leading-relaxed">
            <p>
              The information provided on this website is for general
              informational purposes only. It does not constitute legal advice
              and should not be construed as such.
            </p>
            <p>
              No advocate-client relationship is created by accessing or using
              this website or by communicating with the chamber through this
              website. Until a formal engagement is established, any information
              shared through this website shall be treated as non-confidential.
            </p>
            <p>
              The chamber does not guarantee the accuracy, completeness, or
              timeliness of the information on this website. Laws and regulations
              are subject to change, and the applicability of legal principles
              depends on the specific facts and circumstances of each matter.
            </p>
            <p>
              Links to external websites, if any, are provided for convenience
              only and do not constitute endorsement of the content or views
              expressed therein.
            </p>
            <p>
              The contents of this website are the intellectual property of the
              chamber and may not be reproduced, distributed, or used without
              prior written consent.
            </p>
          </div>
        </div>
      </SectionLayout>
    </>
  );
}
