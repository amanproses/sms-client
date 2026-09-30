"use client";

import React from "react";

interface Option {
  label: string;
  value: string;
}

interface CustomSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: any;
  required?: any;
  error?: any;
  items: any;
  defaultLabel?: any;
  bindValue?: any;
  bindName?: any;
  leftIcon?: React.ReactNode;
  rightLabel?: string;
  onChange: (selectedItem: any) => void;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  required,
  error,
  items,
  onChange,
  defaultLabel = "Select an option",
  className = "",
  bindValue,
  bindName,
  leftIcon,
  rightLabel,
  ...props
}) => {
  return (
    <div className="w-full">
      <fieldset className="fieldset relative pb-4">
        {label && (
          <>
            {/* {required ? <span className="text-red-900">*</span> : null} */}
            <div className="flex items-center justify-between flex-wrap">
              <div className="flex gap-1">
                <legend className="fieldset-legend">
                  {label}
                  {required ? <span className="text-red-500 ml-1">*</span> : null}
                </legend>
              </div>
              {rightLabel && (
                <div className="flex items-center">
                  <legend className="fieldset-legend text-xs text-gray-400 font-normal">{rightLabel}</legend>
                </div>
              )}
            </div>
          </>
        )}
        <label className={`input w-full p-0 flex items-center overflow-hidden border focus-within:outline-none! focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all duration-200 ease-in-out rounded-[10px] ${error ? 'border-red-500' : 'border-stroke-color'} ${className}`}>
          {leftIcon && <span className="text-gray-400 ml-3 flex items-center justify-center bg-transparent z-10">{leftIcon}</span>}
          <select
            className={`select flex-1 bg-white w-full h-full outline-none! focus:outline-none! focus:ring-0! border-none focus:border-none! text-black disabled:text-black! ${leftIcon ? 'pl-2' : ''}`}
            {...props}
          onChange={onChange}
        >
          <option value="" disabled defaultValue={defaultLabel}>
            {defaultLabel}
          </option>
          {items.map((opt: any) => (
            <option
              key={opt[bindValue]}
              value={opt[bindValue]}
              className="text-black"
            >
              {opt[bindName]}
            </option>
          ))}
          </select>
        </label>
        {error ? (
          <p className="absolute bottom-0 left-0 mt-0 font-normal text-[10px] ml-0.5 text-red-500 leading-none">{error}</p>
        ) : null}
      </fieldset>
    </div>
  );
};

export default CustomSelect;
