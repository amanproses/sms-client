"use client";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import { setCookieToken } from "@/services/cookieStorageService";
import { setLsUser } from "@/services/localStorageService";
import api from "@/utils/api";
import {
  FLAT_MENU,
  KYC_STATUS,
  MENU_PREFIX,
  NOTIFICATION_COUNT,
  publicPathName,
  ROLE,
  TOKEN_PREFIX,
  USER_DATA,
} from "@/utils/constants";
import { handleServerError, setLS, toastAlert } from "@/utils/helpers";
import { yupResolver } from "@hookform/resolvers/yup";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FaRegEye,
  FaRegEyeSlash,
  FaShieldAlt,
  FaUniversity,
} from "react-icons/fa";
import * as yup from "yup";

import CustomCheckbox from "@/commonUI/CheckBox";

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .required("Email is required")
    .email("Invalid Email")
    .trim()
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Invalid Email ",
    )
    .max(254, "Email must be less than 254 characters"),
  password: yup.string().required("Password is required"),
});

function LoginForm() {
  const router = useRouter();

  const [passwordType, setpasswordType] = useState<"text" | "password">(
    "password",
  );
  const [loginLoading, setLoginLoading] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (values: any) => {
    try {
      setLoginLoading(true);

      const result: any = await api.post(`/user/login`, values);

      let resData: any = result.data.data;

      if (resData) {
        setLoginLoading(false);
        setLS(TOKEN_PREFIX, result.data.data.token);
        setLS(NOTIFICATION_COUNT, result.data.data.unreadCount || 0);
        setLS(USER_DATA, result.data.data.user);
        setLsUser(result.data.data);
        setCookieToken(result.data.data);
        setLS(MENU_PREFIX, result.data.data.menu || []);
        setLS(FLAT_MENU, result.data.data.flatMenu || []);
        router.push("/");
        // if (
        //   resData?.user?.roleId !== ROLE.SUPER_ADMIN &&
        //   resData?.user?.roleId !== ROLE.ADMIN
        // ) {
        //   if (resData?.user?.KYCStatus === KYC_STATUS.Approved) {
        //     setLS(MENU_PREFIX, result.data.data.menu || []);
        //     setLS(FLAT_MENU, result.data.data.flatMenu || []);
        //     router.push("/browse-item");
        //   } else {
        //     router.push("/profile");
        //   }
        // } else {
        //   setLS(MENU_PREFIX, result.data.data.menu || []);
        //   setLS(FLAT_MENU, result.data.data.flatMenu || []);
        //   router.push("/");
        // }
        toastAlert("success", result.data.msg);
      }
    } catch (error) {
      setLoginLoading(false);
      handleServerError(error);
    }
  };

  return (
    <>
      {/* Mobile: logo shown only on small screens */}
      <div className="md:hidden flex justify-center mb-6">
        {/* <img
          src={`${publicPathName}/logoT.png`}
          className="h-14 object-contain"
          alt="Logo"
        /> */}
      </div>

      {/* Login Card */}
      <div className="auth-container">
        <div className="auth-container-content">
          <div className="auth-content w-full">
            {/* Card Header */}
            <div className="text-center mb-6">
              {/* Admin portal icon badge */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary mb-4 shadow-sm">
                <FaUniversity className="text-2xl" />
              </div>

              <CustomText tag="h1" className="text-2xl font-bold text-gray-900">
                Admin Sign In
              </CustomText>
              <p className="mt-1.5 text-sm text-textPrimary">
                School Management &amp; Governance Portal
              </p>

              {/* Live system status pill */}
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Institutional Admin Access &nbsp;•&nbsp; v2.4
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-1"
            >
              <CustomInput
                label="Email Address"
                {...register("email")}
                required
                onChange={(e) => setValue("email", e.target.value)}
                placeholder="admin@school.edu"
                error={errors.email?.message}
              />

              <CustomInput
                required
                type={passwordType}
                label="Password"
                placeholder="Enter your password"
                {...register("password")}
                error={errors.password?.message}
                icon={
                  passwordType === "password" ? (
                    <FaRegEye
                      onClick={() => setpasswordType("text")}
                      className="text-gray-500 text-sm cursor-pointer"
                    />
                  ) : (
                    <FaRegEyeSlash
                      onClick={() => setpasswordType("password")}
                      className="text-gray-500 text-sm cursor-pointer"
                    />
                  )
                }
              />

              <div className="flex justify-between items-center mt-1">
                <CustomCheckbox label="Remember me" />
                <span
                  onClick={() => router.push("/forgot-password")}
                  className="text-xs text-primary font-medium cursor-pointer hover:underline"
                >
                  Forgot Password?
                </span>
              </div>

              <CustomButton
                className="mt-5 w-full bg-primary"
                type="submit"
                loading={loginLoading}
              >
                Sign In to Admin Console
              </CustomButton>
            </form>

            {/* Security note */}
            <div className="mt-5 pt-4 border-t border-stroke-color flex items-center justify-center gap-2 text-[11px] text-textPrimary">
              <FaShieldAlt className="text-secondary text-xs" />
              <span>Secured with AES-256 encryption &amp; 2FA support</span>
            </div>

            <div className="mt-3 text-center">
              <span className="text-sm text-gray-500">
                Not an admin?&nbsp;
                <Link
                  href="/register"
                  className="text-primary font-medium cursor-pointer hover:underline"
                >
                  Request Access
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginForm;
