"use client";

import CustomButton from "@/commonUI/Button";
import KycList from "@/commonUI/KycList";
import CustomText from "@/commonUI/Text";
import { setCookieToken } from "@/services/cookieStorageService";
import { setLsUser } from "@/services/localStorageService";
import api from "@/utils/api";
import {
  FLAT_MENU,
  KYC_STATUS,
  MENU_PREFIX,
  NOTIFICATION_COUNT,
  TOKEN_PREFIX,
  USER_DATA,
} from "@/utils/constants";
import { handleServerError, setLS, toastAlert } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import AddressProof from "../document-verification/address-proof/addressProof";
import AuthorityLetter from "../document-verification/authority-letter/authorityLetter";
import IDProof from "../document-verification/id-proof/idProof";
import DocumentVerification from "../document-verification/registration-certificate/registrationCertificate";

const schema = yup.object().shape({
  registrationCertificate: yup
    .mixed()
    .required("Organization registration certificate is required"),
  addressProof: yup.mixed().required("Organization address proof is required"),
  idProof: yup.mixed().required("ID proof document is required"),
  authorityLetter: yup.mixed().required("Authority letter is required"),
});

function KycOrganizationForm({
  setUserData,
  userData,
  setCurrentStep,
  currentStep,
}: any) {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [KYCDoc, setKYCDoc] = useState<any>();
  const [documents, setDocuments] = useState<{
    registrationCertificate?: File;
    addressProof?: File;
    idProof?: File;
    authorityLetter?: File;
  }>({});

  const {
    handleSubmit,
    formState: { errors },
  } = useForm({
    // resolver: yupResolver(schema),
  });

  const onSubmit = async () => {
    try {
      setLoading(true);

      let payload: any = {
        id: userData.id,
        email: userData.email,
      };

      if (!documents.registrationCertificate) {
        setLoading(false);
        return toastAlert(
          "error",
          "Please upload organization registration certificate.",
        );
      }
      if (!documents.addressProof) {
        setLoading(false);
        return toastAlert("error", "Please upload organization address proof.");
      }
      if (!documents.idProof) {
        setLoading(false);
        return toastAlert("error", "Please upload ID proof document.");
      }
      if (!documents.authorityLetter) {
        setLoading(false);
        return toastAlert("error", "Please upload authority letter.");
      }

      const formData = new FormData();

      if (documents.registrationCertificate) {
        formData.append(
          "organizationRegistrationCertificate",
          documents.registrationCertificate,
        );
      }
      if (documents.addressProof) {
        formData.append("addressProof", documents.addressProof);
      }
      if (documents.idProof) {
        formData.append("IDProof", documents.idProof);
      }
      if (documents.authorityLetter) {
        formData.append("authorityLetter", documents.authorityLetter);
      }

      Object.keys(payload).forEach((key) => {
        formData.append(key, payload[key]);
      });

      // return;
      const result = await api.post("/user/upload-docs", formData);

      if (result.data.data) {
        setLoading(false);
        setLS(TOKEN_PREFIX, result.data.data.token);
        setLS(NOTIFICATION_COUNT, 0);

        setLS(USER_DATA, result.data.data.user);
        setLsUser(result.data.data);
        setCookieToken(result.data.data);
        // if (result.data.data.user?.KYCStatus === KYC_STATUS.Approved) {
        //   setLS(MENU_PREFIX, result.data.data.menu || []);
        //   setLS(FLAT_MENU, result.data.data.flatMenu || []);
        //   router.push("/browse-item");
        // } else {
        //   router.push("/profile");
        // }
        setLS(MENU_PREFIX, result.data.data.menu || []);
        setLS(FLAT_MENU, result.data.data.flatMenu || []);
        router.push("/dashboard");
      }
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  return (
    <div className="auth-container">
      {!KYCDoc ? (
        <div className="auth-container-content overflow-y-auto">
          <div className="auth-content ">
            {/* Header */}
            <div className="text-center mb-8">
              <CustomText className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                KYC PROCESS
              </CustomText>
              <CustomText className="text-gray-600 text-sm ">
                Upload your KYC documents for verification
              </CustomText>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Document Upload Sections */}
              <div className="space-y-4 mb-8">
                <KycList
                  title="Organization Registration Certificate"
                  description="Govt issued registration of incorporation"
                  selectedFile={documents.registrationCertificate}
                  error={errors.registrationCertificate?.message}
                  // onClick={() => router.push('/document-verify/registration-certificate')}
                  onClick={() => setKYCDoc("registrationCertificate")}
                  setCurrentStep={setCurrentStep}
                />

                <KycList
                  title="Organization Address"
                  description="Upload your organization address proof document"
                  selectedFile={documents.addressProof}
                  error={errors.addressProof?.message}
                  // onClick={() => router.push("/document-verify/address-proof")}
                  onClick={() => setKYCDoc("addressProof")}
                  setCurrentStep={setCurrentStep}
                />

                <KycList
                  title="ID Proof (Contact Person)"
                  description="Govt issued ID document (e.g. driving license, passport)"
                  selectedFile={documents.idProof}
                  error={errors.idProof?.message}
                  // onClick={() => router.push("/document-verify/id-proof")}
                  onClick={() => setKYCDoc("idProof")}
                  setCurrentStep={setCurrentStep}
                />

                <KycList
                  title="Authority Letter from Your Organization"
                  description="Authorizing your participation"
                  downloadLink="/sample-authority-letter.pdf"
                  selectedFile={documents.authorityLetter}
                  error={errors.authorityLetter?.message}
                  // onClick={() => router.push("/document-verify/authority-letter")}
                  onClick={() => setKYCDoc("authorityLetter")}
                  setCurrentStep={setCurrentStep}
                />
              </div>

              {/* Submit Button */}
              <CustomButton
                type="submit"
                loading={loading}
                className="w-full bg-primary text-white py-4 rounded-lg text-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Submit
              </CustomButton>
            </form>
          </div>
        </div>
      ) : (
        <>
          {KYCDoc === "registrationCertificate" ? (
            <DocumentVerification
              setCurrentStep={setCurrentStep}
              setKYCDoc={setKYCDoc}
              setDocuments={setDocuments}
              fileName={documents.registrationCertificate}
            />
          ) : KYCDoc === "addressProof" ? (
            <AddressProof
              setCurrentStep={setCurrentStep}
              setKYCDoc={setKYCDoc}
              setDocuments={setDocuments}
              fileName={documents.addressProof}
            />
          ) : KYCDoc === "idProof" ? (
            <IDProof
              setCurrentStep={setCurrentStep}
              setKYCDoc={setKYCDoc}
              setDocuments={setDocuments}
              fileName={documents.idProof}
            />
          ) : KYCDoc === "authorityLetter" ? (
            <AuthorityLetter
              setCurrentStep={setCurrentStep}
              setKYCDoc={setKYCDoc}
              setDocuments={setDocuments}
              fileName={documents.authorityLetter}
            />
          ) : null}
        </>
      )}
    </div>
  );
}

export default KycOrganizationForm;
