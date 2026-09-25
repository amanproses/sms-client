"use client";

import CustomBackButton from "@/commonUI/BackButton";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import api from "@/utils/api";
import {
  REGISTRATION_STEP,
  formatTime
} from "@/utils/constants";
import { handleServerError, toastAlert } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import OtpInput from "react-otp-input";

function OtpScreen({
  userData,
  setUserData,
  setCurrentStep,
  currentStep,
}: any) {
  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(false);

  const [registerOTP, setRegisterOTP] = useState<any>();
  const [timer, setTimer] = useState(60);
  const [intervalId, setIntervalId] = useState<any>(null);

  useEffect(() => {
    if (userData.OTP) {
      setTimer(60); // Reset timer to 60 seconds
      startTimer(); // Start the timer
    }
  }, [userData]);

  useEffect(() => {
    if (timer === 0) {
      let user = {
        ...userData,
        OTP: null,
      };
      setUserData(user);
    }
  }, [timer]);

  const startTimer = () => {
    clearInterval(intervalId);
    const newIntervalId = setInterval(() => {
      setTimer((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(newIntervalId);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    setIntervalId(newIntervalId);
  };

  const onSubmit = async () => {
    try {
      setLoading(true);

      if (!registerOTP || registerOTP.length !== 6) {
        setLoading(false);
        return toastAlert("error", "Invalid OTP");
      }

      let payload = {
        email: userData.email,
        otp: registerOTP,
      };

      const result: any = await api.post(`/user/verify-otp`, payload);
      if (result.data.data) {
        setLoading(false);
        setUserData((prev: any) => ({
          ...prev,
          ...result.data.data,
        }));
        // setUserData(...userData, ...result.data.data);
        toastAlert("success", result.data.msg);
        setCurrentStep(REGISTRATION_STEP.CreatePassword);
      }
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  const handleResendOTP = async () => {
    try {
  
      let body = {
        email: userData.email,
      };
      let result = await api.post("/user/resentOtp", body);

      if (result.data.data) {
         setUserData((prev: any) => ({
          ...prev,
          ...result.data.data[0],
        }));
        // setUserData(...userData, ...result.data.data[1][0]);
        toastAlert("success", result.data.msg);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  return (
    <>
          <div className="mt-10 rounded-3xl">
            {/* <div>
              <img
                src={`${publicPathName}/logoT.png`}
                className="h-16 mx-auto"
              />
            </div> */}
            <div>
              <CustomText className=" mb-0 mt-5 auth-header">
                Email OTP Verification
              </CustomText>
              <CustomText className="mb-5 text-sm font-base text-secondary-content">
              We’ve sent a 6-digit OTP to <span className="font-semibold"> {userData?.email}</span>
              </CustomText>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
              }}
              className="relative"
            >
              <div className="mb-1">
                <div className="flex justify-around ">
                  <OtpInput
                    value={registerOTP}
                    onChange={(otp: any) => setRegisterOTP(otp)}
                    numInputs={6}
                    renderSeparator={<span className="otpInputGap"></span>}
                    renderInput={(props) => (
                      <input 
                        {...props} 
                        className="otpInput border-stroke!" 
                      />
                    )}
                    inputType={"number"}
                    shouldAutoFocus={true}
                    inputStyle={{
                      borderRadius: "8px",
                      width: "100%",
                      height: "60px",
                      margin: "0.30rem",
                      fontSize: "22px",
                      color: "gray",
                      fontWeight: "400",
                      caretColor: "blue",
                    }}
                  />
                </div>
              </div>

              <div className=" mt-6 ">
                {userData.OTP ? (
                  <div className="text-accent-content text-sm text-end my-4">
                    Your OTP - {userData?.OTP}
                  </div>
                ) : null}
                {timer > 0 && (
                <div className="text-red-600 text-center mt-4  text-xs ">
                  You can request the OTP again in {formatTime(timer)}s
                </div>
                )}
                {timer === 0 && (
                  <div
                    className="text-accent-content text-sm text-end my-4 cursor-pointer hover:underline hover:text-primary transition-all duration-200"
                    onClick={handleResendOTP}
                  >
                    Resend OTP
                  </div>
                )}
                {/* <div
                  //   className="text-accent-content text-sm text-end my-4 cursor-pointer"
                  //   onClick={handleResendOTP}
                  // >
                  //   Resend in 30 sec
                  // </div> */}

                <div className="mt-4" onClick={(e) => e.stopPropagation()}>
                  <CustomButton
                    className="w-full bg-primary"
                    type="submit"
                    loading={loading}
                  >
                    Continue <FaArrowRight />
                  </CustomButton>
                </div>
              </div>
            </form>
          </div>

        <div className="mt-4 ">
          <CustomBackButton
            onClick={() => {
              setCurrentStep(REGISTRATION_STEP.ContactPersonDetail),
                setTimer(0);
            }}
            className="w-15!"
          />
        </div>
    </>
  );
}

export default OtpScreen;
