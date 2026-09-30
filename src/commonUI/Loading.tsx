"use client";

import Logo from "@/components/mainLayout/Logo";
import { publicPathName } from "@/utils/constants";
import React from "react";
import { IoSchoolOutline } from "react-icons/io5";

function CustomLoading() {
  return (
    <div className="p-6 rounded-2xl bg-white/10 flex flex-col items-center gap-4">
      <div className="relative h-32 w-32 flex items-center justify-center">
        {/* orbiting graduation cap */}
        <IoSchoolOutline className="absolute -top-1 text-primary text-2xl drop-shadow-sm animate-[capFloat_2.4s_ease-in-out_infinite]" />

        {/* sparkles */}
        <span className="absolute top-2 left-3 w-1 h-1 rounded-full bg-primary/80 animate-[sparkle_1.8s_ease-in-out_infinite]" />
        <span className="absolute top-5 right-4 w-1.5 h-1.5 rounded-full bg-primary/60 animate-[sparkle_1.8s_ease-in-out_infinite_0.4s]" />
        <span className="absolute bottom-8 left-6 w-1 h-1 rounded-full bg-primary/70 animate-[sparkle_1.8s_ease-in-out_infinite_0.8s]" />

        {/* open book */}
        <svg viewBox="0 0 120 84" className="w-28 h-24 mt-3">
          {/* left page */}
          <path d="M58 14 L8 22 V66 L58 58 Z" fill="#fdfaf3" stroke="#d8cdb2" strokeWidth="1.5" />
          {/* right page (static base) */}
          <path d="M62 14 L112 22 V66 L62 58 Z" fill="#fdfaf3" stroke="#d8cdb2" strokeWidth="1.5" />
          {/* spine */}
          <path d="M58 14 Q60 12 62 14 L62 58 Q60 60 58 58 Z" fill="#e8dfc7" />

          {/* text lines on left page */}
          <line x1="16" y1="32" x2="48" y2="28" stroke="#c9bfa2" strokeWidth="1.5" />
          <line x1="16" y1="40" x2="48" y2="36" stroke="#c9bfa2" strokeWidth="1.5" />
          <line x1="16" y1="48" x2="46" y2="44" stroke="#c9bfa2" strokeWidth="1.5" />

          {/* pencil "writing" a line on the right page */}
          <path
            d="M70 30 L102 26"
            stroke="#2b6cb0"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="34"
            strokeDashoffset="34"
            className="animate-[writeLine_1.6s_ease-in-out_infinite]"
          />
          <path
            d="M70 40 L96 37"
            stroke="#2b6cb0"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="28"
            strokeDashoffset="28"
            className="animate-[writeLine_1.6s_ease-in-out_infinite_0.3s]"
          />

          {/* flipping right page overlay */}
          <g className="origin-[62px_36px] animate-[pageFlip_2.2s_ease-in-out_infinite]">
            <path d="M62 14 L108 21 V57 L62 58 Z" fill="#fffef9" stroke="#eae0c4" strokeWidth="1" />
          </g>
        </svg>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-sm text-white/70 tracking-wide">Loading</span>
        <span className="flex gap-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
        </span>
      </div>

      <style jsx>{`
        @keyframes capFloat {
          0%, 100% { transform: translateY(0) rotate(-4deg); }
          50% { transform: translateY(-6px) rotate(4deg); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0.4); }
          50% { opacity: 1; transform: scale(1); }
        }
        @keyframes pageFlip {
          0%, 55%, 100% { transform: rotateY(0deg); opacity: 0; }
          20% { opacity: 1; }
          35% { transform: rotateY(-150deg); opacity: 1; }
          45% { opacity: 0; }
        }
        @keyframes writeLine {
          0%, 15% { stroke-dashoffset: var(--dash, 34); }
          55%, 80% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default CustomLoading;