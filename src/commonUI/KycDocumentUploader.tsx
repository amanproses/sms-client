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
import {
  BiSolidFilePdf,
  BiSolidFileDoc,
  BiSolidFileJpg,
  BiSolidFilePng,
} from "react-icons/bi";
import CustomText from "./Text";

interface KycDocumentUploaderProps {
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

const KycDocumentUploader: React.FC<KycDocumentUploaderProps> = ({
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
  type,
}) => {
  const [selectedFileName, setSelectedFileName] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 5MB in bytes
      const MAX_FILE_SIZE = 5 * 1024 * 1024;

      if (file.size > MAX_FILE_SIZE) {
        toastAlert("error", "File size must be less than 5MB");
        // Clear the input
        e.target.value = '';
        return;
      }

      setSelectedFileName(file.name);

      if (handleUploadFile && documentType) {
        handleUploadFile(file, documentType);
      }
    }
  };
  useEffect(() => {
    setSelectedFileName(fileName || "");
  }, [fileName]);

  const formatFileName = (fileName: string) => {
    if (!fileName) return "";
    const lastDot = fileName.lastIndexOf(".");
    if (lastDot === -1) {
      return fileName.length > 10 ? `${fileName.substring(0, 10)}..` : fileName;
    }
    const name = fileName.substring(0, lastDot);
    const extension = fileName.substring(lastDot);
    const shortName = name.length > 10 ? `${name.substring(0, 8)}...` : name;
    return `${shortName}${extension}`;
  };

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
      className={`flex flex-col justify-between gap-0 py-4 rounded-lg  ${className} w-full`}
    >
      <div className="flex gap-4 items-start w-full ">
        <div
          className={`flex flex-col  px-2 py-1 lg:min-w-[130px] min-w-[130px] items-center justify-center  border ${
            selectedFileName ? "border-gray-200 bg-gray-200" : "border-dashed"
          } border-stroke-color  rounded-lg cursor-pointer  hover:border-gray-300  transition-colors`}
        >
          <div
            className="text-gray-400 text-4xl mb-2 "
            onClick={onView}
            title={selectedFileName || fileName || "No file uploaded"}
          >
            {getFileIcon(selectedFileName || fileName)}
          </div>
          {/* <p className="text-xs text-primary mb-1 italic" onClick={onView}>
            Click to view
          </p> */}

          {selectedFileName ? (
            <p
              className={`text-xs text-blue-500 font-medium italic mt-2 break-all text-center px-2   `}
              title={selectedFileName}
            >
              {formatFileName(selectedFileName)}
            </p>
          ) : (
            <p className="text-xs  italic text-blue-500 font-medium  mt-2 break-all text-centew   123r px-2">
              (file size: {fileSize})
            </p>
          )}
        </div>

        <div>
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">{title}</h3>
            <p className="text-xs text-gray-600 ">{description}</p>
          </div>
          <div className="mt-2">
            <CustomText className="text-xs text-gray-600 mb-1 italic font-light ">
              {`(Supported formats:`}{" "}
              <span className="font-semibold text-xs">PDF, JPG, PNG,JPEG</span> {`)`}
            </CustomText>
          </div>

          <div className="flex  gap-4  items-end">
            {/* {handleUploadFile && (
                <div className=" relative cursor-pointer !   max-h-12 text-sm text-primary  flex items-center justify-center py-2  border hover:bg-primary/10   border-primary  font-semibold rounded-xl  px-6">
                  Upload
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
                    className="absolute  w-full top-0 left-0  h-full opacity-100    cursor-pointer! disabled:cursor-not-allowed   max-w-full"
                    id={`document-upload-${documentType}`}
                    onChange={handleFileChange}
                    disabled={userData?.KYCStatus === "Approved"}
                  />
                  
                </div>
            )} */}

            {handleUploadFile && (
              <div className="relative">
                <input
                  type="file"
                  id={`document-upload-${documentType}`}
                  accept=".pdf,,jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  disabled={type === "admin" ? false : userData?.KYCStatus === "Approved"}
                  className="hidden"
                />

                <label
                  htmlFor={`document-upload-${documentType}`}
                  className={`max-h-12 text-sm text-primary flex items-center justify-center py-2 border hover:bg-primary/10 border-primary font-semibold rounded-xl px-6 cursor-pointer ${
                    type === "admin" ? "" : userData?.KYCStatus === "Approved"
                      ? "cursor-not-allowed opacity-50"
                      : ""
                  }`}
                >
                  Upload
                </label>
              </div>
            )}

            <CustomButton
              type="button"
              className=" mt-3 bg-primary rounded-xl text-white py-2 text-sm hover:bg-primary/90  transition-colors"
              onClick={onDownload}
              disabled={!fileName}
            >
              Download
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KycDocumentUploader;
