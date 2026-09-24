"use client";

import React, { useEffect, useMemo } from "react";
import CustomButton from "@/commonUI/Button";
import DocumentViewer from "@/commonUI/DocumentViewer";
import CustomText from "@/commonUI/Text";
import * as yup from "yup";
import { NODE_API_URL, USER_DATA } from "@/utils/constants";
import api from "@/utils/api";
import { handleServerError, setLS, toastAlert } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CustomInput from "@/commonUI/Input";
import KycDocumentUploader from "@/commonUI/KycDocumentUploader";

const KycDocumentsSchema = yup.object({
  KYCStatus: yup.string().trim().optional(),
  reason: yup.string().trim().optional(),
});

function KycDocuments({ userData, isOrganization, getUserData }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [documents, setDocuments] = useState<any>({});

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(KycDocumentsSchema),
    defaultValues: useMemo(
      () => ({
        KYCStatus: userData?.KYCStatus || "",
        reason: userData?.reason || "",
      }),
      [userData]
    ),
  });

  useEffect(() => {
    setValue("KYCStatus", userData?.KYCStatus || "");
    setValue("reason", userData?.reason || "");
  }, [userData]);

  const getDocumentPath = (documentType: string): string | null => {
    switch (documentType) {
      case "registrationCertificate":
        return userData?.organizationRegistrationCertificate;
      case "organizationAddress":
        return userData?.addressProof;
      case "idProof":
        return userData?.IDProof;
      case "authorityLetter":
        return userData?.authorityLetter;
      default:
        return null;
    }
  };

  const handleDocumentUpload = (file: File, documentType: string) => {
    setDocuments((prev: any) => ({ ...prev, [documentType]: file }));
  };

  const handleSubmitDocuments = async (data: any) => {
    try {
      setLoading(true);

      // Check if any documents are selected for upload
      if (Object.keys(documents).length === 0) {
        setLoading(false);
        return toastAlert(
          "error",
          "Please select atleast one document to update."
        );
      }

      const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/jpg",
        "image/png",
        // "application/msword",
        // "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      for (const [docType, file] of Object.entries(documents)) {
        if (file && file instanceof File) {
          const fileExtension = file.name
            .toLowerCase()
            .substring(file.name.lastIndexOf("."));
          const allowedExtensions = [
            ".pdf",
            ".jpg",
            ".jpeg",
            ".png",
            ".JPEG",
            ".JPG",
            ".PNG",
            // ".doc",
            // ".docx",
          ];

          if (
            !allowedTypes.includes(file.type) &&
            !allowedExtensions.includes(fileExtension)
          ) {
            setLoading(false);
            return toastAlert(
              "error",
              `Invalid file type. Only PDF and Image files are allowed`
            );
          }

          if (file.size > 5 * 1024 * 1024) {
            setLoading(false);
            return toastAlert(
              "error",
              `File size for ${docType} must be less than 5MB`
            );
          }
        }
      }

      let payload: any = {
        id: userData.id,
        email: userData.email,
      };

      const formData = new FormData();

      Object.keys(documents).forEach((docType) => {
        const file = documents[docType];
        if (file) {
          const fieldMapping: { [key: string]: string } = {
            registrationCertificate: "organizationRegistrationCertificate",
            organizationAddress: "addressProof",
            addressProof: "addressProof",
            idProof: "IDProof",
            authorityLetter: "authorityLetter",
          };
          const fieldName = fieldMapping[docType] || docType;
          formData.append(fieldName, file);
        }
      });

      Object.keys(payload).forEach((key) => {
        formData.append(key, payload[key]);
      });

      const userId = userData.id;
      const result = await api.put(`/user/updateUser/${userId}`, formData);

      if (result.data.data) {
        setLoading(false);
        toastAlert("success", "Kyc  documents updated successfully!");
        getUserData();
        if (result.data.data.user) {
          setLS(USER_DATA, result.data.data.user);
        }
        setDocuments({});
      } else {
        setLoading(false);
        toastAlert("error", "Failed to update Kyc documents");
      }
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  const handleDocumentView = (documentType: string) => {
    const documentPath = getDocumentPath(documentType);
    if (documentPath) {
      const Url = `${NODE_API_URL}/static/docsImage/${documentPath}`;
      window.open(Url, "_blank");
    } else {
      toastAlert("error", "Document not found");
    }
  };

  const handleDocumentDownload = async (documentType: string) => {
    const documentPath = getDocumentPath(documentType);
    if (documentPath) {
      try {
        const fullUrl = `${NODE_API_URL}/static/docsImage/${documentPath}`;

        const response = await fetch(fullUrl);
        if (!response.ok) {
          throw new Error("Failed to fetch document");
        }

        const blob = await response.blob();

        // Create download link
        const link = document.createElement("a");
        const url = window.URL.createObjectURL(blob);
        link.href = url;

        // Extract filename from path or use a default name
        const filename = documentPath.split("/").pop() || `${documentType}.pdf`;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Clean up the blob URL
        window.URL.revokeObjectURL(url);

        toastAlert("success", "Document downloaded successfully");
      } catch (error) {
        toastAlert("error", "Failed to download document");
      }
    } else {
      toastAlert("error", "Document not found");
    }
  };


  return (
    <div className=" lg:w-[35%]">
      {/* <form onSubmit={handleSubmit(handleSubmitDocuments)}> */}
        <div className=" border-gray-200">
          <div className="">
            <div className="min-w-[20%]">
              <CustomText className="text-lg font-semibold text-gray-800 mb-6">
                KYC Documents
              </CustomText>
            </div>
            <div>


              <div className="">
                {/* <CustomInput
                  label="KYC Status"
                  value={userData?.KYCStatus}
                  disabled={true}
                /> */}
                {(userData?.KYCStatus === "Rejected" || userData?.KYCStatus === "Needs Action") && (
                   <div className="md:col-span-2">
                  <CustomInput
                    label="Reason"
                    // placeholder="The documents that are uploaded are not correct"
                    {...register("reason")}
                    value={watch("reason")}
                    error={errors.reason?.message}
                    // required
                    disabled={true}
                  />
                </div>
                )}
               
              </div>
              <div className="">
                {isOrganization && (
                  <KycDocumentUploader  
                    title="Organization Registration Certificate"
                    description="Govt issued registration of incorporation"
                    fileSize="5MB"
                    onView={() => handleDocumentView("registrationCertificate")}
                    onDownload={() =>
                      handleDocumentDownload("registrationCertificate")
                    }
                    className=""
                    type="profile"
                    fileName={userData?.organizationRegistrationCertificate}
                    documentType="registrationCertificate"
                    userData={userData}
                    handleUploadFile={handleDocumentUpload}
                  />
                )}
                <KycDocumentUploader  
                  title={`${
                    isOrganization ? "Organization Address" : "Address Proof"
                  }`}
                  description={`${
                    isOrganization
                      ? "Upload your organization address proof document"
                      : "Upload your address proof document"
                  }`}
                  fileSize="5MB"
                  onView={() => handleDocumentView("organizationAddress")}
                  onDownload={() =>
                    handleDocumentDownload("organizationAddress")
                  }
                  className=""
                  type="profile"
                  fileName={userData?.addressProof}
                  documentType="organizationAddress"
                  userData={userData}
                  handleUploadFile={handleDocumentUpload}
                />
                <KycDocumentUploader  
                  title={`${
                    isOrganization
                      ? "ID Proof (Contact Person)"
                      : "ID Proof (Contact Person)"
                  }`}
                  description={`${
                    isOrganization
                      ? "Govt issued ID document (e.g. driving license, passport)"
                      : "Govt issued ID document (e.g. driving license, passport)"
                  }`}
                  fileSize="5MB"
                  onView={() => handleDocumentView("idProof")}
                  onDownload={() => handleDocumentDownload("idProof")}
                  className=""
                  type="profile"
                  fileName={userData?.IDProof}
                  documentType="idProof"
                  userData={userData}
                  handleUploadFile={handleDocumentUpload}
                />
                <KycDocumentUploader  
                  title={`${
                    isOrganization
                      ? "Authority Letter from Your Organization"
                      : "Membership Card/Reference Letter"
                  }`}
                  description={`${
                    isOrganization
                      ? "Authorizing your participation"
                      : "upload Valid ID/letter with your name, ID number and  name of organization registered with national authority"
                  }`}
                  fileSize="5MB"
                  onView={() => handleDocumentView("authorityLetter")}
                  onDownload={() => handleDocumentDownload("authorityLetter")}
                  className=""
                  type="profile"
                  fileName={userData?.authorityLetter}
                  documentType="authorityLetter"
                  userData={userData}
                  handleUploadFile={handleDocumentUpload}
                />
              </div>
            </div>
          </div>
          {/* Update Button for KYC */}
          {watch("KYCStatus") !== "Approved" && (
            <div className="flex justify-end my-4">
              <CustomButton
                type="submit"
                loading={loading}
                className="bg-primary text-white px-8 py-2 rounded-lg hover:bg-primary/90"
                onClick={handleSubmitDocuments}
              >
                Update
              </CustomButton>
            </div>
          )}
        </div>
      {/* </form> */}
    </div>
  );
}

export default KycDocuments;
