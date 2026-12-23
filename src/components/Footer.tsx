import React from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { RynexLogo } from "./RynexLogo";

const tickerServices = [
  "Website Development",
  "App Development",
  "NFC & Google Review Solutions",
  "Creative Digital Services",
  "Video Editing",
  "Presentation Design",
];

export function Footer() {
  const tickerItems = [...tickerServices, ...tickerServices];

  return (
    <footer className="border-t border-white/10 bg-[#070A12]">
      {/* Horizontal Services Marquee Ticker (matching reference footer top strip) */}
      <div className="overflow-hidden border-b border-white/10 bg-[#0B0F1C] py-4">
        <div className="flex w-max animate-marquee items-center gap-8">
          {tickerItems.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <a
                href="#services"
                className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.2em] text-[#A0A8B8] uppercase transition-colors hover:text-white"
              >
                {item}
              </a>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#9061FF] to-[#398BFF]"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label="RYNEX Home"
              className="inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9061FF]"
            >
              <RynexLogo />
            </a>
            <p className="mt-5 font-[family-name:var(--font-space)] text-lg font-medium text-white">
              {siteConfig.brand.footerTagline}
            </p>
            <p className="mt-2 max-w-xs text-sm text-[#A0A8B8]">
              {siteConfig.brand.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm text-[#A0A8B8] transition-colors hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#9061FF]" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-1.5 text-sm text-[#A0A8B8] transition-colors hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#398BFF]" />
                    <span>{service.shortTitle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A0A8B8]">
              {siteConfig.contact.phoneNumber && (
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phoneNumber}`}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
              )}
              {siteConfig.contact.emailConfigured && (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              {siteConfig.contact.whatsappNumber && (
                <li>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#398BFF] transition-colors hover:text-white"
                  >
                    <span>WhatsApp Chat</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Full-width Follow Us Social Bar (matching reference footer strip) */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B0F1C] px-6 py-4">
          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-[#A0A8B8] uppercase">
            Follow Us
          </span>
          <div className="flex flex-wrap gap-2.5">
            {siteConfig.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.isPlaceholder ? undefined : "_blank"}
                rel={social.isPlaceholder ? undefined : "noopener noreferrer"}
                title={
                  social.isPlaceholder
                    ? `${social.label} placeholder — configure in src/config/site.ts`
                    : social.label
                }
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#101522] px-4 py-1.5 text-xs font-medium text-[#A0A8B8] transition-colors hover:border-[#9061FF]/60 hover:text-white"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A0A8B8] sm:flex-row sm:items-center">
          <p>
            &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All
            Rights Reserved.
          </p>
          <p className="text-[#A0A8B8]/80">{siteConfig.brand.positioning}</p>
        </div>
      </div>
    </footer>
  );
}
