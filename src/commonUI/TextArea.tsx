"use client";

import React from "react";

interface CustomTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: any;
}

const CustomTextarea: React.FC<CustomTextareaProps> = ({
  label,
  className = "",
  required,
  error,
  ...props
}) => {
  return (
    <fieldset className="fieldset relative pb-4">
      {label && (
        <div className="flex items-center justify-between flex-wrap">
          <div className="flex gap-1">
            <legend className="fieldset-legend">
              {label}
              {required ? <span className="text-red-500 ml-1">*</span> : null}
            </legend>
          </div>
        </div>
      )}
      <textarea 
        className={`textarea w-full text-black disabled:text-black! focus:outline-none! focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-200 ease-in-out rounded-[10px] ${error ? 'border-red-500 border!' : 'border-stroke-color border'} ${className}`} 
        {...props} 
      />
      {error ? (
        <p className="absolute bottom-0 left-0 mt-0 font-normal text-[10px] ml-0.5 text-red-500 leading-none">{error}</p>
      ) : null}
    </fieldset>
  );
};

export default CustomTextarea;
