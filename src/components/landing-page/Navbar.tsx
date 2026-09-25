"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import { FaSchool, FaBars, FaTimes, FaShieldAlt, FaSignInAlt } from "react-icons/fa";

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

const Navbar: React.FC<NavbarProps> = () => {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Admin Modules", href: "#modules" },
    { label: "Capabilities", href: "#features" },
    { label: "Governance & Security", href: "#security" },
    { label: "FAQ", href: "#faq" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stroke-color shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Portal Identity */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                <FaSchool className="text-xl" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <CustomText className="text-xl font-bold tracking-tight text-gray-900 group-hover:text-primary transition-colors">
                    EduAdmin
                  </CustomText>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-primary/10 text-primary border border-primary/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    Admin Portal
                  </span>
                </div>
                <span className="text-xs text-textPrimary font-medium">
                  School Management & Governance Suite
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-textPrimary hover:text-primary transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-textPrimary font-medium px-3 py-1.5 rounded-lg bg-gray-50 border border-stroke-color">
              <FaShieldAlt className="text-secondary text-xs" />
              <span className="text-gray-700">Encrypted Admin Access</span>
            </div>

            <CustomButton
              onClick={() => router.push("/login")}
              className="bg-primary hover:bg-primary/90 text-white font-medium px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-2 text-sm cursor-pointer"
            >
              <FaSignInAlt className="text-xs" />
              Admin Login
            </CustomButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <CustomButton
              onClick={() => router.push("/login")}
              className="bg-primary text-white text-xs px-3 py-1.5 rounded-lg"
            >
              Login
            </CustomButton>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-textPrimary hover:text-primary hover:bg-gray-100 transition-colors focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-stroke-color bg-white px-4 pt-2 pb-6 space-y-3 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-textPrimary hover:text-primary hover:bg-gray-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-stroke-color flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs text-textPrimary font-medium px-3 py-2 rounded-lg bg-gray-50 border border-stroke-color">
              <FaShieldAlt className="text-secondary" />
              <span>Role-Based Access Control • v2.4 Enterprise</span>
            </div>
            <CustomButton
              onClick={() => router.push("/login")}
              className="w-full bg-primary text-white py-2.5 rounded-xl justify-center flex items-center gap-2"
            >
              <FaSignInAlt />
              Sign In to Admin Console
            </CustomButton>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
