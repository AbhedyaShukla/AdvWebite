import type { Metadata } from "next";
import Image from "next/image";
import SectionLayout from "@/components/SectionLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About the Advocate",
  description: `Professional biography of ${siteConfig.advocate.name}, enrolled with the ${siteConfig.advocate.barCouncil}.`,
};

export default function AboutPage() {
  const { advocate } = siteConfig;

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            About the Advocate
          </h1>
          <p className="text-charcoal-500 text-lg">{advocate.name}</p>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout title="Professional Biography">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Photo and Quick Info */}
          <div className="space-y-6">
            <div className="bg-navy-50 rounded-lg p-6 text-center">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                <Image
                  src="/images/advocate-amlaan-kumar-singh.jpeg"
                  alt={advocate.name}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>
              <h3 className="font-serif font-bold text-navy-800 text-xl">
                {advocate.name}
              </h3>
              <p className="text-charcoal-500 text-sm mt-1">
                {advocate.designation}
              </p>
            </div>

            <div className="bg-white border border-charcoal-100 rounded-lg p-6 space-y-3">
              <div>
                <p className="text-charcoal-400 text-xs uppercase tracking-wider">
                  Enrollment Number
                </p>
                <p className="text-navy-800 font-medium">
                  {advocate.enrollmentNumber}
                </p>
              </div>
              <div>
                <p className="text-charcoal-400 text-xs uppercase tracking-wider">
                  Bar Council
                </p>
                <p className="text-navy-800 font-medium">
                  {advocate.barCouncil}
                </p>
              </div>
              <div>
                <p className="text-charcoal-400 text-xs uppercase tracking-wider">
                  Year of Enrollment
                </p>
                <p className="text-navy-800 font-medium">
                  {advocate.enrollmentYear}
                </p>
              </div>
              <div>
                <p className="text-charcoal-400 text-xs uppercase tracking-wider">
                  Years of Practice
                </p>
                <p className="text-navy-800 font-medium">
                  {advocate.yearsOfPractice}+ years
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Bio */}
          <div className="lg:col-span-2 space-y-8">
            {/* Education */}
            <div>
              <h3 className="font-serif font-semibold text-navy-800 text-xl mb-4">
                Educational Qualifications
              </h3>
              <div className="space-y-4">
                {[
                  {
                    degree: "LL.M. (Master of Laws)",
                    institution: "University of Delhi, Faculty of Law",
                    year: "2007",
                    specialization: "Constitutional Law",
                  },
                  {
                    degree: "LL.B. (Bachelor of Laws)",
                    institution: "University of Delhi, Faculty of Law",
                    year: "2005",
                    specialization: "",
                  },
                  {
                    degree: "B.A. (Hons.) Political Science",
                    institution: "Sri Venkateswara College, University of Delhi",
                    year: "2002",
                    specialization: "",
                  },
                ].map((edu) => (
                  <div
                    key={edu.degree}
                    className="bg-charcoal-50 rounded-lg p-4 border-l-4 border-beige-500"
                  >
                    <p className="font-semibold text-navy-800">{edu.degree}</p>
                    <p className="text-charcoal-600 text-sm">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-charcoal-400 text-xs">
                        {edu.year}
                      </span>
                      {edu.specialization && (
                        <span className="text-xs bg-navy-50 text-navy-600 px-2 py-0.5 rounded">
                          {edu.specialization}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Courts Appeared Before */}
            <div>
              <h3 className="font-serif font-semibold text-navy-800 text-xl mb-4">
                Courts Regularly Appeared Before
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "Supreme Court of India",
                  "High Court of Delhi",
                  "District Courts, Delhi",
                  "NCLT / NCLAT",
                  "Consumer Forums",
                  "Debt Recovery Tribunal",
                  "RERA Appellate Authority",
                  "Income Tax Appellate Tribunal",
                ].map((court) => (
                  <div key={court} className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-beige-500 rounded-full flex-shrink-0" />
                    <span className="text-charcoal-700 text-sm">{court}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Memberships */}
            <div>
              <h3 className="font-serif font-semibold text-navy-800 text-xl mb-4">
                Professional Memberships
              </h3>
              <ul className="space-y-2">
                {[
                  "Delhi High Court Bar Association",
                  "Patiala House Court Bar Association",
                  "Delhi Bar Council",
                  "Indian Council of Arbitration",
                  "Supreme Court Bar Association (Associate Member)",
                ].map((membership) => (
                  <li
                    key={membership}
                    className="flex items-center space-x-2 text-charcoal-700 text-sm"
                  >
                    <span className="text-navy-600">•</span>
                    <span>{membership}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SectionLayout>
    </>
  );
}
