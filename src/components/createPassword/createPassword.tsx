"use client";
import CustomBackButton from "@/commonUI/BackButton";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import api from "@/utils/api";
import {
  publicPathName,
  REGISTRATION_STEP
} from "@/utils/constants";
import { handleServerError, toastAlert } from "@/utils/helpers";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import * as yup from "yup";

const schema = yup.object().shape({
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(16, "Password must be less than 16 characters")
    .trim(),
  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password")], "Passwords do not match")
    .min(6, "Password must be at least 6 characters")
    .max(16, "Password must be less than 16 characters")
    .trim(),
});

function CreatePasswordForm({ setUserData, userData, setCurrentStep, currentStep }: any) {

  const [passwordType, setpasswordType] = useState<"text" | "password">(
    "password"
  );
  const [confirmPasswordType, setConfirmPasswordType] = useState<
    "text" | "password"
  >("password");
  const [loginLoading, setLoginLoading] = useState<boolean>(false);


  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
    getValues,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (values: any) => {
    try {
      setLoginLoading(true);

      let paylod = {
        email: userData.email,
        password: values.password,
      }

      const result: any = await api.post(`/user/create-password`, paylod);

      let resData: any = result.data.data;
      if(resData) {
        setLoginLoading(false);
        setUserData(resData);
        toastAlert("success", "Password created successfully.");
        setCurrentStep(REGISTRATION_STEP.KYCProsess);
      }
    } catch (error) {
      setLoginLoading(false);
      handleServerError(error);
    }
  };

  return (
    <>
      <div className="auth-container">
        <div className="auth-container-content">
          <div className="auth-content">
            <div>
              <img
                src={`${publicPathName}/logoT.png`}
                className="h-16  mx-auto  md:hidden"
              />
            </div>

            <div className="relative">
              <div>
                <CustomText className="auth-header  mb-0 text-center lg:text-left">
                  Create Password
                </CustomText>
                <CustomText className="mb-5 text-sm font-base text-secondary-content">
                  Create 6 Digit password
                </CustomText>
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-1 flex flex-col ">
                  <div>
                    <CustomInput
                      required
                      type={passwordType}
                      label="Enter Password"
                      placeholder="Password"
                      {...register("password")}
                      error={errors.password?.message}
                      icon={
                        passwordType === "password" ? (
                          <FaRegEye
                            onClick={() => setpasswordType("text")}
                            className="text-gray-500 text-sm"
                          />
                        ) : (
                          <FaRegEyeSlash
                            onClick={() => setpasswordType("password")}
                            className="text-gray-500 text-sm"
                          />
                        )
                      }
                    />
                  </div>
                  <div>
                    <CustomInput
                      required
                      type={confirmPasswordType}
                      label="Confirm Password"
                      placeholder="Confirm Password"
                      {...register("confirmPassword")}
                      error={errors.confirmPassword?.message}
                      icon={
                        confirmPasswordType === "password" ? (
                          <FaRegEye
                            onClick={() => setConfirmPasswordType("text")}
                            className="text-gray-500 text-sm"
                          />
                        ) : (
                          <FaRegEyeSlash
                            onClick={() => setConfirmPasswordType("password")}
                            className="text-gray-500 text-sm"
                          />
                        )
                      }
                    />
                  </div>
                </div>

                <CustomButton
                  className="mt-6 w-full bg-primary"
                  type="submit"
                  loading={loginLoading}
                >
                  Save
                </CustomButton>
              </form>
           
            </div>
             <div className="mt-2">
                <CustomBackButton onClick={() => setCurrentStep(REGISTRATION_STEP.ContactPersonDetail)} />
              </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CreatePasswordForm;
