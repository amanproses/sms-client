"use client";

import CustomBackButton from "@/commonUI/BackButton";
import CustomButton from "@/commonUI/Button";
import CustomCheckbox from "@/commonUI/CheckBox";
import CustomInput from "@/commonUI/Input";
import CustomReactSelect from "@/commonUI/ReactSelect";
import CustomText from "@/commonUI/Text";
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
import * as yup from "yup";

const organizationSchema: any = yup.object().shape({
  name: yup.string().required("Required").trim(),
  mobile: yup
    .string()
    .required("Required")
    .matches(MOBILE_REGEX, "Enter a valid mobile number")
    .max(20, "Please enter valid Mobile number")
    .typeError("Please enter valid Mobile number")
    .trim(),
  mobileCountryCode: yup.string().required("Required").trim(),
  email: yup
    .string()
    .required("Required")
    .email("Invalid Email")
    .matches(EMAIL_REGEX, "Invalid Email ")
    .trim(),
  countryId: yup.string().required("Required"),
  // stateId: yup.string().required("Required"),
  // cityId: yup.string().required("Required"),
  address_1: yup.string().required("Required").trim(),
  address_2: yup.string().required("Required").trim(),
  address_3: yup.string().optional().trim(),
});

const contactPersonSchema: any = yup.object().shape({
  contactName: yup.string().required("Required").trim(),
  contactmobile: yup
    .string()
    .required("Required")
    .matches(MOBILE_REGEX, "Enter a valid mobile number")
    .max(20, "Please enter valid Mobile number")
    .typeError("Please enter valid Mobile number")
    .trim(),
  contactMobileCountryCode: yup
    .string()
    .required("Required")
    .max(15, "Please enter valid code")
    .trim(),
  contactEmail: yup
    .string()
    .required("Required")
    .email("Invalid Email")
    .matches(EMAIL_REGEX, "Invalid Email "),
  designation: yup.string().required("Required").trim(),
});

