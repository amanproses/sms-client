"use client";

import React from "react";
import { FaFileAlt, FaChevronRight } from "react-icons/fa";
import { IoDocumentTextOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { REGISTRATION_STEP } from "@/utils/constants";

interface KycListProps {
  title: string;
  description: string;
  downloadLink?: string;
  selectedFile?: File;
  error?: any;
  onClick?: () => void;
  setCurrentStep?: any;
}

const KycList: React.FC<KycListProps> = ({
  title,
  description,
  downloadLink,
  selectedFile,
  error,
  onClick,
  setCurrentStep,
}) => {
  const Router = useRouter();

  const handleNavigation = () => {
    setCurrentStep(REGISTRATION_STEP.KYCProsess);
    // Router.push('/document-verify/registration-certificate');
  };

  return (
    <div className="bg-white border border-stroke-color rounded-lg p-4 mb-4 cursor-pointer " onClick={onClick}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12  rounded-lg flex items-center justify-center">
            <IoDocumentTextOutline  className="text-gray-600  text-2xl" />
          </div>
          <div className="flex-1">
            <h3  className="text-md  font-semibold text-primary mb-1" >{title}</h3>
            <p className="text-gray-600 text-sm">
              {description}
              {/* {downloadLink && (
                <span className="block">
                  <a href={downloadLink} className="text-primary underline">
                    Download Sample Format PDF
                  </a>
                </span>
              )} */}
            </p>
            {selectedFile && (
              <p className="text-green-600 text-sm mt-1 text-wrap break-all">
                Selected: {selectedFile.name}
              </p>
            )}
            {/* {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>
            )} */}
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-accent p-1 ml-1 rounded-full">
         
          <label
            htmlFor={`file-${title.replace(/\s+/g, '-').toLowerCase()}`}
            className="cursor-pointer"
            onClick={handleNavigation}
          >
            <FaChevronRight className="text-black text-sm" />
          </label>
        </div>
      </div>
    </div>
  );
};

export default KycList;
