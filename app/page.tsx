import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const { advocate, chamber, contact, courts, practiceAreas } = siteConfig;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-navy-50 to-white section-padding">
        <div className="section-container">
          {/* Mobile Photo - shown above text on small screens */}
          <div className="flex justify-center mb-8 lg:hidden">
            <div className="w-48 h-60 sm:w-56 sm:h-72 rounded-lg overflow-hidden shadow-lg border border-navy-200">
              <Image
                src="/images/advocate-amlaan-kumar-singh.jpeg"
                alt={advocate.name}
                width={288}
                height={384}
                className="w-full h-full object-cover object-top"
                priority
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {/* Profile Info */}
            <div className="lg:col-span-2">
              <p className="text-beige-700 font-medium text-sm uppercase tracking-wider mb-2">
                {chamber.name}
              </p>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy-800 mb-4">
                {advocate.name}
              </h1>
              <p className="text-xl text-charcoal-600 mb-2">
                {advocate.designation}
              </p>
              <p className="text-charcoal-500 mb-6">
                Enrolled with the {advocate.barCouncil} | Enrollment No.{" "}
                {advocate.enrollmentNumber}
              </p>

              <div className="bg-white border border-charcoal-100 rounded-lg p-6 mb-6">
                <p className="text-charcoal-700 leading-relaxed">
                  {chamber.description}
                </p>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-charcoal-100 rounded-lg p-4 text-center">
                  <p className="text-2xl font-serif font-bold text-navy-800">
                    {advocate.yearsOfPractice}+
                  </p>
                  <p className="text-charcoal-500 text-sm">
                    Years of Practice
                  </p>
                </div>
                <div className="bg-white border border-charcoal-100 rounded-lg p-4 text-center">
                  <p className="text-2xl font-serif font-bold text-navy-800">
                    {courts.length}
                  </p>
                  <p className="text-charcoal-500 text-sm">
                    Court Jurisdictions
                  </p>
                </div>
                <div className="bg-white border border-charcoal-100 rounded-lg p-4 text-center">
                  <p className="text-2xl font-serif font-bold text-navy-800">
                    {practiceAreas.length}
                  </p>
                  <p className="text-charcoal-500 text-sm">Practice Areas</p>
                </div>
              </div>
            </div>

            {/* Desktop Photo - shown to the side on large screens */}
            <div className="hidden lg:flex justify-center">
              <div className="w-72 h-96 rounded-lg overflow-hidden shadow-lg border border-navy-200">
                <Image
                  src="/images/advocate-amlaan-kumar-singh.jpeg"
                  alt={advocate.name}
                  width={288}
                  height={384}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Location */}
      <section className="bg-white section-padding border-t border-charcoal-100">
        <div className="section-container">
          <div className="text-center mb-10">
            <h2 className="section-title">Office Location</h2>
            <div className="section-divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="bg-navy-50 rounded-lg p-6">
                <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
                  Chamber Address
                </h3>
                <address className="text-charcoal-600 not-italic leading-relaxed">
                  <p>{contact.address.line1}</p>
                  <p>{contact.address.line2}</p>
                  <p>
                    {contact.address.city}, {contact.address.state} –{" "}
                    {contact.address.pincode}
                  </p>
                </address>
                <div className="mt-4 pt-4 border-t border-navy-100">
                  <p className="text-charcoal-500 text-sm">
                    <strong>Tel:</strong> {contact.phone}
                  </p>
                  <p className="text-charcoal-500 text-sm">
                    <strong>Email:</strong> {contact.email}
                  </p>
                  <p className="text-charcoal-500 text-sm mt-2">
                    {contact.officeTimings}
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-charcoal-200 h-64 md:h-80">
              <iframe
                src={contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courts Summary */}
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <div className="text-center mb-10">
            <h2 className="section-title">Courts of Practice</h2>
            <p className="section-subtitle mx-auto">
              Jurisdictions where the advocate regularly appears
            </p>
            <div className="section-divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {courts.slice(0, 8).map((court) => (
              <div
                key={court.name}
                className="bg-white rounded-lg p-4 border border-charcoal-100 text-center"
              >
                <h3 className="font-serif font-semibold text-navy-800 text-sm">
                  {court.name}
                </h3>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/courts"
              className="text-navy-600 hover:text-navy-800 text-sm font-medium transition-colors"
            >
              View all jurisdictions →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
