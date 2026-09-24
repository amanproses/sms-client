"use client";
import { useRef, useState } from "react";
import { publicPathName, REGISTRATION_STEP } from "@/utils/constants";
import RegisterYourself from "./components/registerYourself";
import RegisterOrganization from "./components/registerOrganization";
import OtpScreen from "../otpScreen/otpScreen";
import CreatePasswordForm from "../createPassword/createPassword";
import KycList from "@/commonUI/KycList";
import KycOrganizationForm from "../kyc/organization/kycOrganizationForm";
import KycIndividualForm from "../kyc/individual/kycIndividualForm";

function RegisterForm() {
  const [activeTab, setActiveTab] = useState("Organization");
  const [currentStep, setCurrentStep] = useState(REGISTRATION_STEP.PersonalDetail);
  const [userData, setUserData] = useState<any>({});

  return (
    <>
      {(currentStep === REGISTRATION_STEP.PersonalDetail || currentStep === REGISTRATION_STEP.ContactPersonDetail) && (
        <div className="auth-container overflow-y-auto">
          <div className="auth-container-content !block pt-0">
            <div className="auth-content ">
              <div>
                <img
                  src={`${publicPathName}/logoT.png`}
                  className="h-16 mx-auto md:hidden"
                />
              </div>

              {/* Tab Navigation */}
              <div className="flex mb-2 mt-4 sm:mt-0 py-0 bg-white border rounded-lg border-gray-300">
                <button
                  type="button"
                  className={`flex-1 py-3 px-1 text-sm font-medium rounded-l-lg border-0  ${
                    activeTab === "Organization" ? "activeTab rounded-r-lg" : "inactiveTab"
                  }`}
                  onClick={() => setActiveTab("Organization")}
                >
                  Register Your Organization
                </button>
                <button
                  type="button"
                  className={`flex-1 py-3 px-1 text-sm font-medium rounded-r-lg border-0 ${
                    activeTab === "Induavisual" ? "activeTab rounded-l-lg" : "inactiveTab"
                  }`}
                  onClick={() => setActiveTab("Induavisual")}
                >
                  Register Yourself
                </button>
              </div>

              {activeTab === "Induavisual" && (
                <RegisterYourself
                  setCurrentStep={setCurrentStep}
                  currentStep={currentStep}
                  setUserData={setUserData}
                  userData={userData}
                />
              )}

              {activeTab === "Organization" && (
                <>
                  <div className="">
                    <RegisterOrganization
                      setCurrentStep={setCurrentStep}
                      currentStep={currentStep}
                      setUserData={setUserData}
                      userData={userData}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {currentStep === REGISTRATION_STEP.OTPVerify && (
        <OtpScreen
          setUserData={setUserData}
          userData={userData}
          setCurrentStep={setCurrentStep}
          currentStep={currentStep}
        />
      )}

      {currentStep === REGISTRATION_STEP.CreatePassword && (
        <CreatePasswordForm
          setUserData={setUserData}
          userData={userData}
          setCurrentStep={setCurrentStep}
          currentStep={currentStep}
        />
      )}

      {currentStep === REGISTRATION_STEP.KYCProsess && activeTab === "Organization" && (
        <KycOrganizationForm
          setUserData={setUserData}
          userData={userData}
          setCurrentStep={setCurrentStep}
          currentStep={currentStep}
        />
      )}

      {currentStep === REGISTRATION_STEP.KYCProsess && activeTab === "Induavisual" && (
        <KycIndividualForm
          setUserData={setUserData}
          userData={userData}
          setCurrentStep={setCurrentStep}
          currentStep={currentStep}
        />
      )}
    </>
  );
}

export default RegisterForm;
