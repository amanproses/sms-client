"use client";

import React, { useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import CustomCheckbox from "@/commonUI/CheckBox";
import { RxCross2 } from "react-icons/rx";
import { handleServerError, toastAlert } from "@/utils/helpers";
import api from "@/utils/api";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomSwitch from "@/commonUI/Switch";

const schema = yup.object().shape({
  countryName: yup.string().trim().required("Country Name is required"),
  isActive: yup.boolean(),
});
interface CountryFormProps {
  data: any;
  isView?: boolean;

  isEdit?: boolean;
  toggleForm: (pageType: any) => void;
  showInvCloseModal: () => void;
  setRefreshKey: any;
  
}

function CountryForm({
  data,
  isView,
  isEdit,
  setRefreshKey,

  toggleForm,
  showInvCloseModal,
}: CountryFormProps) {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
     resolver: yupResolver(schema),
    defaultValues: {
      countryName: "",
    },
  });

  useEffect(() => {
    if (data) {
      setValue("countryName", data.countryName || "");
      setValue("isActive", data.isActive ?? true);
    }
  }, [data, setValue]);

   const goToList = () => {
    toggleForm("list");
    showInvCloseModal();
    reset({
      countryName: '',
      
    });
  };


  const onSubmit = async (values: any) => {
    try {
      setLoading(true);
      if (data?.id) {
        const apiRes = await api.put(`/country/updateCountry/${data.id}`, values);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
        }
         
      } else {
        const apiRes = await api.post("/country/addCountry", values);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
        }
      }

      setLoading(false);
     
         goToList();
      setRefreshKey((prev: any) => prev + 1);
    } catch (error) {
      setLoading(false);
      handleServerError(error);
    }
  };

  const handleClose = () => {
    reset();
 toggleForm("list");  };

  return (
    <>
      {/* Modal Header */}
      
      <div className="modalHeader">
        <CustomText className="modalTitle">
          {data ? (isView ? "View Country" : "Edit Country") : "Add Country"}
        </CustomText>
        <button
           onClick={showInvCloseModal}
          className="closeBtn"
        >
          <RxCross2 className="w-5 h-5" />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="modalBody space-y-4">
          {/* Country Name */}
          <div>
            <CustomInput
              label="Enter Country "
              {...register("countryName", {
                required: "Country name is required",
              })}
              placeholder="Enter country name"
              disabled={isView}
              error={errors.countryName?.message}
              className="w-full"
              required
            />
          </div>

          {/* Status Toggle - Only show for Edit and View */}
          {(isEdit || isView) && (
            <div className="col-span-2">
              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center gap-3">
                    {/* <CustomText>IsActive ?</CustomText> */}
                    <CustomSwitch
                      label="IsActive ?"
                      id="isActive"
                      // {...field}
                      checked={field.value}
                      className="checked:bg-green-500"
                      onChange={() => field.onChange(!field.value)}
                      disabled={isView}
                      
                    />
                  </div>
                )}
              />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="modalFooter">
          <CustomButton
            type="button"
            className="cancelBtn !border-error !text-error"
            onClick={showInvCloseModal}
          >
            Cancel
          </CustomButton>
          {!isView && (
            <CustomButton
              type="submit"
              className="px-6 py-2 bg-primary hover:bg-primary/90"
              loading={loading}
            >
              {data ? "Update Country" : "Add Country"}
            </CustomButton>
          )}
        </div>
      </form>
    </>
  );
}

export default CountryForm;






