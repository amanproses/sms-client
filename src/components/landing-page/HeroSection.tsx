"use client";

import React from "react";
import { useRouter } from "next/navigation";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import { publicPathName } from "@/utils/constants";
import {
  FaSignInAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaDollarSign,
  FaClipboardList,
  FaCircle,
  FaBolt,
  FaSchool,
} from "react-icons/fa";

const HeroSection: React.FC = () => {
  const router = useRouter();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="overview" className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24">
      {/* Decorative gradient blur highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-secondary/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Top Institutional Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold mb-6 shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span>Enterprise School Management Suite • Admin Only</span>
              <span className="text-gray-300">|</span>
              <span className="text-textPrimary font-medium">AY 2026–2027</span>
            </div>

            {/* Main Headline */}
            <CustomText
              tag="h1"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.15]"
            >
              Unified School Administration &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Campus Intelligence
              </span>
            </CustomText>

            {/* Subheading */}
            <p className="mt-6 text-lg sm:text-xl text-textPrimary leading-relaxed max-w-2xl font-normal">
              Empowering Principals, Academic Directors, and Administrative Boards with
              centralized oversight. Master student lifecycles, automated timetable scheduling,
              biometric attendance, fee collections, and compliance reporting in one secure platform.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <CustomButton
                onClick={() => router.push("/login")}
                className="bg-primary hover:bg-primary/90 text-white font-semibold text-base px-7 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer w-full sm:w-auto"
              >
                <FaSignInAlt className="text-sm" />
                Launch Admin Console
              </CustomButton>

              <button
                onClick={() => scrollToSection("modules")}
                className="btn btn-outline border-stroke-color text-textPrimary hover:bg-gray-100 hover:border-gray-300 font-medium text-base px-6 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              >
                Explore Modules
                <FaArrowRight className="text-xs text-primary" />
              </button>
            </div>

            {/* Key Trust Signals */}
            <div className="mt-10 pt-8 border-t border-stroke-color w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5 text-xs text-textPrimary font-medium">
                <FaCheckCircle className="text-primary text-sm shrink-0" />
                <span>FERPA & GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-textPrimary font-medium">
                <FaCheckCircle className="text-primary text-sm shrink-0" />
                <span>Multi-Campus Sync</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-textPrimary font-medium">
                <FaShieldAlt className="text-secondary text-sm shrink-0" />
                <span>256-Bit SSL Encrypted</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual with Integrated Live Telemetry */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            {/* Background glowing frame */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-3xl blur-xl opacity-60"></div>

            {/* Main Showcase Container */}
            <div className="relative w-full max-w-[440px] mx-auto">
              {/* 3D Illustration Frame */}
              <div className="relative rounded-3xl bg-white border border-stroke-color p-3 shadow-xl overflow-hidden group">
                <div className="relative w-full h-[280px] sm:h-[300px] flex items-center justify-center rounded-2xl bg-gradient-to-b from-gray-50/60 to-white overflow-hidden">
                  <img
                    src={`${publicPathName}/school_books_hero.jpg`}
                    alt="School Management System - Academic Excellence"
                    className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Floating Badge 1: Top-Left Attendance */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg border border-stroke-color flex items-center gap-2.5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                    <FaUserGraduate />
                  </div>
                  <div>
                    <div className="text-[10px] text-textPrimary font-medium leading-none">Student Attendance</div>
                    <div className="text-xs font-bold text-gray-900 flex items-center gap-1 mt-0.5">
                      96.8% <span className="text-[9px] text-green font-semibold">↑ +1.2%</span>
                    </div>
                  </div>
                </div>

                {/* Floating Badge 2: Bottom-Right Fee Realization */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg border border-stroke-color flex items-center gap-2.5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary text-xs font-bold">
                    <FaDollarSign />
                  </div>
                  <div>
                    <div className="text-[10px] text-textPrimary font-medium leading-none">Fee Collection</div>
                    <div className="text-xs font-bold text-gray-900 mt-0.5">
                      94.2% <span className="text-[9px] text-textPrimary font-normal">($1.42M)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Telemetry Control Bar underneath the visual */}
              <div className="mt-4 bg-white rounded-2xl border border-stroke-color shadow-lg p-4">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-stroke-color text-xs">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs">
                      <FaBolt />
                    </div>
                    <span>Central Campus Control Hub</span>
                  </div>
                  <span className="flex items-center gap-1 text-[11px] text-green font-semibold px-2 py-0.5 rounded-full bg-green/10 border border-green/20">
                    <FaCircle className="text-[6px] animate-pulse" /> Live Telemetry
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div className="bg-gray-50 rounded-xl p-2.5 border border-stroke-color">
                    <div className="text-[10px] text-textPrimary flex items-center gap-1">
                      <FaChalkboardTeacher className="text-primary text-[10px]" />
                      <span>Faculty On Duty</span>
                    </div>
                    <div className="text-sm font-bold text-gray-900 mt-0.5">142 / 148</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2.5 border border-stroke-color">
                    <div className="text-[10px] text-textPrimary flex items-center gap-1">
                      <FaClipboardList className="text-amber-500 text-[10px]" />
                      <span>Pending Approvals</span>
                    </div>
                    <div className="text-sm font-bold text-amber-600 mt-0.5">7 Requests</div>
                  </div>
                </div>

                <CustomButton
                  onClick={() => router.push("/login")}
                  className="w-full bg-primary hover:bg-primary/90 text-white text-xs font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-all"
                >
                  <FaSignInAlt className="text-xs" />
                  Log In to Access Admin Console
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
