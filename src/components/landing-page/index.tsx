"use client";

import React from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import AdminModulesSection from "./AdminModulesSection";
import FeaturesSection from "./FeaturesSection";
import SecuritySection from "./SecuritySection";
import FaqSection from "./FaqSection";
import CtaSection from "./CtaSection";
import FooterSection from "./FooterSection";
import { publicPathName } from "@/utils/constants";

const LandingPage: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-pageBackground tec  t-gray-900 font-sans selection:bg-primary/20 selection:text-primary relative"
      style={{
        backgroundImage: `radial-gradient(circle at 85% 15%, rgba(108, 179, 64, 0.10) 0%, rgba(0, 124, 193, 0.05) 35%, transparent 70%)`,
      }}
    >
      {/* Institutional Admin Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative" suppressHydrationWarning>
        {/* Hero Section with Admin Telemetry Widget */}
        <HeroSection />

        {/* High-Impact Institutional Key Metrics */}
        <StatsSection />

        {/* Modular Administrative Capabilities (Academics, SIS, Fees, Biometrics) */}
        <AdminModulesSection />

        {/* Deep Dive: Governance, Analytics, Emergency Alerts, Data Import */}
        <FeaturesSection />

        {/* Enterprise Security, FERPA & Compliance */}
        <SecuritySection />

        {/* Administrative FAQ */}
        <FaqSection />

        {/* Admin Console Call to Action */}
        <CtaSection />
      </main>

      {/* Institutional Portal Footer */}
      <FooterSection />
    </div>
  );
};

export default LandingPage;
