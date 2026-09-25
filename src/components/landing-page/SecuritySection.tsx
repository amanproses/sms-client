"use client";

import React from "react";
import CustomText from "@/commonUI/Text";
import {
  FaShieldAlt,
  FaLock,
  FaUserCheck,
  FaDatabase,
  FaServer,
  FaFileContract,
} from "react-icons/fa";

const securityPillars = [
  {
    icon: FaLock,
    title: "AES-256 Data Encryption",
    description:
      "All student biometric records, financial ledgers, and academic marks are encrypted in transit via TLS 1.3 and at rest with military-grade AES-256.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: FaFileContract,
    title: "FERPA, COPPA & GDPR Compliant",
    description:
      "Engineered from the ground up to respect student data privacy laws, minor protection guidelines, and rigorous academic accreditation audits.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: FaUserCheck,
    title: "Enforced Two-Factor Authentication (2FA)",
    description:
      "Hardware token, authenticator app, and SMS OTP verification safeguard every administrative login and critical data modification.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: FaServer,
    title: "Tamper-Proof Audit Logging",
    description:
      "Every grade alteration, fee waiver, or user privilege escalation is irreversibly logged with timestamp, user ID, and IP address.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: FaDatabase,
    title: "Automated Daily Cloud Backups",
    description:
      "Multi-region geo-redundant database replication guarantees 99.99% availability and instant 1-click disaster recovery.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: FaShieldAlt,
    title: "Strict Multi-Branch Isolation",
    description:
      "Multi-campus institutions benefit from strict tenant partitioning, ensuring discrete departmental visibility and zero cross-branch leakage.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
];

const SecuritySection: React.FC = () => {
  return (
    <section id="security" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 border border-primary/20">
            Institutional Trust & Governance
          </div>
          <CustomText
            tag="h2"
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Enterprise Security for Mission-Critical Campus Data
          </CustomText>
          <p className="mt-4 text-base sm:text-lg text-textPrimary leading-relaxed">
            School administrators protect the most sensitive data in society: student records,
            guardian financial credentials, and staff payrolls. Our security architecture ensures
            uncompromising institutional integrity.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {securityPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="rounded-2xl p-7 border border-stroke-color bg-gray-50/50 hover:bg-white hover:border-gray-300 hover:shadow-md transition-all group"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${pillar.bgColor} flex items-center justify-center ${pillar.color} mb-5 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="text-xl" />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-textPrimary leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Security Assurance Banner */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-gray-900 to-slate-800 text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-2xl shrink-0">
              <FaShieldAlt />
            </div>
            <div>
              <h4 className="text-lg font-bold">
                Audited & Certified for Educational Governance
              </h4>
              <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-xl">
                Meets the highest global benchmarks for electronic records management, student
                information system integrity, and financial accounting standards.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold border border-white/20">
              SOC-2 Ready
            </span>
            <span className="px-4 py-2 rounded-xl bg-primary/20 text-primary-content text-xs font-semibold border border-primary/40">
              FERPA Compliant
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
