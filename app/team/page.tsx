import type { Metadata } from "next";
import Image from "next/image";
import SectionLayout from "@/components/SectionLayout";
import ProfileCard from "@/components/ProfileCard";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Team & Associates",
  description: "Professional team members and associates at the chamber.",
};

export default function TeamPage() {
  const { team, advocate } = siteConfig;

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Team &amp; Associates
          </h1>
          <p className="text-charcoal-500 text-lg">
            Professional members of the chamber
          </p>
          <div className="section-divider" />
        </div>
      </section>

      {/* Principal Advocate */}
      <SectionLayout title="Principal Advocate">
        <div className="max-w-md mx-auto">
          <div className="card text-center">
            <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden">
              <Image
                src="/images/advocate-amlaan-kumar-singh.jpeg"
                alt={advocate.name}
                width={112}
                height={112}
                className="w-full h-full object-cover object-top"
                priority
              />
            </div>
            <h3 className="font-serif font-bold text-navy-800 text-xl">
              {advocate.name}
            </h3>
            <p className="text-charcoal-500 text-sm mt-1">
              B.A. (Hons.), LL.B., LL.M.
            </p>
            <p className="text-charcoal-400 text-xs mt-1">
              Enrollment: {advocate.enrollmentNumber} | {advocate.barCouncil}
            </p>
            <div className="mt-3 pt-3 border-t border-charcoal-100">
              <p className="text-sm text-navy-600 font-medium">
                Principal Advocate | Founder
              </p>
            </div>
          </div>
        </div>
      </SectionLayout>

      {/* Associates */}
      <SectionLayout
        title="Associates"
        subtitle="Members of the chamber who assist in legal practice"
        className="bg-charcoal-50"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <ProfileCard
              key={member.name}
              name={member.name}
              qualification={member.qualification}
              enrollment={member.enrollment}
              focus={member.focus}
            />
          ))}
        </div>
      </SectionLayout>
    </>
  );
}