function RegisterOrganization({
  setCurrentStep,
  currentStep,
  setUserData,
  userData,
}: any) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [countryCodeList, setCountryCodeList] = useState([]);

  const {
    // control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    control,
    setValue,
  } = useForm<any>({
    resolver: yupResolver(
      currentStep === REGISTRATION_STEP.PersonalDetail
        ? organizationSchema
        : contactPersonSchema
    ),
    defaultValues: {
      name: null,
      mobile: null,
      mobileCountryCode: null,
      email: null,
      countryId: null,
      stateId: null,
      cityId: null,
      address_1: null,
      address_2: null,
      address_3: null,
      contactName: null,
      contactmobile: null,
      contactMobileCountryCode: null,
      contactEmail: null,
      designation: null,
      isAuthorized: false,
    },
  });

  useEffect(() => {
    if (userData) {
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
      console.error("Error fetching countries:", error);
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

  const onSubmitStep1 = async (data: any) => {
    try {
      setLoading(true);

      if (data) {
        setUserData(data);
        setCurrentStep(REGISTRATION_STEP.ContactPersonDetail);
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  const onSubmitStep2 = async (data: any) => {
    try {
      setLoading(true);

      let finalData = {
        ...data,
        userType: "Organization",
        roleId: ROLE.ORGANIZATION,
      };

      let result: any;
      let res: any;

      if (userData.id) {
        result = await api.put(
          `/user/updateUserData/${userData.id}`,
          finalData
        );
        res = {
          ...result.data.data[0],
          countryId: data.countryId,
          stateId: data.stateId,
        };
      } else {
        result = await api.post(`/user/register`, finalData);
        res = {
          ...result.data.data,
          countryId: data.countryId,
          stateId: data.stateId,
        };
      }

      if (res) {
        setLoading(false);
        setUserData(res);
        toastAlert(
          "success",
          "Registration successfully. Please verify your OTP."
        );
        setCurrentStep(REGISTRATION_STEP.OTPVerify);
      }
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  const handleBack = () => {
    setCurrentStep(REGISTRATION_STEP.PersonalDetail);
    reset(userData);
  };

  return (
    <>
      {/* Step Indicator */}
      <div className="flex items-center justify-center mb-4">
        <div className="flex items-center mt-4">
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <div
              className={`w-6 h-6 rounded-full text-xs flex items-center justify-center ${
                currentStep >= 1
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {currentStep > 1 ? "✓" : "1"}
            </div>
            <CustomText
              className={`text-xs mt-2 text-center ${
                currentStep >= 1 ? "text-primary font-semibold" : ""
              }`}
            >
              Organization Details
            </CustomText>
          </div>

          {/* Connector */}
          <div
            className={`w-32 h-[1px] mb-7 -mx-8 ${
              currentStep > 1 ? "bg-primary" : "bg-gray-200"
            }`}
          ></div>

          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <div
              className={`w-6 h-6 rounded-full flex text-xs items-center justify-center ${
                currentStep >= 2
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              2
            </div>
            <CustomText
              className={`text-xs mt-2 text-center ${
                currentStep >= 2 ? "text-primary font-semibold" : ""
              }`}
            >
              Contact Person Details
            </CustomText>
          </div>
        </div>
      </div>

      {/* Step 1: Organization Details */}
      {currentStep === REGISTRATION_STEP.PersonalDetail && (
        <form onSubmit={handleSubmit(onSubmitStep1)}>
          <div className="">
            {/* Organization Name */}
            <div>
              <CustomInput
                label="Name"
                {...register("name")}
                required
                placeholder="enter organization name"
                error={errors.name?.message}
              />
            </div>

            {/* Landline and Email Row */}
            <div className="grid grid-cols-1  ">
              <div>
                <label className="fieldset-legend block mb-1 mt-1">
                  Landline Phone
                  <span className="text-red-500">*</span>
                </label>
                <div className="join w-full">
                  <div className="w-36!">
                    {/* <CustomInput
                      // label="Mobile Number"
                      {...register("mobileCountryCode")}
                      required
                      placeholder="code"
                      error={errors.mobileCountryCode?.message}
                      className="join-item !rounded-r-none !border-r-0"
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
                    />
                  </div>
                  <CustomInput
                    {...register("mobile")}
                    required
                    placeholder="enter phone number"
                    error={errors.mobile?.message}
                    className="join-item w-full!  rounded-r-lg! border-l-transparent rounded-l-none! "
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
                    setValue(
                      "contactMobileCountryCode",
                      selectedOption?.isdCode
                    );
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
                  // required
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
                  // required
                />
              </div> */}


            </div>

            {/* Unit Address */}
            <div>
              <CustomInput
                label="Address"
                {...register("address_1")}
                required
                placeholder="enter unit no. and building name"
                optionalData="Unit No., Building Name"
                error={errors.address_1?.message}
              />
            </div>

            {/* Street Address */}
            <div>
              <CustomInput
                label="Address "
                {...register("address_2")}
                optionalData="Street, Area"
                required
                placeholder="enter street and area"
                error={errors.address_2?.message}
              />
            </div>

            {/* Landmark */}
            <div>
              <CustomInput
                label="Address "
                {...register("address_3")}
                placeholder="enter landmark"
                optionalData="Landmark"
                // error={errors.address_3?.message}
              />
            </div>
          </div>

          <CustomButton type="submit" className="w-full mt-6">
            Continue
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
      )}

      {/* Step 2: Contact Person Details */}
      {currentStep === REGISTRATION_STEP.ContactPersonDetail && (
        <form onSubmit={handleSubmit(onSubmitStep2)}>
          <div className="space-y-0">
            {/* Contact Name */}
            <div>
              <CustomInput
                label="Contact Name"
                {...register("contactName")}
                required
                placeholder="enter name"
                error={errors.contactName?.message}
              />
            </div>

            {/* Mobile and Email Row */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="fieldset-legend block mb-1 mt-1">
                  Mobile Number
                  <span className="text-red-500">*</span>
                </label>
                <div className="join w-full">
                  <div className="w-36!">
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
                    />
                  </div>
                  <CustomInput
                    {...register("mobile")}
                    {...register("contactmobile")}
                    required
                    placeholder="enter mobile number"
                    error={errors.contactmobile?.message}
                    className="join-item w-full!  rounded-r-lg! border-l-transparent rounded-l-none! "
                  />
                </div>
              </div>
              <div>
                <CustomInput
                  label="Email"
                  {...register("contactEmail")}
                  required
                  placeholder="enter email address"
                  error={errors.contactEmail?.message}
                />
              </div>
            </div>

            {/* Designation */}
            <div>
              <CustomInput
                label="Designation"
                {...register("designation")}
                required
                placeholder="enter designation"
                error={errors.designation?.message}
              />
            </div>

            {/* Authorization Checkbox */}
            <div className="mt-2">
              <CustomCheckbox
                {...register("isAuthorized")}
                label="I am authorized by my organization to submit this registration"
                // error={errors.isAuthorized?.message}
              />
            </div>
          </div>

          <div className="flex gap-4">
            {/* <CustomButton
              type="button"
              onClick={handleBack}
            >
              Back
            </CustomButton> */}
            <CustomButton
              type="submit"
              loading={loading}
              className="w-full mt-6"
              disabled={!watch("isAuthorized")}
            >
              Continue
            </CustomButton>
          </div>
          <div className="">
            <CustomBackButton onClick={handleBack} />
          </div>
        </form>
      )}
    </>
  );
}

export default RegisterOrganization;
