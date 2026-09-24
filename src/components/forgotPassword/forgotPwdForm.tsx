"use client";

import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import Text from "@/commonUI/Text";
import api from "@/utils/api";
import { publicPathName } from "@/utils/constants";
import { handleServerError, toastAlert } from "@/utils/helpers";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { IoMdArrowRoundBack } from "react-icons/io";
import CustomBackButton from "@/commonUI/BackButton";

const schema = yup.object().shape({
  email: yup.string().required("Email is required").email("Invalid Email").matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Invalid Email "
    )
    .max(254, "Email must be less than 254 characters"),
});

export default function ForgotPasswordForm() {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = async (formValues: any) => {
    // console.log(formValues, "formValuesformValues");
    router.push("/reset-password");
     try {
       setLoading(true)
       let checkEmail = await api.post(`/user/forgotPassword`, formValues);
       // console.log(checkEmail, "checkEmailcheckEmail");
       setLoading(false);
       toastAlert("success", checkEmail.data.msg);
       router.push("/login");
     } catch (error: any) {
       setLoading(false);
       handleServerError(error);
     }
  };

  return (
    <div className="auth-container relative">
      <div className="auth-container-content">
        <div className="auth-content">
          {/* <div>
            <img
              src={`${publicPathName}/logoT.png`}
              className="h-16  mx-auto "
            />
          </div> */}
          <form
            // className="mt-10 mb-2 w-80 max-w-screen-lg sm:w-96 mx-auto bg-white p-8 rounded-xl"

            onSubmit={handleSubmit(onSubmit)}
          >
            <CustomText className="auth-header">Reset Password</CustomText>

            <div className="mb-1 flex flex-col gap-6 mt-6">
              <div>
                <CustomInput
                  label=" Email"
                  {...register("email")}
                  required
                  placeholder="enter email address"
                  error={errors.email?.message}
                />
              </div>
            </div>

            <CustomButton
              className="mt-6 w-full bg-primary"
              type="submit"
              loading={loading}
            >
              Get Reset Link
            </CustomButton>
            <div className="flex justify-start mt-5">
              {/* <span
                onClick={() => router.push("/login")}
                className="mt-2 text-xs text-primary  cursor-pointer flex justify-start items-center font-bold gap-1 hover:bg-accent p-1 rounded-lg "
              >
           <IoMdArrowRoundBack size={15}/> Back 
              </span> */}
              <CustomBackButton onClick={() => router.back()} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
