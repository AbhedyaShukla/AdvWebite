import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  const { contact, advocate, chamber } = siteConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white">
      {/* Main Footer */}
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Chamber Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              {chamber.name}
            </h3>
            <p className="text-charcoal-300 text-sm leading-relaxed">
              {chamber.description}
            </p>
            <p className="text-charcoal-400 text-xs mt-3">
              Established {chamber.established}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "/" },
                { name: "About the Advocate", href: "/about" },
                { name: "Practice Areas", href: "/practice-areas" },
                { name: "Knowledge Hub", href: "/knowledge-hub" },
                { name: "Contact Information", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-charcoal-300 hover:text-beige-400 text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              Office Address
            </h3>
            <address className="text-charcoal-300 text-sm not-italic leading-relaxed">
              <p>{contact.address.line1}</p>
              <p>{contact.address.line2}</p>
              <p>
                {contact.address.city}, {contact.address.state} –{" "}
                {contact.address.pincode}
              </p>
              <p className="mt-3">
                <span className="text-charcoal-400">Tel:</span>{" "}
                {contact.phone}
              </p>
              <p>
                <span className="text-charcoal-400">Email:</span>{" "}
                {contact.email}
              </p>
              <p className="mt-2 text-charcoal-400 text-xs">
                {contact.officeTimings}
              </p>
            </address>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Disclaimer", href: "/disclaimer" },
                { name: "Privacy Policy", href: "/privacy-policy" },
                { name: "Terms of Use", href: "/terms-of-use" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-charcoal-300 hover:text-beige-400 text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-navy-700">
              <p className="text-charcoal-400 text-xs">
                Enrollment No: {advocate.enrollmentNumber}
              </p>
              <p className="text-charcoal-400 text-xs">
                {advocate.barCouncil}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-700">
        <div className="section-container py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-charcoal-400 text-xs text-center md:text-left">
              © {currentYear} {chamber.name}. All rights reserved.
            </p>
            <p className="text-charcoal-500 text-xs text-center md:text-right max-w-xl">
              Disclaimer: This website is meant solely for informational
              purposes and is not an advertisement or solicitation. The
              information provided does not constitute legal advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
