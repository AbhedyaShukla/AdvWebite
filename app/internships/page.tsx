"use client";

import { useState } from "react";
import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";

export default function InternshipsPage() {
  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Internships &amp; Careers
          </h1>
          <p className="text-charcoal-500 text-lg">
            Information for prospective interns and associates
          </p>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout title="Internship Programme">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="bg-beige-50 rounded-lg p-6 border border-beige-200">
              <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
                About the Programme
              </h3>
              <p className="text-charcoal-700 leading-relaxed text-sm">
                The chamber offers internship opportunities to law students
                enrolled in recognized universities. Interns gain exposure to
                court proceedings, legal research, drafting, and case
                preparation across multiple practice areas.
              </p>
            </div>

            <div className="card">
              <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
                Eligibility
              </h3>
              <ul className="space-y-2 text-charcoal-600 text-sm">
                <li className="flex items-start space-x-2">
                  <span className="text-navy-600 mt-0.5">•</span>
                  <span>
                    Students enrolled in 3-year or 5-year LL.B. programme from a
                    recognized university
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-navy-600 mt-0.5">•</span>
                  <span>
                    Minimum duration: 4 weeks
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-navy-600 mt-0.5">•</span>
                  <span>
                    Proficiency in legal research and drafting
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-navy-600 mt-0.5">•</span>
                  <span>
                    Letter of recommendation from the institution
                  </span>
                </li>
              </ul>
            </div>

            <div className="card">
              <h3 className="font-serif font-semibold text-navy-800 text-lg mb-3">
                Exposure Areas
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Court Proceedings",
                  "Legal Research",
                  "Case Drafting",
                  "Client Conferences",
                  "Brief Preparation",
                  "Legal Writing",
                ].map((area) => (
                  <div
                    key={area}
                    className="bg-navy-50 rounded px-3 py-2 text-sm text-navy-700 text-center"
                  >
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div>
            <InternshipForm />
          </div>
        </div>
      </SectionLayout>
    </>
  );
}

function InternshipForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="card">
      <h3 className="font-serif font-semibold text-navy-800 text-lg mb-4">
        Application Form
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="intern-name"
            className="block text-sm font-medium text-charcoal-700 mb-1"
          >
            Full Name
          </label>
          <input
            type="text"
            id="intern-name"
            name="name"
            required
            className="w-full px-3 py-2 border border-charcoal-200 rounded-lg 
                       focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                       bg-white text-charcoal-800 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="intern-email"
            className="block text-sm font-medium text-charcoal-700 mb-1"
          >
            Email
          </label>
          <input
            type="email"
            id="intern-email"
            name="email"
            required
            className="w-full px-3 py-2 border border-charcoal-200 rounded-lg 
                       focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                       bg-white text-charcoal-800 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="intern-university"
            className="block text-sm font-medium text-charcoal-700 mb-1"
          >
            University / Institution
          </label>
          <input
            type="text"
            id="intern-university"
            name="university"
            required
            className="w-full px-3 py-2 border border-charcoal-200 rounded-lg 
                       focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                       bg-white text-charcoal-800 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="intern-year"
            className="block text-sm font-medium text-charcoal-700 mb-1"
          >
            Current Year of Study
          </label>
          <input
            type="text"
            id="intern-year"
            name="year"
            required
            className="w-full px-3 py-2 border border-charcoal-200 rounded-lg 
                       focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                       bg-white text-charcoal-800 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="intern-duration"
            className="block text-sm font-medium text-charcoal-700 mb-1"
          >
            Preferred Duration
          </label>
          <input
            type="text"
            id="intern-duration"
            name="duration"
            placeholder="e.g., 4 weeks, June-July 2026"
            className="w-full px-3 py-2 border border-charcoal-200 rounded-lg 
                       focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                       bg-white text-charcoal-800 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="intern-message"
            className="block text-sm font-medium text-charcoal-700 mb-1"
          >
            Brief Statement of Interest
          </label>
          <textarea
            id="intern-message"
            name="message"
            rows={3}
            className="w-full px-3 py-2 border border-charcoal-200 rounded-lg 
                       focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                       bg-white text-charcoal-800 text-sm resize-vertical"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full bg-navy-800 text-white px-4 py-2.5 rounded font-medium 
                     hover:bg-navy-700 transition-colors disabled:opacity-50 text-sm
                     focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2"
        >
          {status === "sending" ? "Submitting..." : "Submit Application"}
        </button>

        {status === "sent" && (
          <p className="text-green-600 text-sm text-center">
            Application submitted. You will be contacted if an opportunity is
            available.
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 text-sm text-center">
            Submission failed. Please email directly.
          </p>
        )}
      </form>
    </div>
  );
}
