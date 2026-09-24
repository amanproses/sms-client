"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomInput from "@/commonUI/Input";
import CustomReactSelect from "@/commonUI/ReactSelect";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import DocumentViewer from "@/commonUI/DocumentViewer";
import { getLsUser } from "@/services/localStorageService";
import { toastAlert } from "@/utils/helpers";
import api from "@/utils/api";
import { handleServerError } from "@/utils/helpers";
import { EMAIL_REGEX, MOBILE_REGEX } from "@/utils/constants";

const phoneRegExp = /^\d{10}$/;

// Organization schema (current fields)
const organizationSchema = yup.object({
  name: yup.string().required("Organization name is required").trim(),
  mobile: yup
    .string()
    .required("Required")
    .trim()
    .matches(MOBILE_REGEX, "Enter a valid mobile number")
    .max(20, "Please enter valid Mobile number")
    .typeError("Please enter valid Mobile number"),
  mobileCountryCode: yup
    .string()
    .required("Required")
    .trim(),
  email: yup
    .string()
    .required("Required")
    .email("Invalid Email")
    .trim()
    .matches(EMAIL_REGEX, "Invalid Email "),
  countryId: yup.number().required("Country is required"),
  // stateId: yup.number().required("State is required"),
  // cityId: yup.number().required("City is required"),
  address_1: yup.string().required("Unit address is required").trim(),
  address_2: yup.string().required("Street address is required").trim(),
  address_3: yup.string().optional().trim(),
  contactName: yup.string().required("Contact name is required").trim(),
  contactmobile: yup
    .string()
    .required("Mobile number is required")
    .matches(MOBILE_REGEX, "Enter a valid 10-digit mobile number")
    .max(20, "Please enter valid Mobile number")
    .trim()
    .typeError("Please enter valid Mobile number"),
  contactMobileCountryCode: yup
    .string()
    .required("Required")
    .trim()
    .max(15, "Please enter valid code"),
  contactEmail: yup
    .string()
    .required("Required")
    .email("Invalid Email")
    .matches(EMAIL_REGEX, "Invalid Email "),
  designation: yup.string().required("Designation is required").trim(),
});

// Individual schema (from registerYourself)
const individualSchema = yup.object({
  name: yup.string().required("Name is required").trim(),
  mobile: yup
    .string()
    .required("Required")
    .matches(MOBILE_REGEX, "Enter a valid mobile number")
    .max(20, "Please enter valid Mobile number")
    .typeError("Please enter valid Mobile number")
    .trim(),
  mobileCountryCode: yup
    .string()
    .required("Required")
    .trim(),

  email: yup
    .string()
    .required("Required")
    .email("Invalid Email")
    .matches(EMAIL_REGEX, "Invalid Email ")
    .trim(),

  countryId: yup.number().required("Country is required"),
  // stateId: yup.number().required("State is required"),
  // cityId: yup.number().required("City is required"),
  address_1: yup.string().required("Unit address is required").trim(),
  address_2: yup.string().required("Street address is required").trim(),
  address_3: yup.string().optional().trim(),
});

