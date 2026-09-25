"use client";

import React, { useEffect, useState } from "react";
import CustomButton from "@/commonUI/Button";
import { MdUploadFile } from "react-icons/md";
import { NODE_API_URL } from "@/utils/constants";
import api from "@/utils/api";
import { toastAlert } from "@/utils/helpers";
import { handleServerError } from "@/utils/helpers";
import { setLS } from "@/utils/helpers";
import { USER_DATA } from "@/utils/constants";
import CustomText from "./Text";
import { BiSolidFileJpg, BiSolidFilePdf, BiSolidFilePng } from "react-icons/bi";

interface DocumentViewerProps {
  title: string;
  description: string;
  fileSize?: string;
  onView?: () => void;
  onDownload?: () => void;
  className?: string;
  type?: string;
  fileName?: string;
  handleUploadFile?: (file: File, documentType: string) => void;
  documentType?: string;
  userData?: any;
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({
  title,
  description,
  fileSize = "5MB",
  onView,
  onDownload,
  className = "",
  handleUploadFile,
  documentType,
  fileName,
  userData,
}) => {
  const [selectedFileName, setSelectedFileName] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // File size validation
      if (file.size > 5 * 1024 * 1024) {
        toastAlert("error", "File size must be less than 5MB...");
        return;
      }

      setSelectedFileName(file.name);

      // Call parent handler to store the file
      if (handleUploadFile && documentType) {
        handleUploadFile(file, documentType);
      }
    }
  };
  useEffect(() => {
    setSelectedFileName(fileName || "");
  }, [fileName]);

    const getFileIcon = (fileNameParam?: string) => {
      const fname = (fileNameParam || "").toLowerCase();
      if (!fname) return <MdUploadFile />;
  
      const extension = fname.split(".").pop();
  
      switch (extension) {
        case "pdf":
          return <BiSolidFilePdf className="text-red-600" />;
       
        case "jpg":
        case "jpeg":
          return <BiSolidFileJpg className="text-green-600" />;
        case "png":
          return <BiSolidFilePng className="text-yellow-600" />;
  
        default:
          return <MdUploadFile />;
      }
    };
  

  return (
    <div
      className={`flex flex-col justify-between gap-0 p-4 rounded-lg  ${className}`}
    >
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-1">{title}</h3>
        <p className="text-xs text-gray-600 mb-4">{description}</p>
      </div>

      <div>
        <div className="flex flex-col items-center justify-center py-8 border-2 border-dashed border-stroke-color  rounded-lg cursor-pointer hover:border-primary/70 transition-colors">
          <div className="text-gray-400 text-4xl mb-2" onClick={onView}>
            {getFileIcon(selectedFileName || fileName)}
          </div>
          {selectedFileName ||  fileName ?  (  <p className="text-xs text-primary mb-1 italic" onClick={onView}>
            Click to view
          </p>): null }
         
          {handleUploadFile && (
            <>
              <div className="relative overflow-hidden bg-primary cursor-pointer text-sm text-white mb-2 px-4 py-2 font-semibold rounded-xl">
                Upload Document
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed !disabled:bg-primary/20"
                  id={`document-upload-${documentType}`}
                  onChange={handleFileChange}
                  disabled={userData?.KYCStatus === "Approved"}
                />
              </div>
              <p className="text-xs text-gray-500 italic">
                (file size: {fileSize})
              </p>
            </>
          )}
        {/* <CustomText className="text-xs text-blue-400 mb-1 italic font-light  px-3 text-center">
          {`(Supported formats:`}
          <span className="font-semibold text-xs">PDF, JPG, PNG, JPEG</span> {`)`}
        </CustomText> */}

          {selectedFileName && fileName && (
            <p className="text-xs text-green-600 mt-2 break-all text-center px-2">
              Selected: {selectedFileName}
            </p>
          )}
        </div>
        <CustomButton
          type="button"
          className="w-full mt-3 bg-primary rounded-xl text-white py-2 text-sm hover:bg-primary/90 transition-colors"
          onClick={onDownload}
          disabled={!fileName  }
        >
          Download
        </CustomButton>
      </div>
    </div>
  );
};

export default DocumentViewer;
