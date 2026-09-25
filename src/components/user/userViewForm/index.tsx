"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import CustomReactSelect from "@/commonUI/ReactSelect";
import CustomTextarea from "@/commonUI/TextArea";
import DocumentUploader from "@/commonUI/DocumentUploader";
import DocumentViewer from "@/commonUI/DocumentViewer";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "@/utils/api";
import { handleServerError, toastAlert } from "@/utils/helpers";
import { is } from "date-fns/locale";
import { IoCloseSharp } from "react-icons/io5";
import { EMAIL_REGEX, MOBILE_REGEX, NODE_API_URL } from "@/utils/constants";
import CustomSwitch from "@/commonUI/Switch";
import KycDocumentUploader from "@/commonUI/KycDocumentUploader";

const organizationSchema = yup.object().shape({
  name: yup.string().required("Organization name is required").trim(),
  mobile: yup
    .string()
    .required("Required")
    .trim()
    .matches(MOBILE_REGEX, "Enter a valid mobile number")
    .max(20, "Please enter valid Mobile number")
    .typeError("Please enter valid Mobile number"),
  mobileCountryCode: yup.string().required("Required").trim(),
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
  reason: yup
    .string()
    .when("KYCStatus", {
      is: (val: string) => val === "Rejected" || val === "Needs Action",
      then: (schema) => schema.required("Please enter reason"),
      otherwise: (schema) => schema.notRequired().trim(),
    })
    .trim(),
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
  mobileCountryCode: yup.string().required("Required").trim(),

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
  KYCStatus: yup.string(),
  reason: yup
    .string()
    .when("KYCStatus", {
      is: (val: string) => val === "Rejected" || val === "Needs Action",
      then: (schema) => schema.required("Please enter reason"),
      otherwise: (schema) => schema.notRequired().trim(),
    })
    .trim(),
});

interface UserViewFormProps {
  data?: any;
  isView?: boolean;
  isEdit?: boolean;
  onClose?: () => void;
  // onSave?: (data: any) => void;
  setRefreshKey?: any;
}