function PersonalInformation({ userData, isOrganization }: any) {
  const [loading, setLoading] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [countryCodeList, setCountryCodeList] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<any>({
    resolver: yupResolver(
      isOrganization ? organizationSchema : individualSchema
    ),
    defaultValues: useMemo(
      () => ({
        // Organization default values
        userType: userData?.userType,
        name: userData?.name || "",
        mobile: userData?.mobile || "",
        mobileCountryCode: userData?.mobileCountryCode || "",
        email: userData?.email || "",
        countryId: userData?.City?.state?.country?.id || null,
        stateId: userData?.City?.state?.id || null,
        cityId: userData?.City?.id || null,
        address_1: userData?.address_1 || "",
        address_2: userData?.address_2 || "",
        address_3: userData?.address_3 || "",
        contactName: userData?.contactName || "",
        contactmobile: userData?.contactmobile || "",
        contactMobileCountryCode: userData?.contactMobileCountryCode || "",
        contactEmail: userData?.contactEmail || "",
        designation: userData?.designation || "",
      }),
      [userData]
    ),
  });

  // console.log(userData, "userDatauserData");

  useEffect(() => {
    fetchCountries();
  }, []);

  useEffect(() => {
    if (userData) {
      reset(userData);

      const countryID = userData.City?.state?.country?.id;
      setValue("countryId", countryID);
      if (countryID) {
        fetchStates(countryID);
      }
      const stateID = userData.City?.state?.id;
      setValue("stateId", stateID);
      if (stateID) {
        fetchCities(stateID);
      }
    }
  }, [userData]);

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

  const onSubmit = async (data: any) => {
    // console.log({ userData, data }, "data>>>>>>>>>>>>>>>>>>>>>>>>>>>>");
    setLoading(true);
    try {
      let finalData = {
        ...data,
        userType: userData?.userType,
      };

      // console.log(finalData, "finalDatafinalData");

      let result: any;
      let res: any;

      if (userData?.id) {
        delete finalData.KYCStatus;
        result = await api.put(`/user/updateUser/${userData.id}`, finalData);
        res = {
          ...result.data.data,
          countryId: data.countryId,
          stateId: data.stateId,
          cityId: data.cityId,
        };
      }

      if (res) {
        toastAlert("success", "Personal information updated successfully.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      handleServerError(error);
    } finally {
      setLoading(false);
    }
  };

  // console.log(watch("mobileCountryCode"), "mobileCountryCode");

  return (
    <div className="lg:w-[60%] lg:border-r lg:pr-5 border-stroke-color">
      {/* <div>
        <CustomText className="text-sm text-red-600 mb-6">
          Note: You will not have any access until your KYC is approved.
        </CustomText>
      </div> */}

      {/* Personal Information Section */}
      <div className="mb-2">
        <div>
          <div className="min-w-[20%]">
            <CustomText className="text-lg font-semibold text-gray-800 mb-6">
              Personal Information
            </CustomText>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 w-full">
            {/* First Row */}
            <div className="flex flex-col md:flex-row gap-4 w-full">
              <div className="w-full">
                <CustomInput
                  label="Type"
                  value={watch("userType")}
                  disabled={true}
                  required
                />
              </div>
              <div className="w-full">
                <CustomInput
                  label="Name"
                  placeholder="enter organization name"
                  {...register("name")}
                  error={errors.name?.message}
                  required
                  disabled={userData?.KYCStatus === "Approved"}
                />
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4 w-full">
              <div className="w-full">
                {userData?.userType === "Individual" ? (
                  <div>
                    <label className="fieldset-legend block mb-1 mt-1">
                      Mobile Number
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="join w-full">
                      <div className="w-36">
                        <CustomReactSelect
                          placeholder="select"
                          items={countryCodeList}
                          bindName="countryCode"
                          bindValue="isdCode"
                          {...register("mobileCountryCode")}
                          onChange={(selectedOption) => {
                            setValue(
                              "mobileCountryCode",
                              selectedOption?.isdCode,
                              {
                                shouldValidate: true,
                              }
                            );
                          }}
                          value={watch("mobileCountryCode")}
                          error={errors.mobileCountryCode?.message}
                          disabled={userData?.KYCStatus === "Approved"}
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
                        disabled={userData?.KYCStatus === "Approved"}
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="fieldset-legend block mb-1 mt-1">
                      Landline Phone
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="join w-full">
                      <div className="w-36">
                        <CustomReactSelect
                          placeholder="select"
                          items={countryCodeList}
                          bindName="countryCode"
                          bindValue="isdCode"
                          {...register("mobileCountryCode")}
                          onChange={(selectedOption) => {
                            setValue(
                              "mobileCountryCode",
                              selectedOption?.isdCode,
                              {
                                shouldValidate: true,
                              }
                            );
                          }}
                          value={watch("mobileCountryCode")}
                          error={errors.mobileCountryCode?.message}
                          required
                          className="join-item rounded-r-none! border-r-0! rounded-l-lg! "
                          disabled={userData?.KYCStatus === "Approved"}
                        />
                      </div>

                      <CustomInput
                        {...register("mobile")}
                        required
                        placeholder="enter phone number"
                        error={errors.mobile?.message}
                        className="join-item w-full!  rounded-r-lg! border-l-transparent rounded-l-none! "
                        disabled={userData?.KYCStatus === "Approved"}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="w-full">
                <CustomInput
                  label="Email"
                  placeholder="enter email address"
                  {...register("email")}
                  error={errors.email?.message}
                  required
                  disabled={userData?.KYCStatus === "Approved"}
                />
              </div>
            </div>

            {/* Second Row */}
            <div className="flex flex-col md:flex-row gap-4 w-full">
              <div className="w-full">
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
                    setValue("stateId", null);
                    setValue("cityId", null);
                    fetchStates(selectedOption?.id);
                    // setValue("mobileCountryCode", selectedOption?.isdCode);
                    setValue(
                      "contactMobileCountryCode",
                      selectedOption?.isdCode
                    );
                  }}
                  value={watch("countryId")}
                  error={errors.countryId?.message}
                  disabled={userData?.KYCStatus === "Approved"}
                  required
                />
              </div>
              {/* <div className="w-full">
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
                  disabled={userData?.KYCStatus === "Approved"}
                />
              </div>
              <div className="w-full">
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
                  disabled={userData?.KYCStatus === "Approved"}
                />
              </div> */}
            </div>

            {/* Third Row */}
            <div className="flex flex-col md:flex-row gap-4 w-full">
              <div className="w-full">
                <CustomInput
                  label="Address (Unit No, Building Name)"
                  placeholder="enter unit no. and building name"
                  {...register("address_1")}
                  error={errors.address_1?.message}
                  required
                  disabled={userData?.KYCStatus === "Approved"}
                />
              </div>
              <div className="w-full">
                <CustomInput
                  label="Address (Street, Area)"
                  placeholder="enter street and area"
                  {...register("address_2")}
                  error={errors.address_2?.message}
                  required
                  disabled={userData?.KYCStatus === "Approved"}
                />
              </div>
              <div className="w-full">
                <CustomInput
                  label="Address (Landmark)"
                  placeholder="enter landmark"
                  {...register("address_3")}
                  error={errors.address_3?.message}
                  disabled={userData?.KYCStatus === "Approved"}
                />
              </div>
            </div>

            {/* Fifth Row */}
            {isOrganization && (
              <>
                <div className="flex flex-col md:flex-row gap-4 w-full">
                  <div className="w-full">
                    <CustomInput
                      label="Contact Name"
                      placeholder="enter organization name"
                      {...register("contactName")}
                      error={errors.contactName?.message}
                      required
                      disabled={userData?.KYCStatus === "Approved"}
                    />
                  </div>
                  <div className="w-full">
                    <label className="fieldset-legend block mb-1 mt-1">
                      Mobile Number
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="join w-full">
                      <div className="w-36!">
                        {/* <CustomInput
                          // label="Mobile Number"
                          {...register("contactMobileCountryCode")}
                          required
                          placeholder="code"
                          error={errors.contactMobileCountryCode?.message}
                          className="join-item !rounded-r-none !border-r-0"
                          disabled={userData?.KYCStatus === "Approved"}
                        /> */}
                        <CustomReactSelect
                          placeholder="select"
                          items={countryCodeList}
                          bindName="countryCode"
                          bindValue="isdCode"
                          {...register("mobileCountryCode")}
                          onChange={(selectedOption) => {
                         
                            setValue(
                              "mobileCountryCode",
                              selectedOption?.isdCode,
                              {
                                shouldValidate: true,
                              }
                            );
                          }}
                          value={watch("mobileCountryCode")}
                          error={errors.mobileCountryCode?.message}
                             disabled={userData?.KYCStatus === "Approved"}
                          required
                             className="join-item rounded-r-none! border-r-0! rounded-l-lg! "
                        />
                      </div>
                      <CustomInput
                        {...register("contactmobile")}
                        required
                        placeholder="enter mobile number"
                        error={errors.contactmobile?.message}
                        className="join-item w-full!  rounded-r-lg! border-l-transparent rounded-l-none! "
                        disabled={userData?.KYCStatus === "Approved"}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-4 w-full">
                  <div className="w-full">
                    <CustomInput
                      label="Contact Email"
                      placeholder="enter contact email address"
                      {...register("contactEmail")}
                      error={errors.contactEmail?.message}
                      required
                      disabled={userData?.KYCStatus === "Approved"}
                    />
                  </div>
                  <div className="w-full">
                    <CustomInput
                      label="Designation"
                      placeholder="enter designation"
                      {...register("designation")}
                      error={errors.designation?.message}
                      required
                      disabled={userData?.KYCStatus === "Approved"}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Update Button */}
            {userData?.KYCStatus !== "Approved" && (
              <div className="flex justify-end pt-4">
                <CustomButton
                  type="submit"
                  loading={loading}
                  className="bg-primary text-white px-8 py-2 rounded-lg hover:bg-primary/90"
                  disabled={userData?.KYCStatus === "Approved"}
                >
                  Update
                </CustomButton>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default PersonalInformation;
