"use client";

import React, { useEffect, useState } from "react";
import { IoDocumentTextOutline } from "react-icons/io5";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import { toastAlert } from "@/utils/helpers";

interface DocumentUploaderProps {
  title: string;
  description: string;
  onFileSelect: (file: File) => void;
  selectedFile?: File | null;
  error?: string;
  maxSize?: number; // in MB
  acceptedTypes?: string;
  className?: string;
  theme?: "light" | "dark";
  showFileInfo?: boolean;
  buttonText?: string;
  disabled?: boolean;
}

const DocumentUploader: React.FC<DocumentUploaderProps> = ({
  title,
  description,
  onFileSelect,
  selectedFile,
  maxSize = 5,
  acceptedTypes = ".pdf,.jpg,.jpeg,.png",
  className = "",
  theme = "light",
  showFileInfo = true,
  disabled = false,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  // const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [photoImageSrc, setPhotoImageSrc] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    if (file.size > maxSize * 1024 * 1024) {
      toastAlert("error",`File size must be less than ${maxSize}MB`);
      return;
    }

    // ✅ Create image preview if it's an image
    const reader = new FileReader();
    reader.readAsDataURL(file); // Convert to Base64 string

    reader.onload = () => {
      setPhotoImageSrc(reader.result as string); // Store Base64 in state
    };

    reader.onerror = (error) => {
      console.error("Error reading file:", error);
    };

    onFileSelect(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (disabled) return;

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const themeClasses = {
    light: {
      container: "bg-white text-gray-900",
      header: "text-gray-900",
      description: "text-gray-600",
      uploadArea: "bg-white border-gray-300",
      uploadText: "text-blue-600",
      dragText: "text-gray-600",
      sizeText: "text-gray-500",
      fileInfo: "bg-green-50 border-green-200 text-green-700",
      fileSize: "text-green-600",
    },
    dark: {
      container: "bg-black text-white",
      header: "text-blue-400",
      description: "text-gray-400",
      uploadArea: "bg-white border-gray-300",
      uploadText: "text-blue-600",
      dragText: "text-gray-600",
      sizeText: "text-gray-500",
      fileInfo: "bg-green-50 border-green-200 text-green-700",
      fileSize: "text-green-600",
    },
  };

  const currentTheme = themeClasses[theme];

  return (
    <div className={`${currentTheme.container} ${className}`}>
      {/* Header */}
      <div className="mb-8">
        <CustomText
          className={`md:auth-header font-bold  text-lg text-center text-primary `}
        >
          {title}
        </CustomText>
        <CustomText className={`text-sm text-gray-600 text-center `}>
          {description}
        </CustomText>
      </div>

      {/* Upload Area */}
      <div
        className={`${
          currentTheme.uploadArea
        } rounded-lg p-12 mb-8 border-2 border-dashed transition-all duration-300 ${
          isDragOver ? "border-blue-400 bg-blue-50" : "border-gray-300"
        } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="text-center">
          <div className="mb-6">
            <IoDocumentTextOutline className="text-6xl text-gray-400 mx-auto" />
          </div>

          <div className="mb-4">
            <span
              className={`${currentTheme.uploadText} font-medium cursor-pointer hover:underline`}
            >
              <input
                type="file"
                accept={acceptedTypes}
                onChange={handleFileChange}
                className="hidden"
                id="document-upload"
                disabled={disabled}
              />
              <label
                htmlFor="document-upload"
                className={`cursor-pointer ${
                  disabled ? "cursor-not-allowed" : ""
                }`}
              >
                Click to Upload
              </label>
            </span>
            <span className={currentTheme.dragText}> or drag and drop</span>
          </div>
          <div className="my-3">
            {selectedFile && (
              <p className="text-green-600 text-sm mt-1 break-all">
                Selected: {selectedFile.name}
              </p>
            )}
          </div>

          <p className={`${currentTheme.sizeText} italic text-xs`}>
            (Max. File size : {maxSize}MB)
          </p>
          <CustomText className="text-xs text-gray-600 mb-1 italic font-light mt-2 ">{`(Supported formats:`} <span className="font-semibold text-xs">PDF, JPG, PNG,JPEG</span> {`)`}</CustomText>

          {selectedFile && showFileInfo && (
            <div
              className={`mt-4 p-3 ${currentTheme.fileInfo} border rounded-lg`}
            >
              <p className="font-medium">Selected: {selectedFile.name}</p>
              <p className={`${currentTheme.fileSize} text-sm`}>
                Size: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>

              {/* ✅ Show image preview if it's an image */}
              {/* {photoImageSrc && (
                <div className="mt-3">
                  <img
                    src={photoImageSrc}
                    alt="Preview"
                    className="max-h-48 mx-auto rounded-lg border"
                  />
                </div>
              )} */}
            </div>
          )}

          {/* {error && (
            <p className="text-red-500 text-sm mt-2">
              {error}
            </p>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default DocumentUploader;
