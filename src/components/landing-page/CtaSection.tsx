"use client";

import React from "react";
import { useRouter } from "next/navigation";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import { FaSignInAlt, FaHeadset, FaKey, FaShieldAlt } from "react-icons/fa";

const CtaSection: React.FC = () => {
  const router = useRouter();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900 text-white p-8 sm:p-12 lg:p-16 shadow-2xl border border-gray-800">
          {/* Decorative ambient glowing accents */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-secondary/20 blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            {/* Top pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-primary-content text-xs font-semibold uppercase tracking-wider mb-6 border border-white/15">
              <FaShieldAlt className="text-primary" />
              <span>Restricted Access • Institutional Personnel Only</span>
            </div>

            <CustomText
              tag="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight"
            >
              Ready to Modernize Your Campus Administration?
            </CustomText>

            <p className="mt-5 text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Sign in with your verified institutional administrator credentials to orchestrate
              classes, staff, examinations, and fiscal accounts with unmatched precision.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <CustomButton
                onClick={() => router.push("/login")}
                className="bg-primary hover:bg-primary/90 text-white font-semibold text-base px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <FaSignInAlt />
                Sign In to Admin Portal
              </CustomButton>

              <button
                onClick={() => router.push("/forgot-password")}
                className="btn btn-outline border-white/20 text-white hover:bg-white/10 font-medium text-sm px-6 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaKey className="text-xs text-primary" />
                Recover Credentials
              </button>
            </div>

            {/* Helpdesk Notice */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-400">
              <FaHeadset className="text-primary text-sm" />
              <span>Need administrative account setup or technical support?</span>
              <span className="font-semibold text-white">
                Contact Central Campus IT Desk (Ext: 104)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
