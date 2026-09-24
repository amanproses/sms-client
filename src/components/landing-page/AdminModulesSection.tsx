"use client";

import React, { useState } from "react";
import Link from "next/link";
import CustomText from "@/commonUI/Text";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaAward,
  FaFileInvoiceDollar,
  FaClipboardCheck,
  FaBus,
  FaBuilding,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

interface ModuleItem {
  id: string;
  category: "all" | "academics" | "finance" | "logistics" | "governance";
  title: string;
  tag: string;
  description: string;
  capabilities: string[];
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  accentBg: string;
}

const modulesData: ModuleItem[] = [
  {
    id: "sis",
    category: "academics",
    title: "Student Information System (SIS)",
    tag: "Core SIS",
    description:
      "End-to-end student lifecycle management from online entrance application to alumni registry, including full document KYC.",
    capabilities: [
      "Digital student dossier & health record archiving",
      "Class promotion & section allocation workflows",
      "Guardian contact directory & KYC verification",
    ],
    icon: FaUserGraduate,
    accentColor: "text-primary",
    accentBg: "bg-primary/10 border-primary/20",
  },
  {
    id: "faculty",
    category: "governance",
    title: "Faculty & Staff HR Governance",
    tag: "Workforce",
    description:
      "Comprehensive educator profiles, department workload allocations, biometric attendance sync, and paperless leave workflows.",
    capabilities: [
      "Departmental teaching load optimization",
      "Biometric device synchronization & punch logs",
      "Multi-tier substitute teacher dispatch",
    ],
    icon: FaChalkboardTeacher,
    accentColor: "text-secondary",
    accentBg: "bg-secondary/10 border-secondary/20",
  },
  {
    id: "timetable",
    category: "academics",
    title: "Timetable & Academic Scheduler",
    tag: "Scheduling",
    description:
      "Conflict-free automated timetable generation across classes, labs, and sports periods with instant substitute reassignment.",
    capabilities: [
      "AI-driven conflict resolution for faculty and rooms",
      "Elective subject multi-batch grouping",
      "Instant calendar publishing for parents & staff",
    ],
    icon: FaCalendarAlt,
    accentColor: "text-primary",
    accentBg: "bg-primary/10 border-primary/20",
  },
  {
    id: "exams",
    category: "academics",
    title: "Examinations & Report Cards",
    tag: "Assessments",
    description:
      "Flexible examination scheduling, question paper repository, automated GPA/grade calculation, and board-compliant transcripts.",
    capabilities: [
      "Custom grading rubrics (CBSE, ICSE, IB, Cambridge)",
      "Batch print high-security tamper-proof report cards",
      "Subject-wise academic progression analytics",
    ],
    icon: FaAward,
    accentColor: "text-secondary",
    accentBg: "bg-secondary/10 border-secondary/20",
  },
  {
    id: "finance",
    category: "finance",
    title: "Tuition Fees & Reconciliation",
    tag: "Treasury",
    description:
      "Multi-installment fee management, digital receipts, scholarship quotas, and bank reconciliation reports for bursars.",
    capabilities: [
      "Automated fee breakdown (Tuition, Lab, Transport, Sports)",
      "Integrated payment gateway auto-reconciliation",
      "Automated SMS/WhatsApp fee defaulter follow-ups",
    ],
    icon: FaFileInvoiceDollar,
    accentColor: "text-primary",
    accentBg: "bg-primary/10 border-primary/20",
  },
  {
    id: "attendance",
    category: "logistics",
    title: "Biometric Attendance & Access",
    tag: "Security",
    description:
      "RFID campus turnstiles, classroom biometric checkpoints, and instant guardian notifications for late arrivals or absences.",
    capabilities: [
      "Instant push notifications on child arrival/departure",
      "Automated monthly attendance percentage registers",
      "Emergency muster rolls with 1-click generation",
    ],
    icon: FaClipboardCheck,
    accentColor: "text-secondary",
    accentBg: "bg-secondary/10 border-secondary/20",
  },
  {
    id: "transport",
    category: "logistics",
    title: "Fleet & Bus Route GPS Dispatch",
    tag: "Fleet Ops",
    description:
      "Real-time school bus GPS tracking, student boarding manifests, geo-fencing speed alerts, and transport fee allocation.",
    capabilities: [
      "Real-time vehicle telemetry & route optimization",
      "Driver license, fitness cert & insurance alerts",
      "Student stop-by-stop passenger check-in manifests",
    ],
    icon: FaBus,
    accentColor: "text-primary",
    accentBg: "bg-primary/10 border-primary/20",
  },
  {
    id: "facilities",
    category: "governance",
    title: "Hostel, Library & Campus Assets",
    tag: "Infrastructure",
    description:
      "Manage residential hostel wings, mess meal passes, library barcode book loans, and institutional laboratory inventory.",
    capabilities: [
      "Hostel room occupancy & warden check-in logs",
      "Automated barcode library cataloging with overdue fines",
      "Fixed asset deprecation & lab maintenance schedules",
    ],
    icon: FaBuilding,
    accentColor: "text-secondary",
    accentBg: "bg-secondary/10 border-secondary/20",
  },
];

const AdminModulesSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filterTabs = [
    { id: "all", label: "All Modules" },
    { id: "academics", label: "Academics & SIS" },
    { id: "finance", label: "Finance & Fees" },
    { id: "logistics", label: "Campus Logistics" },
    { id: "governance", label: "Staff & Governance" },
  ];

  const filteredModules =
    activeFilter === "all"
      ? modulesData
      : modulesData.filter((m) => m.category === activeFilter);

  return (
    <section id="modules" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 border border-primary/20">
            Administrative Modules
          </div>
          <CustomText
            tag="h2"
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Engineered Specifically for Institutional Leadership
          </CustomText>
          <p className="mt-4 text-base sm:text-lg text-textPrimary leading-relaxed">
            Eliminate fragmented spreadsheets and third-party tools. Connect academic
            governance, staff operations, student registries, and fiscal accounting into one
            secure administrative console.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? "bg-primary text-white shadow-sm"
                    : "bg-gray-100 text-textPrimary hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredModules.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-stroke-color bg-white hover:border-gray-300 p-6 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all duration-300 group"
              >
                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${item.accentBg} border flex items-center justify-center ${item.accentColor} group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="text-xl" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                      {item.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-textPrimary leading-relaxed">
                    {item.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="mt-4 pt-4 border-t border-stroke-color space-y-2">
                    {item.capabilities.map((cap, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-[11px] text-gray-600"
                      >
                        <FaCheckCircle className="text-primary text-xs shrink-0 mt-0.5" />
                        <span className="leading-tight">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-6 pt-4 border-t border-stroke-color">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors group-hover:translate-x-0.5 transform duration-200"
                  >
                    <span>Manage in Admin Console</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AdminModulesSection;
