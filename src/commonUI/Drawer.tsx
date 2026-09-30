"use client";

import React, { useEffect } from "react";
import { RxCross2 } from "react-icons/rx";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subTitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string;
}

const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  subTitle,
  children,
  footer,
  width = "w-full sm:w-[450px] md:w-[500px]",
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      <div
        className={`fixed top-0 right-0 h-full bg-base-100 z-50 flex flex-col shadow-2xl transition-transform duration-300 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } ${width}`}
      >
        <div className="bg-primary text-primary-content p-6 shrink-0 relative flex flex-col justify-center min-h-[100px]">
          {subTitle && (
            <span className="opacity-80 text-[10px] font-bold tracking-widest uppercase mb-1">
              {subTitle}
            </span>
          )}
          <h2 className="text-2xl font-bold">{title}</h2>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-white cursor-pointer"
          >
            <RxCross2 className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-white">
          {children}
        </div>

        {footer && (
          <div className="shrink-0 border-t border-gray-100 p-6 bg-white">
            {footer}
          </div>
        )}
      </div>
    </>
  );
};

export default Drawer;
