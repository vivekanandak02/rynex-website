"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

interface FormErrors {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "submitted"; message: string }
  | { status: "integration_pending"; message: string }
  | { status: "error"; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<Omit<FormState, "service">>({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    description: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.businessName.trim()) {
      nextErrors.businessName = "Please enter your business name.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const digitsOnly = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    } else if (digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone number (at least 7 digits).";
    }
    if (!selectedService.trim()) {
      nextErrors.service = "Please select a service.";
    }
    if (!form.description.trim()) {
      nextErrors.description = "Please describe your project requirements.";
    } else if (form.description.trim().length < 10) {
      nextErrors.description =
        "Please provide at least a short summary (10+ characters).";
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof Omit<FormState, "service">,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submission.status !== "idle") {
      setSubmission({ status: "idle" });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, service: selectedService }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        status?: string;
        message?: string;
      };

      if (response.ok && data.ok) {
        setSubmission({
          status: "submitted",
          message:
            data.message || "Your enquiry has been received successfully.",
        });
        setForm({
          name: "",
          businessName: "",
          email: "",
          phone: "",
          description: "",
        });
        onServiceChange(siteConfig.services[0].title);
        return;
      }

      if (data.status === "integration_pending" || response.status === 501) {
        setSubmission({
          status: "integration_pending",
          message:
            data.message ||
            "Your inputs are validated, and automated enquiry delivery is pending backend endpoint configuration in src/config/site.ts.",
        });
        return;
      }

      setSubmission({
        status: "error",
        message:
          data.message ||
          "Could not submit your enquiry right now. Please try again or use direct contact.",
      });
    } catch {
      setSubmission({
        status: "error",
        message:
          "Network error while submitting your enquiry. Please check your connection.",
      });
    }
  };

  const whatsappConfigured = Boolean(siteConfig.contact.whatsappNumber.trim());
  const phoneConfigured = Boolean(siteConfig.contact.phoneNumber.trim());
  const emailConfigured = siteConfig.contact.emailConfigured;

  const whatsappHref = whatsappConfigured
    ? `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
        siteConfig.contact.whatsappPrefill
      )}`
    : undefined;

  const phoneHref = phoneConfigured
    ? `tel:${siteConfig.contact.phoneNumber}`
    : undefined;

  const emailHref = emailConfigured
    ? `mailto:${siteConfig.contact.email}`
    : undefined;

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-[#080B14] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Wide Signature Rounded Card Container (matching reference "Get In Touch" card) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 rounded-3xl border border-white/15 bg-[#101522] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14"
        >
          {/* Left Column: CTA Copy + Stacked Phone, Email & WhatsApp */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.24em] text-[#9061FF] uppercase">
                GET IN TOUCH
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Have an Idea? Let&apos;s Build It.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A0A8B8]">
                Tell us about your business and let&apos;s create something
                extraordinary together.
              </p>

              <div className="mt-10 space-y-6">
                {phoneHref && (
                  <a
                    href={phoneHref}
                    className="group flex items-start gap-4 transition-colors"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#080B14] text-[#9061FF] group-hover:border-[#9061FF]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[#A0A8B8] uppercase">
                        PHONE
                      </span>
                      <span className="mt-1 block text-base font-semibold text-white group-hover:text-[#398BFF]">
                        {siteConfig.contact.phoneDisplay}
                      </span>
                    </div>
                  </a>
                )}

                {emailHref && (
                  <a
                    href={emailHref}
                    className="group flex items-start gap-4 transition-colors"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#080B14] text-[#9061FF] group-hover:border-[#9061FF]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[#A0A8B8] uppercase">
                        EMAIL
                      </span>
                      <span className="mt-1 block text-base font-semibold text-white group-hover:text-[#398BFF]">
                        {siteConfig.contact.email}
                      </span>
                    </div>
                  </a>
                )}

                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 transition-colors"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-400 group-hover:border-emerald-400">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[#A0A8B8] uppercase">
                        WHATSAPP
                      </span>
                      <span className="mt-1 block text-base font-semibold text-white group-hover:text-emerald-300">
                        Chat on WhatsApp ({siteConfig.contact.phoneDisplay})
                      </span>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#080B14] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/85 uppercase"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#101522] px-4 py-3 text-sm text-white placeholder:text-[#A0A8B8]/50 focus:border-[#9061FF] focus:outline-none focus:ring-1 focus:ring-[#9061FF]"
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-business"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/85 uppercase"
                  >
                    Business Name *
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => handleChange("businessName", e.target.value)}
                    placeholder="Company or brand name"
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={
                      errors.businessName ? "err-business" : undefined
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#101522] px-4 py-3 text-sm text-white placeholder:text-[#A0A8B8]/50 focus:border-[#9061FF] focus:outline-none focus:ring-1 focus:ring-[#9061FF]"
                  />
                  {errors.businessName && (
                    <p id="err-business" className="mt-1.5 text-xs text-rose-400">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/85 uppercase"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#101522] px-4 py-3 text-sm text-white placeholder:text-[#A0A8B8]/50 focus:border-[#9061FF] focus:outline-none focus:ring-1 focus:ring-[#9061FF]"
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/85 uppercase"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+91 94894 47111"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#101522] px-4 py-3 text-sm text-white placeholder:text-[#A0A8B8]/50 focus:border-[#9061FF] focus:outline-none focus:ring-1 focus:ring-[#9061FF]"
                  />
                  {errors.phone && (
                    <p id="err-phone" className="mt-1.5 text-xs text-rose-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-service"
                  className="mb-2 block text-xs font-semibold tracking-wider text-white/85 uppercase"
                >
                  Service Required *
                </label>
                <select
                  id="contact-service"
                  value={selectedService}
                  onChange={(e) => {
                    onServiceChange(e.target.value);
                    if (errors.service) {
                      setErrors((prev) => ({ ...prev, service: undefined }));
                    }
                    if (submission.status !== "idle") {
                      setSubmission({ status: "idle" });
                    }
                  }}
                  aria-invalid={Boolean(errors.service)}
                  className="w-full rounded-xl border border-white/10 bg-[#101522] px-4 py-3 text-sm text-white focus:border-[#9061FF] focus:outline-none focus:ring-1 focus:ring-[#9061FF]"
                >
                  {siteConfig.services.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  <option value="Custom Digital Business Solution">
                    Custom Digital Business Solution
                  </option>
                </select>
                {errors.service && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.service}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-description"
                  className="mb-2 block text-xs font-semibold tracking-wider text-white/85 uppercase"
                >
                  Project Description *
                </label>
                <textarea
                  id="contact-description"
                  rows={4}
                  value={form.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Share your goals, timeline, or any specific features you have in mind..."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={
                    errors.description ? "err-description" : undefined
                  }
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#101522] px-4 py-3 text-sm text-white placeholder:text-[#A0A8B8]/50 focus:border-[#9061FF] focus:outline-none focus:ring-1 focus:ring-[#9061FF]"
                />
                {errors.description && (
                  <p id="err-description" className="mt-1.5 text-xs text-rose-400">
                    {errors.description}
                  </p>
                )}
              </div>

              {submission.status === "submitted" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span>{submission.message}</span>
                </div>
              )}

              {submission.status === "integration_pending" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 text-sm text-amber-100"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <p className="font-semibold text-amber-200">
                      Form Delivery Integration Pending
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-amber-100/85">
                      {submission.message}
                    </p>
                    {(whatsappConfigured || emailConfigured) && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {whatsappConfigured && (
                          <a
                            href={`https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
                              `New RYNEX Project Enquiry\nName: ${form.name}\nBusiness: ${form.businessName}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${selectedService}\nDetails: ${form.description}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Send via WhatsApp</span>
                          </a>
                        )}
                        {emailConfigured && (
                          <a
                            href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                              `RYNEX Enquiry: ${selectedService} — ${form.businessName}`
                            )}&body=${encodeURIComponent(
                              `Name: ${form.name}\nBusiness: ${form.businessName}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${selectedService}\n\nProject Description:\n${form.description}`
                            )}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Send via Email App</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {submission.status === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                  <span>{submission.message}</span>
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#A0A8B8]">
                  {siteConfig.contact.formEndpoint
                    ? "Connected to configured submission endpoint."
                    : "Integration status: pending endpoint configuration."}
                </p>

                <button
                  type="submit"
                  disabled={submission.status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#9061FF] to-[#398BFF] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submission.status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Enquiry</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
