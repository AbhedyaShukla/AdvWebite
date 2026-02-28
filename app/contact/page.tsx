"use client";

import { useState } from "react";
import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";
import { siteConfig } from "@/lib/site-config";

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Contact Information
          </h1>
          <p className="text-charcoal-500 text-lg">
            Office address and communication details
          </p>
          <div className="section-divider" />
        </div>
      </section>

      <SectionLayout title="Office Details">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="font-serif font-semibold text-navy-800 text-lg mb-4">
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
            </div>

            <div className="card">
              <h3 className="font-serif font-semibold text-navy-800 text-lg mb-4">
                Communication
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-navy-600">📞</span>
                  <div>
                    <p className="text-charcoal-400 text-xs">Telephone</p>
                    <p className="text-charcoal-700">{contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-navy-600">📱</span>
                  <div>
                    <p className="text-charcoal-400 text-xs">Mobile</p>
                    <p className="text-charcoal-700">{contact.mobile}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-navy-600">✉️</span>
                  <div>
                    <p className="text-charcoal-400 text-xs">Email</p>
                    <p className="text-charcoal-700">{contact.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-serif font-semibold text-navy-800 text-lg mb-4">
                Office Timings
              </h3>
              <p className="text-charcoal-600">{contact.officeTimings}</p>
              <p className="text-charcoal-400 text-sm mt-2">
                Closed on Sundays and Gazetted Holidays
              </p>
            </div>
          </div>

          {/* Map */}
          <div>
            <div className="rounded-lg overflow-hidden border border-charcoal-200 h-96 lg:h-full lg:min-h-[400px]">
              <iframe
                src={contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location Map"
              />
            </div>
          </div>
        </div>
      </SectionLayout>

      {/* Contact Form */}
      <SectionLayout
        title="Send a Message"
        subtitle="You may use the form below to reach the office. This does not constitute creation of an advocate-client relationship."
        className="bg-charcoal-50"
      >
        <ContactForm />
      </SectionLayout>
    </>
  );
}

function ContactForm() {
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
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-charcoal-700 mb-1"
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-2 border border-charcoal-200 rounded-lg 
                       focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                       bg-white text-charcoal-800"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-charcoal-700 mb-1"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-2 border border-charcoal-200 rounded-lg 
                       focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                       bg-white text-charcoal-800"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-charcoal-700 mb-1"
        >
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          className="w-full px-4 py-2 border border-charcoal-200 rounded-lg 
                     focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                     bg-white text-charcoal-800"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-charcoal-700 mb-1"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-2 border border-charcoal-200 rounded-lg 
                     focus:ring-2 focus:ring-navy-500 focus:border-transparent 
                     bg-white text-charcoal-800 resize-vertical"
        />
      </div>

      <div className="bg-beige-50 border border-beige-200 rounded-lg p-3">
        <p className="text-charcoal-500 text-xs">
          Submitting this form does not create an advocate-client relationship.
          The information shared shall be treated as non-confidential until an
          engagement is formally established.
        </p>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-navy-800 text-white px-6 py-2.5 rounded font-medium 
                   hover:bg-navy-700 transition-colors disabled:opacity-50 
                   focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2"
      >
        {status === "sending" ? "Sending..." : "Submit"}
      </button>

      {status === "sent" && (
        <p className="text-green-600 text-sm">
          Your message has been received. The office will respond during working
          hours.
        </p>
      )}
      {status === "error" && (
        <p className="text-red-600 text-sm">
          There was an error sending your message. Please try again or contact
          the office directly.
        </p>
      )}
    </form>
  );
}
