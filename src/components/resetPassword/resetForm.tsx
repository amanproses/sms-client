"use client";
import CustomBackButton from "@/commonUI/BackButton";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import api from "@/utils/api";
import {
  publicPathName
} from "@/utils/constants";
import { handleServerError } from "@/utils/helpers";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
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

function PasswordResetForm() {
  const router = useRouter();

  const [passwordType, setpasswordType] = useState<"text" | "password">(
    "password"
  );
  const [loginLoading, setLoginLoading] = useState<boolean>(false);
  const [userData, setUserData] = useState<any>();
  const [email, setEmail] = useState<any>();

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

      const result: any = await api.post(`/user/login`, values);

      let resData: any = result.data.data;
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
              {/* <img
                src={`${publicPathName}/logoT.png`}
                className="h-16  mx-auto  md:hidden"
              /> */}
            </div>

            <div className="relative">
              <div>
                <CustomText className="auth-header text-center lg:text-left">
                  Reset Password
                </CustomText>
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-1 flex flex-col ">
                  <div>
                    <CustomInput
                      required
                      type={passwordType}
                      label="Password"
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
                      type={passwordType}
                      label="Confirm Password"
                      placeholder="Confirm Password"
                      {...register("confirmPassword")}
                      error={errors.confirmPassword?.message}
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
            <div className="absolute bottom-17">
             <CustomBackButton onClick={() => router.back()} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PasswordResetForm;
