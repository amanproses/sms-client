import React from "react";
import logoT from "../../../../public/logoT.png";
import { publicPathName } from "@/utils/constants";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaShieldAlt,
  FaChartBar,
  FaCheckCircle,
  FaUniversity,
} from "react-icons/fa";

const highlights = [
  {
    icon: FaUserGraduate,
    label: "14,850+ Students",
    sub: "Active enrollment across all campuses",
  },
  {
    icon: FaChalkboardTeacher,
    label: "920 Faculty & Staff",
    sub: "Managed through a single dashboard",
  },
  {
    icon: FaChartBar,
    label: "99.2% Fee Recovery",
    sub: "Automated digital billing & reconciliation",
  },
  {
    icon: FaShieldAlt,
    label: "FERPA & GDPR Compliant",
    sub: "AES-256 encrypted institutional data",
  },
];

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="layout relative overflow-hidden"
      data-theme="light"
    >
      {/* ─── Left Panel ─── */}
      <div
        className="flex-1 hidden md:flex flex-col justify-between p-10 xl:p-14 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #1a2e1a 0%, #1d3a2b 40%, #0e2740 100%)",
        }}
      >
        {/* Ambient glow blobs */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

        {/* Top: Logo + portal label */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            {/* <img
              src={logoT.src}
              alt="EduAdmin logo"
              className="h-12 object-contain object-left"
            /> */}
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/25 border border-primary/40 text-primary text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            School Management Portal &nbsp;•&nbsp; Admin Console
          </div>
        </div>

        {/* Middle: Illustration + headline */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-8">
          {/* Illustration frame */}
          <div className="relative w-full max-w-[340px] xl:max-w-[380px] mx-auto">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-primary/30 to-secondary/30 blur-xl opacity-60" />
            <div className="relative rounded-3xl bg-white/10 border border-white/15 p-4 backdrop-blur-sm shadow-2xl">
              <img
                src={`${publicPathName}/school_books_hero.jpg`}
                alt="Education Administration"
                className="w-full h-52 xl:h-60 object-cover  rounded-2xl"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-4 py-2 shadow-xl border border-stroke-color flex items-center gap-2.5 whitespace-nowrap">
                <FaUniversity className="text-primary text-sm" />
                <span className="text-xs font-bold text-gray-800">EduAdmin</span>
                <span className="text-[10px] text-textPrimary">Enterprise &nbsp;v2.4</span>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <h2 className="text-2xl xl:text-3xl font-extrabold text-white leading-snug">
              Unified School Administration &amp;
              <br />
              <span className="text-primary">Campus Intelligence</span>
            </h2>
            <p className="mt-3 text-sm text-gray-300 max-w-xs mx-auto leading-relaxed">
              Empowering Principals, Registrars, and Academic Directors with
              centralized governance across students, staff, and finances.
              {/* centralized governance across students, staff, and finaoush nces. */}
            </p>
          </div>
        </div>

        {/* Bottom: Stats highlights */}
        <div className="relative z-10 grid grid-cols-2 gap-3">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <div
                key={h.label}
                className="flex items-start gap-2.5 bg-white/8 border border-white/12 rounded-2xl p-3 backdrop-blur-sm hover:bg-white/12 transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-primary/25 border border-primary/30 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <Icon className="text-sm" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white leading-tight">{h.label}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5 leading-tight">{h.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── Right Panel (login form injected here) ─── */}
      <div className="flex-1 flex items-center justify-center bg-pageBackground relative">
        {/* Subtle radial glow behind form */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 60% 40%, rgba(108,179,64,0.07) 0%, rgba(0,124,193,0.04) 50%, transparent 75%)",
          }}
        />
        {children}
      </div>
    </div>
  );
}

export default MainLayout;
