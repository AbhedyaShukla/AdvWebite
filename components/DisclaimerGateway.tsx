"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DisclaimerGateway({
  children,
}: {
  children: React.ReactNode;
}) {
  const [accepted, setAccepted] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("bci-disclaimer-accepted");
    setAccepted(stored === "true");
  }, []);

  const handleAccept = () => {
    localStorage.setItem("bci-disclaimer-accepted", "true");
    setAccepted(true);
  };

  // Loading state
  if (accepted === null) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-navy-800 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Show disclaimer
  if (!accepted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-navy-800 px-8 py-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
              <span className="text-3xl">⚖️</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-white">
              Advocate Amlaan Kumar Singh
            </h1>
            <p className="text-navy-200 text-sm mt-1">
              Advocate Amlaan Kumar Singh
            </p>
          </div>

          {/* Disclaimer Content */}
          <div className="px-8 py-8">
            <h2 className="font-serif text-xl font-semibold text-navy-800 mb-4 text-center">
              Disclaimer
            </h2>

            <div className="bg-beige-50 border border-beige-200 rounded-lg p-6 mb-6">
              <p className="text-charcoal-700 text-sm leading-relaxed mb-4">
                As per the rules of the Bar Council of India, advocates are not
                permitted to solicit work or advertise. By accessing this
                website, the user acknowledges that:
              </p>
              <ul className="space-y-2 text-charcoal-700 text-sm">
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2 mt-0.5">•</span>
                  There has been no advertisement, personal communication,
                  solicitation, invitation, or inducement of any sort whatsoever
                  from the advocate or any member of the chamber to solicit any
                  work through this website.
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2 mt-0.5">•</span>
                  The user wishes to gain more information about the advocate and
                  the chamber for his/her own information and use.
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2 mt-0.5">•</span>
                  The information about the advocate is provided to the user only
                  on his/her specific request and any information obtained or
                  materials downloaded from this website is completely at the
                  user&apos;s volition and any transmission, receipt, or use of this
                  site does not create any lawyer-client relationship.
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2 mt-0.5">•</span>
                  The contents of this website are the intellectual property of
                  the advocate.
                </li>
              </ul>
            </div>

            <div className="text-center">
              <button
                onClick={handleAccept}
                className="bg-navy-800 text-white px-8 py-3 rounded font-medium 
                           hover:bg-navy-700 transition-colors duration-200
                           focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2"
              >
                I Agree &amp; Enter
              </button>
              <p className="text-charcoal-400 text-xs mt-4">
                By clicking above, you acknowledge that you have read and
                understood the disclaimer.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