function UserViewForm({
  data,
  isView,
  isEdit,
  setRefreshKey,
  onClose,
  // onSave,
  setIsView,
  setIsEdit,
}: any) {
  const [loading, setLoading] = useState(false);
  // const [currentIsView, setCurrentIsView] = useState(isView);
  // const [currentIsEdit, setCurrentIsEdit] = useState(isEdit);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [countryCodeList, setCountryCodeList] = useState<any>([]);

  // useEffect(() => {
  //   setCurrentIsView(isView);
  //   setCurrentIsEdit(isEdit);
  // }, [isView, isEdit]);

  const [documents, setDocuments] = useState<any>({});

  const typeOptions = [
    { id: "Organization", value: "Organization" },
    { id: "Individual", value: "Individual" },
  ];

  const statusOptions = [
    { id: "active", value: "Active" },
    { id: "inactive", value: "Inactive" },
  ];

  const kycStatusOptions = [
    { id: "Submitted", value: "Submitted" },
    { id: "Approved", value: "Approved" },
    { id: "Rejected", value: "Rejected" },
    { id: "Needs Action", value: "Needs Action" },
    { id: "Not Submitted", value: "Not Submitted" },
  ];

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,

    watch,
    formState: { errors },
  } = useForm<any>({
    resolver: yupResolver(
      data?.userType === "Organization" ? organizationSchema : individualSchema,
    ),

    defaultValues: useMemo(
      () => ({
        userType: data?.userType,
        name: data?.name,
        isActive: data?.isActive,
        reason: data?.reason || "",
        countryId: data?.userCountry?.id || null,
        // stateId: data?.City?.state?.id || null,
        // cityId: data?.City?.id || null,
        address_1: data?.address_1 || "",
        address_2: data?.address_2 || "",
        address_3: data?.address_3 || "",
        mobile: data?.mobile || "",
        mobileCountryCode: data?.mobileCountryCode || "",
        email: data?.email || "",
      }),
      [data],
    ),
  });

  useEffect(() => {
    fetchCountries();
  }, []);

  useEffect(() => {
    if (data) {
      console.log(data);
      reset(data);

      const countryID = data?.userCountry?.id;
      setValue("countryId", countryID);
      if (countryID) {
        fetchStates(countryID);
      }
      const stateID = data.City?.state?.id;
      setValue("stateId", stateID);
      if (stateID) {
        fetchCities(stateID);
      }

      // setDocuments({
      //   registrationCertificate: data?.organizationRegistrationCertificate || null,
      //   organizationAddress: data?.addressProof || null,
      //   addressProof: data?.addressProof || null,
      //   idProof: data?.IDProof || null,
      //   authorityLetter: data?.authorityLetter || null,
      // });
    }
  }, [data]);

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

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);

      // if (Object.keys(documents).length === 0) {
      //   setLoading(false);
      //   return toastAlert(
      //     "error",
      //     "Please select atleast one document to update."
      //   );
      // }

      const formValues: any = {
        // ...values,
        userType: values?.userType,
        name: values?.name,
        countryId: values?.countryId || null,
        // stateId: values?.stateId || null,
        // cityId: values?.cityId || null,
        address_1: values?.address_1 || null,
        address_2: values?.address_2 || null,
        address_3: values?.address_3 || null,
        mobile: values?.mobile || null,
        mobileCountryCode: values?.mobileCountryCode || null,
        email: values?.email || null,
        contactName: values?.contactName || null,
        contactmobile: values?.contactmobile || null,
        contactMobileCountryCode: values?.contactMobileCountryCode || null,
        contactEmail: values?.contactEmail || null,
        designation: values?.designation || null,
        isActive: values.isActive,
        KYCStatus: values.KYCStatus,
        reason: values.reason,
      };

      // const formData = new FormData();

      // Object.keys(documents).forEach((docType: any) => {
      //   const file = documents[docType];
      //   if (file) {
      //     const fieldMapping: { [key: string]: string } = {
      //       registrationCertificate: "organizationRegistrationCertificate",
      //       organizationAddress: "addressProof",
      //       addressProof: "addressProof",
      //       idProof: "IDProof",
      //       authorityLetter: "authorityLetter",
      //     };
      //     const fieldName = fieldMapping[docType] || docType;
      //     formData.append(fieldName, file);
      //   }
      // });

      // Object.keys(formValues).forEach((key: any) => {
      //   formData.append(key, formValues[key]);
      // });

      if (data?.id) {
        const apiRes = await api.put(`/user/updateUser/${data.id}`, formValues);
        if (apiRes?.data?.data) {
          toastAlert("success", apiRes?.data?.msg);
          setRefreshKey((prev: any) => prev + 1);
          // if (onSave) {
          //   onSave(apiRes.data.data);
          // }
          onClose();
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  const handleDocumentDownload = async (documentType: string) => {
    const documentPath = getDocumentPath(documentType);
    if (documentPath) {
      try {
        const fullUrl = `${NODE_API_URL}/static/docsImage/${documentPath}`;

        const response = await fetch(fullUrl);
        if (!response.ok) {
          throw new Error("Failed to fetch document");
        }

        const blob = await response.blob();

        // Create download link
        const link = document.createElement("a");
        const url = window.URL.createObjectURL(blob);
        link.href = url;

        // Extract filename from path or use a default name
        const filename = documentPath.split("/").pop() || `${documentType}.pdf`;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Clean up the blob URL
        window.URL.revokeObjectURL(url);

        toastAlert("success", "Document downloaded successfully.");
      } catch (error) {
        toastAlert("error", "Failed to download document.");
      }
    } else {
      toastAlert("error", "Document not found!");
    }
  };

  const getDocumentPath = (documentType: string): string | null => {
    switch (documentType) {
      case "registrationCertificate":
        return data?.organizationRegistrationCertificate;
      case "organizationAddress":
        return data?.addressProof;
      case "idProof":
        return data?.IDProof;
      case "authorityLetter":
        return data?.authorityLetter;
      default:
        return null;
    }
  };


  return (
    <div className="mx-auto">
      {/* Header */}
      <div className="modalHeader px-6">
        <CustomText className="text-2xl font-bold">
          {isView ? "View " : "Edit "}
        </CustomText>
        <button onClick={onClose} className="closeBtn ">
          <IoCloseSharp className="w-6 h-6" />
        </button>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-0">
        <div className="modalBody">
          <div className="grid  grid-cols-1 gap-8">
            {/* Left Column - Form Fields */}
            <div className="space-y-2">
              {/* Type and Name */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <CustomInput
                    label="Name"
                    {...register("name")}
                    disabled={isView}
                    error={errors.name?.message}
                    value={watch("name")}
                    required
                  />
                </div>
              </div>

              {/* Landline Phone and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="fieldset-legend block mb-1 mt-1">
                    Landline Phone
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="join w-full">
                    <div className="  w-36!">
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
                            },
                          );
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
                      disabled={isView}
                      value={watch("mobile")}
                      error={errors.mobile?.message}
                      className="join-item w-full!  rounded-r-lg! border-l-transparent rounded-l-none! "
                    />
                  </div>
                </div>
                <div>
                  <CustomInput
                    label="Email"
                    {...register("email")}
                    disabled={isView}
                    error={errors.email?.message}
                    required
                    value={watch("email")}
                  />
                </div>
              </div>

              {/* Country, State, City */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full">
                  <CustomReactSelect
                    items={countryList}
                    label="Country"
                    bindName="countryName"
                    bindValue="id"
                    value={watch("countryId")}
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
                        selectedOption?.isdCode,
                      );
                    }}
                    error={errors.countryId?.message}
                    disabled={isView}
                    required
                  />
                </div>
                {/* Address - Full Width */}
                <div className="w-full">
                  <CustomInput
                    label="Address (Unit No, Building Name)"
                    placeholder="enter unit no. and building name"
                    {...register("address_1")}
                    disabled={isView}
                    error={errors.address_1?.message}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <CustomInput
                    label="Address (Street, Area)"
                    placeholder="enter street and area"
                    {...register("address_2")}
                    error={errors.address_2?.message}
                    disabled={isView}
                    required
                  />
                </div>

                <div>
                  <CustomInput
                    label="Address (Landmark)"
                    placeholder="enter landmark"
                    {...register("address_3")}
                    // error={errors.address_3?.message}
                    disabled={isView}
                    // required
                  />
                </div>
              </div>

              {/* Status and KYC Status - Enabled only in Edit mode */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col space-x-2 py-2 justify-center">
                  <Controller
                    name="isActive"
                    control={control}
                    render={({ field }) => (
                      <>
                        <div className="flex items-center gap-3">
                          {/* <CustomText>IsActive ?</CustomText> */}
                          <CustomSwitch
                            label="IsActive ?"
                            id="isActive"
                            checked={field.value}
                            // className="checked:bg-green-500"
                            onChange={() => field.onChange(!field.value)}
                            disabled={isView}
                          />
                        </div>
                      </>
                    )}
                  />
                </div>
                {/* <div>
                  <CustomReactSelect
                    items={kycStatusOptions}
                    label="KYC Status"
                    placeholder="Select KYC Status"
                    bindName="value"
                    bindValue="id"
                    value={watch("KYCStatus")}
                    onChange={(selectedOption) => {
                      setValue("KYCStatus", selectedOption?.id, {
                        shouldValidate: true,
                      });
                    }}
                    error={errors.KYCStatus?.message}
                    disabled={isView}
                    required
                  />
                </div> */}
              </div>

              {/* Reason - Enabled only in Edit mode */}
              <div className="">
                <CustomTextarea
                  label="Reason"
                  {...register("reason")}
                  placeholder="Enter reason"
                  disabled={isView}
                  error={errors.reason?.message}
                  className="w-full disabled:resize-none disabled:max-h-[300px]"
                  required={
                    watch("KYCStatus") === "Rejected" ||
                    watch("KYCStatus") === "Needs Action"
                  }
                  // value={data?.reason}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="modalFooter flex justify-between items-end">
          <CustomButton
            type="button"
            className="cancelBtn border-error text-error"
            onClick={onClose}
          >
            Cancel
          </CustomButton>

          {isEdit && (
            <CustomButton
              type="submit"
              className="px-6 py-2 bg-primary text-white hover:bg-primary/90"
              loading={loading}
            >
              Save Changes
            </CustomButton>
          )}

          {isView && (
            <CustomButton
              type="button"
              className="px-6 py-2 bg-primary text-white hover:bg-primary/90"
              onClick={() => {
                setIsView(false);
                setIsEdit(true);
              }}
            >
              Edit
            </CustomButton>
          )}
        </div>
      </form>
    </div>
  );
}

export default UserViewForm;
