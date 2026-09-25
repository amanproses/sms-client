"use client";

import React, { useState } from "react";
import CustomText from "@/commonUI/Text";
import {
  FaUserShield,
  FaChartPie,
  FaBullhorn,
  FaFileExcel,
  FaCheck,
  FaLock,
  FaKey,
  FaBell,
  FaCloudDownloadAlt,
} from "react-icons/fa";

interface FeatureDetail {
  id: string;
  tabLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  badge: string;
  description: string;
  bulletPoints: string[];
  mockupData: {
    heading: string;
    items: { label: string; value: string; status?: string }[];
    footerNote: string;
  };
}

const featuresList: FeatureDetail[] = [
  {
    id: "rbac",
    tabLabel: "Role-Based Governance",
    icon: FaUserShield,
    title: "Granular Role-Based Permissions & Separation of Duties",
    badge: "Security & Control",
    description:
      "Ensure administrative compliance with strict hierarchical access. Prevent unauthorized changes to grades, financial ledgers, or confidential student medical records.",
    bulletPoints: [
      "Custom role definitions (Super Admin, Principal, Bursar, Exam Officer, Transport Head)",
      "Read/Write/Approve multi-tier sign-off workflows for critical actions",
      "Tamper-proof administrative audit logs with IP & timestamp tracking",
    ],
    mockupData: {
      heading: "Active Role Hierarchy Matrix",
      items: [
        { label: "Super Admin", value: "Full System Configuration & User Provisioning", status: "Level 1" },
        { label: "Principal / Dean", value: "Academic Sign-Off & Institutional Analytics", status: "Level 2" },
        { label: "Bursar / Accountant", value: "Tuition Billing, Payroll & Bank Reconciliation", status: "Level 3" },
        { label: "Exam Controller", value: "Grade Book Locking & Transcript Generation", status: "Level 3" },
      ],
      footerNote: "2FA Required for all Level 1 & Level 2 Administrative actions.",
    },
  },
  {
    id: "analytics",
    tabLabel: "Institutional Analytics",
    icon: FaChartPie,
    title: "Real-Time Telemetry & Accreditation-Ready Reporting",
    badge: "Decision Support",
    description:
      "Transform raw academic records into actionable intelligence. Monitor enrollment retention curves, teacher workloads, and fee arrears with automated visual dashboards.",
    bulletPoints: [
      "One-click report generation for CBSE, ICSE, IB, and State Accreditation inspections",
      "Term-over-term student academic progression tracking and at-risk early warnings",
      "Fiscal cash-flow forecasting and department budget utilization audits",
    ],
    mockupData: {
      heading: "Campus Executive Summary (Q3)",
      items: [
        { label: "Student Retention Rate", value: "98.4%", status: "+1.8% YoY" },
        { label: "Faculty-to-Student Ratio", value: "1 : 16.2", status: "Optimal" },
        { label: "Avg. Exam Performance", value: "84.6% Distinction", status: "High" },
        { label: "Fee Realization Rate", value: "99.1% Collected", status: "On Track" },
      ],
      footerNote: "Report auto-generated and digitally signed for Board Meeting.",
    },
  },
  {
    id: "broadcast",
    tabLabel: "Emergency & Alerts",
    icon: FaBullhorn,
    title: "Unified Notification Dispatch & Emergency Broadcast",
    badge: "Communication",
    description:
      "Reach 15,000+ stakeholders in seconds. Dispatch urgent weather closures, exam circulars, and fee reminders via multi-channel SMS, WhatsApp, and App Push.",
    bulletPoints: [
      "Targeted audience segmentation (By Grade, Section, Bus Route, or Staff Wing)",
      "Automated attendance trigger: alerts parents immediately if student is absent",
      "High-priority emergency broadcast channel with delivery receipt verification",
    ],
    mockupData: {
      heading: "Omni-Channel Dispatch Queue",
      items: [
        { label: "Severe Weather Closure", value: "14,850 SMS & WhatsApp Dispatched", status: "100% Sent" },
        { label: "Term-2 Exam Schedule", value: "Broadcast to Grade 9–12 Guardians", status: "Delivered" },
        { label: "Fee Due Reminders", value: "Automated batch alert for Quarter 3", status: "Scheduled" },
      ],
      footerNote: "Encrypted delivery through Tier-1 Telecom Gateways.",
    },
  },
  {
    id: "data",
    tabLabel: "Data Migration",
    icon: FaFileExcel,
    title: "Zero-Downtime Data Migration & Bulk Excel Sync",
    badge: "Interoperability",
    description:
      "Transition seamlessly from legacy school software or messy spreadsheets. Smart schema validation parses thousands of student and staff records in minutes.",
    bulletPoints: [
      "Bulk upload rosters, exam marks, and historical fee ledgers via CSV/Excel",
      "Automated duplication detection and data sanitization assistant",
      "Scheduled automated cloud database snapshots with 1-click restore",
    ],
    mockupData: {
      heading: "Bulk Data Import Assistant",
      items: [
        { label: "Student Enrollment Roster", value: "1,240 records validated", status: "0 Errors" },
        { label: "Historical Grade Records", value: "AY 2024–2025 Archives", status: "Completed" },
        { label: "Biometric ID Mapping", value: "148 Faculty Cards Synced", status: "Active" },
      ],
      footerNote: "Automated SHA-256 integrity checksum verified for all imports.",
    },
  },
];

const FeaturesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("rbac");
  const currentFeature = featuresList.find((f) => f.id === activeTab) || featuresList[0];

  return (
    <section id="features" className="py-20 bg-gray-50/60 border-t border-stroke-color">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold uppercase tracking-wider mb-4 border border-secondary/20">
            Administrative Capabilities
          </div>
          <CustomText
            tag="h2"
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Built for Control, Security & Compliance
          </CustomText>
          <p className="mt-4 text-base sm:text-lg text-textPrimary leading-relaxed">
            Discover why modern academic boards rely on EduAdmin to run high-performing,
            compliant, and technologically resilient campuses.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {featuresList.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-white text-primary border-primary shadow-sm ring-2 ring-primary/10"
                    : "bg-white/80 text-textPrimary border-stroke-color hover:bg-white hover:border-gray-300"
                }`}
              >
                <Icon className={`text-base ${isActive ? "text-primary" : "text-gray-400"}`} />
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Feature Detail Showcase Card */}
        <div className="bg-white rounded-3xl border border-stroke-color shadow-lg p-6 sm:p-10 lg:p-12 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="inline-block px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-4">
                {currentFeature.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                {currentFeature.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-textPrimary leading-relaxed">
                {currentFeature.description}
              </p>

              <div className="mt-6 space-y-3.5 w-full">
                {currentFeature.bulletPoints.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center text-primary shrink-0 mt-0.5">
                      <FaCheck className="text-[10px]" />
                    </div>
                    <span className="text-xs sm:text-sm text-gray-700 font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Mockup Display */}
            <div className="lg:col-span-5 w-full">
              <div className="rounded-2xl border border-stroke-color bg-slate-900 text-white p-6 shadow-xl">
                {/* Mockup Title bar */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {currentFeature.mockupData.heading}
                  </span>
                </div>

                {/* Mockup Content Items */}
                <div className="space-y-3">
                  {currentFeature.mockupData.items.map((row, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-semibold text-slate-200">{row.label}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{row.value}</div>
                      </div>
                      {row.status && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                          {row.status}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Mockup Footer */}
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                  <FaLock className="text-primary text-[10px]" />
                  <span>{currentFeature.mockupData.footerNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
