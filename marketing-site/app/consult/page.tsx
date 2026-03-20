"use client";

import { useState } from "react";
import Button from "../../components/Button";
import Link from "next/link";

export default function ConsultPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessName: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("https://skwirls.zo.space/api/consult", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          businessName: "",
          phone: "",
          service: "",
          message: "",
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 bg-tech-animated">
      {/* Header */}
      <header className="space-y-3 animate-fade-in">
        <Link href="/tech" className="text-mist hover:text-mistDeep text-sm inline-flex items-center gap-2 mb-4">
          ← Back to Business & Tech
        </Link>
        <h1 className="h1 font-[var(--font-playfair)]">Book a Consultation</h1>
        <p className="lead text-neutral-300">
          Let's talk about how we can help your business grow. Fill out the form below and I'll get back to you within 1-2 business days.
        </p>
      </header>

      {/* Form Section */}
      <section className="section card-hover animate-on-scroll relative" style={{ borderTop: '2px solid rgba(78, 177, 176, 0.4)', animationDelay: '0.1s' }}>
        <div className="section-pad max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-neutral-200 mb-2">
                Your Name <span className="text-mist">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-barkSurface border border-barkSurface rounded-lg text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-mist focus:border-transparent transition-all"
                placeholder="John Doe"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-200 mb-2">
                Email Address <span className="text-mist">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-barkSurface border border-barkSurface rounded-lg text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-mist focus:border-transparent transition-all"
                placeholder="john@example.com"
              />
            </div>

            {/* Business Name */}
            <div>
              <label htmlFor="businessName" className="block text-sm font-medium text-neutral-200 mb-2">
                Business Name
              </label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-barkSurface border border-barkSurface rounded-lg text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-mist focus:border-transparent transition-all"
                placeholder="Your Business Name"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-neutral-200 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-barkSurface border border-barkSurface rounded-lg text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-mist focus:border-transparent transition-all"
                placeholder="(555) 123-4567"
              />
            </div>

            {/* Service Interest */}
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-neutral-200 mb-2">
                What are you interested in? <span className="text-mist">*</span>
              </label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-barkSurface border border-barkSurface rounded-lg text-neutral-100 focus:outline-none focus:ring-2 focus:ring-mist focus:border-transparent transition-all"
              >
                <option value="">Select a service...</option>
                <option value="reach">REACH - Get Found Online</option>
                <option value="optimize">OPTIMIZE - Website & Conversion</option>
                <option value="operate">OPERATE - Business Automation</option>
                <option value="full">Full ROOT Framework Implementation</option>
                <option value="other">Other / Not Sure Yet</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-neutral-200 mb-2">
                Tell me about your business and goals <span className="text-mist">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-3 bg-barkSurface border border-barkSurface rounded-lg text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-mist focus:border-transparent transition-all resize-none"
                placeholder="Tell me about your business, what challenges you're facing, and what you're hoping to achieve..."
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md font-medium px-4 py-3 transition-all duration-300 ease-out hover:scale-105 active:scale-95 bg-mist text-bark hover:shadow-glowMist disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? "Sending..." : "Submit Consultation Request"}
              </button>
            </div>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div className="p-4 bg-mist/10 border border-mist/30 rounded-lg text-mist animate-fade-in">
                <p className="font-medium">✓ Request submitted successfully!</p>
                <p className="text-sm mt-1">I'll get back to you within 1-2 business days.</p>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="p-4 bg-emberDeep/10 border border-emberDeep/30 rounded-lg text-emberDeep animate-fade-in">
                <p className="font-medium">✗ Something went wrong.</p>
                <p className="text-sm mt-1">Please try again or email me directly at contact@skwirls.com</p>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Additional Info */}
      <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.2s' }}>
        <div className="section-pad text-center">
          <h2 className="h2">What Happens Next?</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6 text-left">
            <div>
              <div className="text-mist text-2xl font-bold mb-2">1</div>
              <h3 className="h3 mb-2">I Review Your Request</h3>
              <p className="text-neutral-300 text-sm">
                I'll read through your information and assess how I can best help your business.
              </p>
            </div>
            <div>
              <div className="text-mist text-2xl font-bold mb-2">2</div>
              <h3 className="h3 mb-2">We Schedule a Call</h3>
              <p className="text-neutral-300 text-sm">
                I'll reach out within 1-2 business days to schedule a free consultation call.
              </p>
            </div>
            <div>
              <div className="text-mist text-2xl font-bold mb-2">3</div>
              <h3 className="h3 mb-2">We Build Your Plan</h3>
              <p className="text-neutral-300 text-sm">
                Together, we'll map out a strategy that fits your goals and budget.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
