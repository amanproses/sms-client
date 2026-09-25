"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import DocumentUploader from "@/commonUI/DocumentUploader";
import CustomBackButton from "@/commonUI/BackButton";
import { useRouter } from "next/navigation";
import { REGISTRATION_STEP } from "@/utils/constants";
import { toastAlert } from "@/utils/helpers";

const schema = yup.object().shape({
  document: yup.mixed().required("Document is required"),
});

function IDProof({ setCurrentStep, setKYCDoc, setDocuments, fileName }: any) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const {
    handleSubmit,
    formState: { errors },
    setValue,
    trigger,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    setSelectedFile(fileName);
  }, [fileName]);

  const handleFileSelect = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      // 5MB limit
      toastAlert("error",`File size must be less than 5MB`);
      return;
    }
    setSelectedFile(file);
    setDocuments((prev: any) => ({ ...prev, idProof: file }));
    setValue("document", file);
    trigger("document");
  };

  const onSubmit = async () => {
    setCurrentStep(REGISTRATION_STEP.KYCProsess);
    setKYCDoc(null);
  };

  return (
    <div className="auth-container-content">
      <div className="auth-content md:px-4">
        {/* Header */}
        {/* <div className="mb-8">
                <CustomText className={`md:auth-header font-bold  text-lg text-center text-primary `}>
                  Organization Registration Certificate
                </CustomText>
                <CustomText className={`text-sm text-gray-600 text-center `}>
                 Govt issued registration of incorporation
                </CustomText>
              </div> */}

        <form onSubmit={handleSubmit(onSubmit)}>
          <DocumentUploader
            title="ID Proof (Contact Person)"
            description=" Govt issued ID document (e.g. driving license, passport)"
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
            error={errors.document?.message}
            theme="light"
            maxSize={5}
            showFileInfo={false}
            disabled={loading}
          />

          {/* Verify Button */}
          <CustomButton
            type="submit"
            loading={loading}
            className="w-full bg-primary text-white py-4 rounded-lg text-lg font-medium hover:bg-primary/90 transition-colors"
            disabled={!selectedFile}
          >
            Verify
          </CustomButton>

          <div className="flex justify-start mt-5">
            <CustomBackButton
              onClick={() => {
                setCurrentStep(REGISTRATION_STEP.KYCProsess), setKYCDoc(null);
              }}
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default IDProof;
