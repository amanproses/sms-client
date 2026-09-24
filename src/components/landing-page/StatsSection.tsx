"use client";

import React from "react";
import CustomText from "@/commonUI/Text";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUniversity,
  FaFileInvoiceDollar,
} from "react-icons/fa";

const stats = [
  {
    id: 1,
    label: "Enrolled Students",
    value: "14,850+",
    detail: "Active student profiles across K-12 and collegiate programs",
    icon: FaUserGraduate,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
  },
  {
    id: 2,
    label: "Faculty & Staff",
    value: "920+",
    detail: "Certified educators, department heads & administrative officers",
    icon: FaChalkboardTeacher,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    borderColor: "border-secondary/20",
  },
  {
    id: 3,
    label: "Unified Campuses",
    value: "6 Branches",
    detail: "Synchronized administrative records under single-pane governance",
    icon: FaUniversity,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
  },
  {
    id: 4,
    label: "Fee Collection Efficiency",
    value: "99.2%",
    detail: "Automated digital invoicing, payment gateway sync & reconciliation",
    icon: FaFileInvoiceDollar,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    borderColor: "border-secondary/20",
  },
];

const StatsSection: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50/70 border-y border-stroke-color">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-stroke-color hover:border-gray-300 shadow-xs hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-textPrimary">
                    {item.label}
                  </span>
                  <div
                    className={`w-11 h-11 rounded-xl ${item.bgColor} ${item.borderColor} border flex items-center justify-center ${item.color} group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="text-lg" />
                  </div>
                </div>

                <div className="text-3xl font-extrabold text-gray-900 tracking-tight">
                  {item.value}
                </div>

                <p className="mt-2 text-xs text-textPrimary leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
