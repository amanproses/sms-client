"use client";

import React, { useMemo, useEffect } from "react";
import dynamic from "next/dynamic";

// Import React 19 polyfill
import "@/utils/react19-polyfill";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => <div className="h-[200px] bg-gray-100 animate-pulse rounded-lg flex items-center justify-center text-gray-500">Loading editor...</div>
});

import "react-quill/dist/quill.snow.css";

interface CustomReactQuillProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  required?: boolean;
  error?: any;
  className?: string;
  readOnly?: boolean;
  height?: string;
  maxHeight?: string;
}

const CustomReactQuill: React.FC<CustomReactQuillProps> = ({
  value = "",
  onChange,
  placeholder = "Enter text...",
  label,
  required = false,
  error,
  className = "",
  readOnly = false,
  height = "200px",
  maxHeight = "400px",
}) => {
  // Quill modules configuration
  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ indent: "-1" }, { indent: "+1" }],
        [{ align: [] }],
        ["link"],
        ["clean"],
      ],
    }),
    []
  );

  // Quill formats configuration
  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "indent",
    "align",
    "link",
  ];

  const handleChange = (content: string) => {
    if (onChange) {
      onChange(content);
    }
  };

  // Handle paste events to prevent UI breaking
  const handlePaste = (event: any) => {
    // Allow default paste behavior but ensure content wrapping
    setTimeout(() => {
      const editor = event.target?.closest('.ql-editor');
      if (editor) {
        // Force reflow to ensure proper wrapping
        editor.style.display = 'none';
        editor.offsetHeight; // Trigger reflow
        editor.style.display = '';
      }
    }, 0);
  };

  // Use useEffect to attach paste listener when component mounts
  useEffect(() => {
    // Add a small delay to ensure ReactQuill is fully mounted
    const timer = setTimeout(() => {
      const quillEditor = document.querySelector('.ql-editor');
      if (quillEditor) {
        quillEditor.addEventListener('paste', handlePaste);
      }
    }, 100);

    // Cleanup function
    return () => {
      clearTimeout(timer);
      const quillEditor = document.querySelector('.ql-editor');
      if (quillEditor) {
        quillEditor.removeEventListener('paste', handlePaste);
      }
    };
  }, []);

  return (
    <fieldset className="fieldset">
      {label && (
        <div className="flex">
          <legend className="fieldset-legend">{label}</legend>
          {required && <span className="text-red-900 mt-1">*</span>}
        </div>
      )}
      <div
        className={`rich-text-editor-wrapper ${className}`}
        style={{
          height: height,
          maxHeight: maxHeight,
          maxWidth: "100%",
          overflow: "hidden",
        }}
      >
        <ReactQuill
          value={value}
          onChange={handleChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          readOnly={readOnly}
          style={{
            height: "100%",
            maxWidth: "100%",
          }}
          theme="snow"
        />
      </div>
      {error && (
        <p className="mt-0 font-normal text-xs ml-0 text-red-900">{error}</p>
      )}
    </fieldset>
  );
};

export default CustomReactQuill;
