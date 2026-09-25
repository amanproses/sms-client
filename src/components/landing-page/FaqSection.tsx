"use client";

import React, { useState } from "react";
import CustomText from "@/commonUI/Text";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: 1,
    question: "How do administrators migrate legacy student and fee records into EduAdmin?",
    answer:
      "EduAdmin provides a smart Bulk Import Wizard supporting Excel and CSV formats. Our mapping tool matches student dossiers, parent contacts, historical academic marks, and fee arrears with automatic schema validation and duplicate detection.",
  },
  {
    id: 2,
    question: "Can EduAdmin interface with our existing biometric attendance hardware?",
    answer:
      "Yes. EduAdmin integrates with standard biometric, facial recognition, and RFID gate hardware (such as ZKTeco, eSSL, Suprema, and HID) via direct API push or local sync service, updating student and faculty attendance records in real time.",
  },
  {
    id: 3,
    question: "Does the system support multi-campus school networks under one central account?",
    answer:
      "EduAdmin is built for multi-branch school networks. School boards can oversee all campuses through an Executive High-Level Dashboard while campus principals, teachers, and accountants only access their designated campus branch.",
  },
  {
    id: 4,
    question: "How is confidential financial and payroll data protected from regular staff?",
    answer:
      "Through our granular Role-Based Access Control (RBAC) engine. Teachers and academic staff have zero visibility into fee collections, ledgers, or employee compensation. Only designated Bursars and Super Admins can access financial modules.",
  },
  {
    id: 5,
    question: "What communication channels are supported for automated alerts & circulars?",
    answer:
      "EduAdmin connects directly with Tier-1 SMS gateways, WhatsApp Business API, and automated email relays. Administrators can broadcast instantaneous circulars, fee due reminders, and emergency weather closures to all guardians in minutes.",
  },
  {
    id: 6,
    question: "What happens if campus internet goes down during attendance check-ins?",
    answer:
      "Our biometric sync gateway and offline client store punch logs locally with cryptographic timestamps. As soon as network connectivity is restored, all attendance logs automatically sync to the cloud database without any data loss.",
  },
];

const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50/70 border-t border-stroke-color">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold uppercase tracking-wider mb-4 border border-secondary/20">
            Administrative FAQ
          </div>
          <CustomText
            tag="h2"
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Frequently Asked Administrative Questions
          </CustomText>
          <p className="mt-4 text-base text-textPrimary leading-relaxed">
            Essential information for School Principals, IT Directors, and Board Trustees.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-stroke-color bg-white overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/80 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <FaQuestionCircle className="text-primary text-base shrink-0" />
                    <span className="text-sm sm:text-base font-bold text-gray-900">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 shrink-0 transform transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-primary/10 text-primary" : ""
                    }`}
                  >
                    <FaChevronDown className="text-xs" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-0 border-t border-gray-100 animate-in fade-in duration-200">
                    <p className="text-xs sm:text-sm text-textPrimary leading-relaxed mt-4">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
