"use client";
import { useState } from "react";
import { publicPathName, REGISTRATION_STEP } from "@/utils/constants";
import RegisterYourself from "./components/registerYourself";
import OtpScreen from "../otpScreen/otpScreen";
import CreatePasswordForm from "../createPassword/createPassword";
import Stepper from "@/commonUI/Stepper";

function RegisterForm() {
  const [activeTab, setActiveTab] = useState("Organization");
  const [currentStep, setCurrentStep] = useState(
    REGISTRATION_STEP.PersonalDetail,
  );
  const [userData, setUserData] = useState<any>({});

  const stepperSteps = [
    { label: "Details" },
    { label: "Verification" },
    { label: "Password" }
  ];

  const getActiveStep = () => {
    if (currentStep === REGISTRATION_STEP.PersonalDetail || currentStep === REGISTRATION_STEP.ContactPersonDetail) return 1;
    if (currentStep === REGISTRATION_STEP.OTPVerify) return 2;
    if (currentStep === REGISTRATION_STEP.CreatePassword) return 3;
    return 1;
  };

  const handleStepClick = (stepIndex: number) => {
    if (stepIndex === 1) setCurrentStep(REGISTRATION_STEP.PersonalDetail);
    if (stepIndex === 2) setCurrentStep(REGISTRATION_STEP.OTPVerify);
    if (stepIndex === 3) setCurrentStep(REGISTRATION_STEP.CreatePassword);
  };

  return (
    <div className="auth-container overflow-y-auto">
      <div className="auth-container-content block! pt-0">
        <div className="auth-content ">
          <div>
            {/* <img
              src={`${publicPathName}/logoT.png`}
              className="h-16 mx-auto md:hidden"
            /> */}
          </div>
          
          <div className="authHeader">Register Yourself</div>

          <Stepper title={""} steps={stepperSteps} activeStep={getActiveStep()} onStepClick={handleStepClick} />

          {(currentStep === REGISTRATION_STEP.PersonalDetail ||
            currentStep === REGISTRATION_STEP.ContactPersonDetail) && (
            <>
              {/* {activeTab === "Induavisual" && ( */}
              <RegisterYourself
                setCurrentStep={setCurrentStep}
                currentStep={currentStep}
                setUserData={setUserData}
                userData={userData}
              />
              {/* )} */}

              {/* {activeTab === "Organization" && (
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
              )} */}
            </>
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

          {/* {currentStep === REGISTRATION_STEP.KYCProsess &&
            activeTab === "Organization" && (
              <KycOrganizationForm
                setUserData={setUserData}
                userData={userData}
                setCurrentStep={setCurrentStep}
                currentStep={currentStep}
              />
            )}

          {currentStep === REGISTRATION_STEP.KYCProsess &&
            activeTab === "Induavisual" && (
              <KycIndividualForm
                setUserData={setUserData}
                userData={userData}
                setCurrentStep={setCurrentStep}
                currentStep={currentStep}
              />
            )} */}
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
