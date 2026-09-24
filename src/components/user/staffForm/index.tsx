"use client";

import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomLabel from "@/commonUI/Label";
import CustomReactSelect from "@/commonUI/ReactSelect";
import CustomSwitch from "@/commonUI/Switch";
import CustomText from "@/commonUI/Text";
import CustomTextarea from "@/commonUI/TextArea";
import api from "@/utils/api";
import { EMAIL_REGEX, MOBILE_REGEX } from "@/utils/constants";
import { handleServerError, toastAlert } from "@/utils/helpers";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaEye, FaEyeSlash, FaTimes, FaCamera, FaUpload } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import * as yup from "yup";

const phoneRegExp = /^[0-9+\-() ]+$/;

const schema = yup.object().shape({
  roleId: yup.number().required("Role is required"),
  name: yup.string().trim().required("Name is required"),
  password: yup
    .string()
    .trim()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(16, "Password must be less than 16 characters"),
  confirmPassword: yup
    .string()
    .trim()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
  mobileCountryCode: yup.string().required(" Code is Required").trim(),
  mobile: yup
    .string()
    .trim()
    .required("Contact Number is Required")
    .matches(MOBILE_REGEX, "Enter a valid mobile number")
    .max(20, "Please enter valid Mobile number")
    .typeError("Please enter valid Mobile number"),
  email: yup
    .string()
    .email("Email is not valid")
    .required("Email is required")
    .email("Invalid Email")
    .matches(EMAIL_REGEX, "Invalid Email "),
});

const EditSchema = yup.object().shape({
  roleId: yup.number().required("Role is required"),
  name: yup.string().trim().required("Name is required"),
  mobileCountryCode: yup.string().required("Required").trim(),
  mobile: yup
    .string()
    .trim()
    .required("Contact Number is Required")
    .matches(MOBILE_REGEX, "Enter a valid mobile number")
    .max(20, "Please enter valid Mobile number")
    .typeError("Please enter valid Mobile number"),
  email: yup
    .string()
    .required("Email is required")
    .email("Invalid Email")
    .matches(EMAIL_REGEX, "Invalid Email ")
    .trim(),
});

type StaffFormProps = {
  data: any;
  isView?: boolean;
  isEdit?: boolean;
  isOpen?: boolean;
  toggleForm: (pageType: any) => void;
  roleList: any;
  onSuccess?: () => void;
  setRefreshKey?: any;
  showInvCloseModal?: () => void;
};

