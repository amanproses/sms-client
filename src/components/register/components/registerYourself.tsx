"use client";

import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomReactSelect from "@/commonUI/ReactSelect";
import api from "@/utils/api";
import {
  EMAIL_REGEX,
  MOBILE_REGEX,
  REGISTRATION_STEP,
  ROLE,
} from "@/utils/constants";
import { handleServerError, toastAlert } from "@/utils/helpers";
import { yupResolver } from "@hookform/resolvers/yup";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Name is required").trim(),
  email: yup
    .string()
    .required("Email is required")
    .email("Invalid Email")
    .matches(EMAIL_REGEX, "Invalid Email ")
    .trim(),
  mobile: yup
    .string()
    .required("Mobile is required")
    .matches(MOBILE_REGEX, "Enter a valid mobile number")
    .max(20, "Please enter valid Mobile number")
    .typeError("Please enter valid Mobile number")
    .trim(),
  mobileCountryCode: yup.string().required("required").trim(),
  countryId: yup.string().required("Country is required"),
  // stateId: yup.string().required("Required"),
  // cityId: yup.string().required("Required"),
  address_1: yup.string().required("Address Line 1 is required").trim(),
  address_2: yup.string().required("Address Line 2 is required").trim(),
  address_3: yup.string().optional().trim(),
});

