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
    <fieldset className="fieldset">
      {label && (
        <>
          <div className="flex">
            <legend className="fieldset-legend">{label}</legend>
            {required ? <span className="text-red-900 mt-1">*</span> : null}
          </div>
        </>
      )}
      <textarea className={`textarea border-border rounded-lg ${className}`} {...props} />
      {error ? (
        <p className="mt-0 font-normal text-xs ml-0 text-red-900">{error}</p>
      ) : null}
    </fieldset>
  );
};

export default CustomTextarea;
