"use client";

import React from "react";

interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  optionalData?: any;
  error?: any;
  icon?: any;
  leftIcon?: any;
  rightLabel?: any;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  optionalData,
  className = "",
  required,
  error,
  icon,
  leftIcon,
  rightLabel,
  ...props
}) => {
  return (
    // <div className="">
      <fieldset className="fieldset flex-1 relative pb-4">
        {label && (
          <>
            <div className="flex items-center justify-between flex-wrap ">
              <div className="flex gap-1">
                <legend className="fieldset-legend">
                  {label}
                  {required ? <span className="text-red-500 ml-1">*</span> : null}
                </legend>
              </div>
              <div className="flex items-center">
                {optionalData && <legend className="fieldset-legend italic text-sm font-medium">({optionalData})</legend>}
                {rightLabel && <legend className="fieldset-legend text-xs text-gray-400 font-normal">{rightLabel}</legend>}
              </div>
            </div>
          </>
        )}
        {props.type == "file" ? (
          <input type="file" className="file-input w-full  rounded-lg" {...props} />
        ) : (
          <label className={`input w-full focus-within:outline-none! focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all duration-200 ease-in-out rounded-[10px] ${error ? 'border-red-500 border!' : 'border-stroke-color'} ${className}`}>
            {leftIcon && <span className="text-gray-400 mr-2! flex items-center justify-center">{leftIcon}</span>}
            <input
              className={`grow h-8 outline-none! focus:outline-none! focus:ring-0! border-none focus:border-none! autofill:bg-white! disabled:text-black font-normal shadow-[inset_1000px_0px_0px_rgba(255,255,255,1)] disabled:shadow-[inset_1000px_0px_0px_#f8f8f8]`}
              {...props}
            />
            {icon && <span className="text-black ml-2! cursor-pointer">{icon}</span>}
          </label>
        )}

        {error ? (
          <p className="absolute bottom-0 left-0 mt-0 font-normal text-[10px] ml-0.5 text-red-500 leading-none">{error}</p>
        ) : null}
      </fieldset>
    // </div>
  );
};

export default CustomInput;
