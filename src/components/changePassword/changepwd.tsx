"use client";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import Text from "@/commonUI/Text";
import { removeCookieToken } from "@/services/cookieStorageService";
import { getLsUser, removeLsUser } from "@/services/localStorageService";
import SocketService from "@/services/socketService";
import api from "@/utils/api";
import {
  FLAT_MENU,
  MENU_PREFIX,
  NOTIFICATION_COUNT,
  TOKEN_PREFIX,
  USER_DATA,
} from "@/utils/constants";
import {
  handleServerError,
  remove_All_LS,
  removeLS,
  setLS,
  toastAlert,
} from "@/utils/helpers";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import * as yup from "yup";

const schema = yup.object().shape({
  oldPassword: yup
    .string()
    .required("Field is required")
    .min(6, "Password must be at least 6 characters")
    .max(16, "Password must be less than 16 characters")
    .trim(),

  newPassword: yup
    .string()
    .required("Field is required")
    .min(6, "Password must be at least 6 characters")
    .max(16, "Password must be less than 16 characters")
    .trim(),
  confirmPassword: yup
    .string()
    .required("Field is required")
    .oneOf([yup.ref("newPassword")], "Passwords must match")
    .min(6, "Password must be at least 6 characters")
    .max(16, "Password must be less than 16 characters")
    .trim(),
});

function ChangePassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const router = useRouter();

  const [passwordType, setpasswordType] = useState<"text" | "password">(
    "password",
  );
  const [newpasswordType, setnewpasswordType] = useState<"text" | "password">(
    "password",
  );
  const [confirmpasswordType, setconfirmpasswordType] = useState<
    "text" | "password"
  >("password");
  const [loading, setLoading] = useState<boolean>(false);
  const [socketService] = useState(() => SocketService.getInstance());

  const user = getLsUser()?.user;

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);

      const result: any = await api.post(`/user/changePassword`, values);
      if (result.data.data) {
        setLoading(false);
        toastAlert("success", "Your Password has been successfully updated!!");
        router.push("/login");
        // router.push("/login");
        removeLsUser();
        removeCookieToken();
        removeLS(TOKEN_PREFIX);
        removeLS(MENU_PREFIX);
        removeLS(FLAT_MENU);
        removeLS(USER_DATA);
        removeLS(NOTIFICATION_COUNT);
        remove_All_LS();
        socketService.disconnect();
      }
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  return (
    <>
      <div className="">
        <div className="mt-10 mb-2 md:w-[400px] max-w-screen-lg sm:w-96 mx-auto p-8 bg-pageBackground rounded-lg shadow-md">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CustomText className="text-center mb-5">
              Change Password
            </CustomText>
            <div className="mb-1 flex flex-col gap-6">
              <div>
                <CustomInput
                  required
                  type={passwordType}
                  label="Password"
                  placeholder="Password"
                  {...register("oldPassword")}
                  error={errors.oldPassword?.message}
                  icon={
                    passwordType === "password" ? (
                      <FaEyeSlash onClick={() => setpasswordType("text")} />
                    ) : (
                      <FaEye onClick={() => setpasswordType("password")} />
                    )
                  }
                />
              </div>
              <div>
                <CustomInput
                  required
                  type={newpasswordType}
                  label="New Password"
                  placeholder="New Password"
                  {...register("newPassword")}
                  error={errors.newPassword?.message}
                  icon={
                    newpasswordType === "password" ? (
                      <FaEyeSlash onClick={() => setnewpasswordType("text")} />
                    ) : (
                      <FaEye onClick={() => setnewpasswordType("password")} />
                    )
                  }
                />
              </div>
              <div>
                <CustomInput
                  required
                  type={confirmpasswordType}
                  label="Confirm Password"
                  placeholder="Confirm Password"
                  {...register("confirmPassword")}
                  error={errors.confirmPassword?.message}
                  icon={
                    confirmpasswordType === "password" ? (
                      <FaEyeSlash
                        onClick={() => setconfirmpasswordType("text")}
                      />
                    ) : (
                      <FaEye
                        onClick={() => setconfirmpasswordType("password")}
                      />
                    )
                  }
                />
              </div>
            </div>
            <CustomButton className="mt-6" type="submit" loading={loading}>
              Change Password
            </CustomButton>
          </form>
        </div>
      </div>
    </>
  );
}

export default ChangePassword;