function RegisterYourself({
  setCurrentStep,
  currentStep,
  setUserData,
  userData,
}: any) {
  const router = useRouter();
  const [countryList, setCountryList] = useState([]);
  const [countryCodeList, setCountryCodeList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<any>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: null,
      email: null,
      mobile: null,
      mobileCountryCode: "+91",
      countryId: null,
      stateId: null,
      cityId: null,
      address_1: null,
      address_2: null,
      address_3: null,
    },
  });

  useEffect(() => {
    if (userData && Object.keys(userData).length > 0) {
      reset(userData);
      const countryID = userData.countryId;
      if (countryID) {
        fetchStates(countryID);
      }
      const stateID = userData.stateId;
      if (stateID) {
        fetchCities(stateID);
      }
    }
  }, [userData]);

  useEffect(() => {
    fetchCountries();
  }, []);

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
      handleServerError(error);
    }
  };
  const fetchStates = async (countryId: string) => {
    try {
      const apiRes = await api.get(`/state/getAllActiveState/${countryId}`);
      const result = apiRes?.data?.data;
      if (result) {
        setStateList(result);
      }
    } catch (error) {
      console.error("Error fetching states:", error);
      handleServerError(error);
    }
  };

  const fetchCities = async (stateId: string) => {
    try {
      const apiRes = await api.get(`/city/getAllActiveCity/${stateId}`);
      const result = apiRes?.data?.data;
      if (result) {
        setCityList(result);
      }
    } catch (error) {
      console.error("Error fetching cities:", error);
      handleServerError(error);
    }
  };

  const onSubmit = async (values: any) => {
    // router.push("/otp?type=Induavisual");
    try {
      setLoading(true);

      let finalData = {
        ...values,
        roleId: ROLE.School,
      };

      let result: any;
      let res: any;

      if (userData.id) {
        result = await api.put(
          `/user/updateUserData/${userData.id}`,
          finalData,
        );

        res = {
          ...result.data.data[0],
          countryId: values.countryId,
          stateId: values.stateId,
        };
      } else {
        result = await api.post(`/user/register`, finalData);
        res = {
          ...result.data.data,
          countryId: values.countryId,
          stateId: values.stateId,
        };
      }

      if (res) {
        setLoading(false);
        setUserData(res);
        toastAlert(
          "success",
          "Registration successfully. Please verify your OTP.",
        );
        setCurrentStep(REGISTRATION_STEP.OTPVerify);
      }
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-0">
          {/* Full Name */}
          <div>
            <CustomInput
              label="Name"
              {...register("name")}
              required
              placeholder="enter full name"
              error={errors.name?.message}
            />
          </div>

          {/* Mobile and Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-1 md:gap-4">
            <div>
              <label className="fieldset-legend block mb-1 mt-1">
                Mobile Number
                <span className="text-red-500">*</span>
              </label>
              <div className="join w-full flex">
                {/* <div className="!w-16">
                  <CustomInput
                    // label="Mobile Number"
                    {...register("mobileCountryCode")}
                    required
                    placeholder="code"
                    error={errors.mobileCountryCode?.message}
                    className="join-item !rounded-r-none !border-r-0"
                  />
                </div> */}
                <div className="w-36!">
                  <CustomReactSelect
                    placeholder="select code"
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
                    error={errors.mobile?.message}
                    required
                    className={`join-item rounded-r-none! border-r-0! rounded-l-lg! ${errors.mobile ? "border-red-500!" : ""}`}
                  />
                </div>
                <CustomInput
                  {...register("mobile")}
                  required
                  placeholder="enter phone number"
                  // error={errors.mobile?.message}
                  className={`join-item w-full!  rounded-r-lg! border-l-transparent rounded-l-none! ${errors.mobile ? "border-red-500!" : ""}`}
                />
              </div>
            </div>

            <div>
              <CustomInput
                label="Email"
                {...register("email")}
                required
                placeholder="enter email address"
                error={errors.email?.message}
              />
            </div>
          </div>

          {/* Country, State, City Row */}
          <div className="grid grid-cols-1 md:grid-cols-1 md:gap-4">
            <div>
              <CustomReactSelect
                label="Country"
                placeholder="select"
                items={countryList}
                bindName="countryName"
                bindValue="id"
                {...register("countryId")}
                onChange={(selectedOption) => {
                  setValue("countryId", selectedOption?.id, {
                    shouldValidate: true,
                  });
                  fetchStates(selectedOption?.id);
                  setValue("stateId", null);
                  setValue("cityId", null);
                  // setValue("mobileCountryCode", selectedOption?.isdCode);
                }}
                value={watch("countryId")}
                error={errors.countryId?.message}
                required
              />
            </div>

            {/* <div>
              <CustomReactSelect
                label="State"
                placeholder="select"
                items={stateList}
                bindName="stateName"
                bindValue="id"
                {...register("stateId")}
                onChange={(selectedOption) => {
                  setValue("stateId", selectedOption?.id, {
                    shouldValidate: true,
                  });
                  setValue("cityId", null);
                  fetchCities(selectedOption?.id);
                }}
                value={watch("stateId")}
                error={errors.stateId?.message}
                required
              />
            </div> */}

            {/* <div>
              <CustomReactSelect
                label="City"
                placeholder="select city"
                items={cityList}
                bindName="cityName"
                bindValue="id"
                {...register("cityId")}
                onChange={(selectedOption) => {
                  setValue("cityId", selectedOption?.id, {
                    shouldValidate: true,
                  });
                }}
                value={watch("cityId")}
                error={errors.cityId?.message}
                required
              />
            </div> */}
          </div>

          {/* Address Fields */}
          <div>
            <CustomInput
              label="Address"
              {...register("address_1")}
              required
              optionalData="Unit No., Building Name"
              placeholder="enter unit no. and building name"
              error={errors.address_1?.message}
            />
          </div>

          <div>
            <CustomInput
              label="Address"
              {...register("address_2")}
              required
              placeholder="enter street and area"
              optionalData="Street, Area"
              error={errors.address_2?.message}
            />
          </div>

          <div>
            <CustomInput
              label="Address"
              {...register("address_3")}
              placeholder="enter landmark"
              optionalData="Landmark"
            />
          </div>

          {/* Password Fields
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
                  <FaEyeSlash onClick={() => setPasswordType("text")} />
                ) : (
                  <FaEye onClick={() => setPasswordType("password")} />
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
                  <FaEyeSlash onClick={() => setConfirmPasswordType("text")} />
                ) : (
                  <FaEye onClick={() => setConfirmPasswordType("password")} />
                )
              }
            />
          </div> */}
        </div>

        <CustomButton
          className="mt-8 w-full bg-primary text-white py-4 rounded-lg"
          type="submit"
          loading={loading}
        >
          Continue <FaArrowRight />
        </CustomButton>

        <div className="mt-6 mb-3 text-center">
          <span className="text-gray-500">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-medium">
              Login
            </Link>
          </span>
        </div>
      </form>
    </>
  );
}

export default RegisterYourself;
