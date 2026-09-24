"use client";

import React from "react";
import Link from "next/link";
import { FaSchool, FaCircle, FaShieldAlt, FaPhoneAlt, FaEnvelope, FaServer } from "react-icons/fa";

const FooterSection: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 text-xs border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                <FaSchool className="text-xl" />
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight">
                  EduAdmin
                </span>
                <span className="block text-[11px] text-gray-400 font-medium">
                  School Management & Governance Suite
                </span>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed text-xs max-w-sm">
              Providing unified institutional oversight, automated academic scheduling, biometric
              attendance verification, and student lifecycle governance for top-tier schools and
              districts.
            </p>

            {/* Live System Operational Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-800 border border-gray-700 text-gray-300">
              <FaCircle className="text-green text-[8px] animate-pulse" />
              <span className="text-[11px] font-medium">All Campus Services Operational (v2.4)</span>
            </div>
          </div>

          {/* Column 1: Core Modules */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Admin Modules
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#modules" className="hover:text-primary transition-colors">
                  Student Information (SIS)
                </a>
              </li>
              <li>
                <a href="#modules" className="hover:text-primary transition-colors">
                  Faculty & Staff Workloads
                </a>
              </li>
              <li>
                <a href="#modules" className="hover:text-primary transition-colors">
                  Timetable Scheduler
                </a>
              </li>
              <li>
                <a href="#modules" className="hover:text-primary transition-colors">
                  Examinations & GPA
                </a>
              </li>
              <li>
                <a href="#modules" className="hover:text-primary transition-colors">
                  Tuition Fees & Ledgers
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Governance & Compliance */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Governance
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#security" className="hover:text-primary transition-colors">
                  Role-Based Permissions
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-primary transition-colors">
                  FERPA Compliance Guide
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-primary transition-colors">
                  Audit Logs & Forensics
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-primary transition-colors">
                  Daily Cloud Backups
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary transition-colors">
                  Administrative FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Admin Console & Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Admin Portal
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/login" className="text-primary font-semibold hover:underline">
                  Sign In to Console
                </Link>
              </li>
              <li>
                <Link href="/forgot-password" className="hover:text-primary transition-colors">
                  Password Recovery
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-primary transition-colors">
                  Request Admin Access
                </Link>
              </li>
              <li className="pt-2 text-gray-400 flex items-center gap-2">
                <FaEnvelope className="text-primary text-[10px]" />
                <span>admin-desk@eduadmin.internal</span>
              </li>
              <li className="text-gray-400 flex items-center gap-2">
                <FaPhoneAlt className="text-primary text-[10px]" />
                <span>Ext. 104 / +1 (800) 555-0199</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-gray-500">
            © 2026 EduAdmin School Management System. Designed for authorized administrative personnel only.
          </p>
          <div className="flex items-center gap-4 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <FaShieldAlt className="text-secondary" />
              Institutional Security Standard
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <FaServer className="text-primary" />
              99.98% High-Availability SLA
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