function StaffForm({
  data,
  isView = false,
  toggleForm,
  isEdit,
  roleList,
  isOpen = true,
  onSuccess,
  setRefreshKey,
  showInvCloseModal,
}: StaffFormProps) {
  const [passwordType, setpasswordType] = useState<"text" | "password">(
    "password"
  );
  const [confirmPasswordType, setConfirmPasswordType] = useState<
    "text" | "password"
  >("password");
  const [loading, setLoading] = useState<boolean>(false);
  const [countryCodeList, setCountryCodeList] = useState<any>([]);
    const [countryList, setCountryList] = useState([]);
  // const finalRoles: any[] = [];
  // roleList.forEach((role: any) => {
  //   if (role.roleName !== "Organization" && role.roleName !== "Individual") {
  //     finalRoles.push(role);
  //   }
  // });

  const fetchCountries = async () => {
      try {
        const response = await api.get("/country/getAllActiveCountry");
        setCountryList(response.data.data);
        const modifiedList = response.data.data;
  
        let modifiedArr: any = [];
  
        for (let i of modifiedList) {
          let countryCode = `${i.isoCode} ( ${i.isdCode}  ) `;
          modifiedArr.push({ ...i, countryCode: countryCode });
        }
  
        setCountryCodeList(modifiedArr);
      } catch (error) {
        console.error("Error fetching countries:", error);
        handleServerError(error);
      }
    };
  useEffect(() => {
    fetchCountries();
  }, []);

  const filteredRoles = roleList.filter(
    (role: any) =>
      role.roleName !== "Organization" && role.roleName !== "Individual"
  );

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
    getValues,
  } = useForm<any>({
    resolver: yupResolver(isEdit ? EditSchema : schema),
    defaultValues: useMemo(
      () => ({
        roleId: data?.roleId ? Number(data?.roleId) : null,
        name: data?.name.trim() || "",
        email: data?.email?.trim() || "",
        password: null,
        confirmPassword: null,
        mobileCountryCode: data?.mobileCountryCode || null,
        mobile: data?.mobile || null,
        isActive: data?.isActive !== undefined ? data?.isActive : true,
      }),
      [data]
    ),
  });

  useEffect(() => {
    if (!data) {
      reset({
        roleId: null,
        name: "",
        email: "",
        password: null,
        confirmPassword: null,
        mobileCountryCode: null,
        mobile: null,
        isActive: true,
      });
    }
  }, [data, reset]);

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);

      // Clean the values object before sending
      const formData = {
        roleId: values.roleId,
        name: values.name,
        email: values.email,
        mobileCountryCode: values.mobileCountryCode,
        mobile: values.mobile,
        isActive: Boolean(values.isActive),
        ...(!isEdit && values.password && { password: values.password }),
        ...(!isEdit &&
          values.confirmPassword && {
            confirmPassword: values.confirmPassword,
          }),
      };

      // console.log(formData, "formDataformDataformData")
      if (data?.id) {
        const apiRes = await api.put(`/user/updateStaff/${data.id}`, formData);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
          setRefreshKey?.((prev: any) => prev + 1);
        }
      } else {
        const apiRes = await api.post("/user/addStaff", formData);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
          setRefreshKey?.((prev: any) => prev + 1);
        }
      }

      setLoading(false);
      goToList();
    } catch (error) {
      setLoading(false);
      console.error("API Error:", error);
      handleServerError(error);
    }
  };

  const goToList = () => {
    toggleForm("list");
    showInvCloseModal?.();
    reset({
      roleId: null,
      name: "",
      email: "",
      password: null,
      confirmPassword: null,
      mobileCountryCode: null,
      mobile: "",
      isActive: true,
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Modal Header */}
      <div className="modalHeader">
        <CustomText className="modalTitle">
          {data ? (isView ? "View Staff" : "Edit Staff") : "Add Staff"}
        </CustomText>
        <CustomButton onClick={goToList} className="closeBtn">
          <RxCross2 className="w-5 h-5" />
        </CustomButton>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="modalBody space-y-4">
          {/* First Row - Name and Role */}

          <div>
            <CustomInput
              label="Name"
              {...register("name")}
              required
              placeholder="Enter name"
              disabled={isView}
              error={errors.name?.message}
            />
          </div>
          <div className="grid grid-cols-1 items-center md:grid-cols-2 gap-4">
            <div>
              <CustomReactSelect
                items={filteredRoles}
                required
                label="Role"
                placeholder="Select Role"
                bindName="roleName"
                bindValue="id"
                value={watch("roleId")}
                onChange={(selectedOption) => {
                  setValue("roleId", selectedOption?.id || null, {
                    shouldValidate: true,
                  });
                }}
                error={errors?.roleId?.message}
                disabled={isView}
              />
            </div>
            <div className="flex items-center">
              <CustomSwitch
                label="IsActive ?"
                id="isActive"
                checked={watch("isActive")}
                onChange={() =>
                  setValue("isActive", getValues("isActive") ? false : true, {
                    shouldValidate: true,
                  })
                }
                disabled={isView}
                className="checked:bg-green-500"
              />
            </div>
          </div>

          {/* Second Row - Email and Contact */}
          <div className="grid items-center grid-cols-1  gap-4">
            <div>
              <CustomInput
                label="Email"
                {...register("email")}
                placeholder="Enter Email"
                required
                disabled={isView}
                error={errors.email?.message}
              />
            </div>

            {/* <div>
              <CustomInput
                type="number"
                label="Contact Number"
                {...register("mobile")}
                placeholder="Enter contact number"
                required
                disabled={isView}
                error={errors.mobile?.message}
              />
            </div> */}
            <div className="col-span-2">
              <label className="fieldset-legend block mb-1 mt-1">
                Contact Number
                <span className="text-red-500">*</span>
              </label>
              <div className="join w-full">
                <div className="w-36!">
                  {/* <CustomInput
                    // label="Mobile Number"
                    {...register("mobileCountryCode")}
                    required
                    placeholder="code"
                    disabled={isView}
                    value={watch("mobileCountryCode")}
                    error={errors.mobileCountryCode?.message}
                    className="join-item rounded-r-none! border-r-0! "
                  /> */}
                  <CustomReactSelect
                    placeholder="select"
                    items={countryCodeList}
                    bindName="countryCode"
                    bindValue="isdCode"
                    {...register("mobileCountryCode")}
                    onChange={(selectedOption) => {
                      setValue("mobileCountryCode", selectedOption?.isdCode, {
                        shouldValidate: true,
                      });
                    }}
                    value={watch("mobileCountryCode")}
                    error={errors.mobileCountryCode?.message}
                    required
                    className="join-item rounded-r-none! border-r-0! rounded-l-lg! "
                    disabled={isView}
                  />
                </div>
                <CustomInput
                  {...register("mobile")}
                  required
                  placeholder="enter contact number"
                  error={errors.mobile?.message}
                  className="join-item w-full!  rounded-r-lg! border-l-0! rounded-l-none!"
                />
              </div>
            </div>
          </div>

          {/* Password Fields - Only show for Add mode */}
          {!isEdit && !isView && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <CustomInput
                  type={passwordType}
                  label="Password"
                  required
                  placeholder="Enter Password"
                  {...register("password")}
                  error={errors.password?.message}
                  icon={
                    passwordType === "password" ? (
                      <FaEyeSlash
                        className="w-4 h-4 cursor-pointer"
                        onClick={() => setpasswordType("text")}
                      />
                    ) : (
                      <FaEye
                        className="w-4 h-4 cursor-pointer"
                        onClick={() => setpasswordType("password")}
                      />
                    )
                  }
                />
              </div>

              <div>
                <CustomInput
                  type={confirmPasswordType}
                  label="Confirm Password"
                  required
                  placeholder="Confirm Password"
                  {...register("confirmPassword")}
                  error={errors.confirmPassword?.message}
                  icon={
                    confirmPasswordType === "password" ? (
                      <FaEyeSlash
                        className="w-4 h-4 cursor-pointer"
                        onClick={() => setConfirmPasswordType("text")}
                      />
                    ) : (
                      <FaEye
                        className="w-4 h-4 cursor-pointer"
                        onClick={() => setConfirmPasswordType("password")}
                      />
                    )
                  }
                />
              </div>
            </div>
          )}

          {/* Status Toggle - Only show for Edit and View */}
          {/* {(isEdit || isView) && (
            <div className="flex flex-col space-x-2 py-2 justify-center">
              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center gap-3">
                    <CustomSwitch
                      label="IsActive ?"
                      id="isActive"
                      {...field}
                      checked={field.value}
                      className="checked:bg-green-500"
                      onChange={() => field.onChange(!field.value)}
                      disabled={isView}
                    />
                  </div>
                )}
              />
            </div>
          )} */}
        </div>

        {/* Modal Footer */}
        <div className="modalFooter">
          <CustomButton
            type="button"
            className="cancelBtn !border-error !text-error"
            onClick={goToList}
          >
            Cancel
          </CustomButton>
          {!isView && (
            <CustomButton
              type="submit"
              className="px-6 py-2 bg-primary hover:bg-primary/90"  
              loading={loading}
            >
              {data ? "Update Staff" : "Add Staff"}
            </CustomButton>
          )}
        </div>
      </form>
    </>
  );
}

export default StaffForm;
