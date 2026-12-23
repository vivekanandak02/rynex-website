"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { TechCylinderCarousel } from "./TechCylinderCarousel";
import { ServicesSection } from "./ServicesSection";
import { PortfolioSection } from "./PortfolioSection";
import { ProcessSection } from "./ProcessSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingWhatsAppButton } from "./FloatingWhatsAppButton";

export function RynexLanding() {
  const [selectedService, setSelectedService] = useState<string>(
    "Website Development"
  );

  const handleDiscussProject = (projectName: string) => {
    if (projectName.toLowerCase().includes("review stand")) {
      setSelectedService("NFC & Google Review Solutions");
    } else {
      setSelectedService("Website Development");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#080B14] text-white">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <WhyChooseSection />
          <TechCylinderCarousel />
          <ServicesSection onSelectServiceForContact={setSelectedService} />
          <PortfolioSection onDiscussProject={handleDiscussProject} />
          <ProcessSection />
          <ContactSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </MotionConfig>
  );
}
