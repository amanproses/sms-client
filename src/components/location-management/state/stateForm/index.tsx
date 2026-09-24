"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import { RxCross2 } from "react-icons/rx";
import CustomSelect from "@/commonUI/Select";
import CustomReactSelect from "@/commonUI/ReactSelect";
import { handleServerError, toastAlert } from "@/utils/helpers";
import api from "@/utils/api";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomSwitch from "@/commonUI/Switch";

const schema = yup.object().shape({
  stateName: yup.string().trim().required("State name is required"),
  countryId: yup.string().required("Country is required"),
  isActive: yup.boolean(),
});
interface StateFormProps {
  data?: any;
  isView?: boolean;
  isEdit?: boolean;
  onClose: () => void;
  toggleForm: (pageType: any) => void;
  showInvCloseModal: () => void;
  setRefreshKey: any;
}
function StateForm({
  data,
  isView = false,
  isEdit = false,
  onClose,
  setRefreshKey,
  toggleForm,
  showInvCloseModal,
}: StateFormProps) {
  const [loading, setLoading] = useState(false);
  const [countryList, setCountryList] = useState([]);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    //@ts-ignore
    resolver: yupResolver(schema),
    defaultValues: useMemo(() => {
      return {
        stateName: data?.stateName,
        countryId: data?.countryId,
        isActive: data?.isActive,
      };
    }, [data]),
  });
  useEffect(() => {
    if (data) {
      setValue("stateName", data.stateName || "");
      setValue("countryId", data.countryId || "");
    }
  }, [data, setValue]);

  useEffect(() => {
    getCountryList();
  }, []);

  useEffect(() => {
    if (data) {
      setValue("stateName", data.stateName || "");
      // setValue("countryId", data.countryId || "");
    }
  }, [data, setValue]);

  useEffect(() => {
    if (!data) {
      reset({
        stateName: null,
        isActive: true,
      });
    }
  }, [data, reset]);

  const getCountryList = async () => {
    try {
      const apiRes = await api.get("/country/getAllActiveCountry");
      const result = apiRes?.data?.data;
      if (result) {
        setCountryList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const goToList = () => {
    toggleForm("list");
    showInvCloseModal();
    reset({
      stateName: "",
      countryId: "",
    });
  };

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);
      if (data?.id) {
        const apiRes = await api.put(`/state/updateState/${data.id}`, values);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
        }
      } else {
        const apiRes = await api.post("/state/addState", values);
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
    onClose();
  };

  return (
    <>
      {/* Modal Header */}
      <div className="modalHeader">
        <CustomText className="modalTitle">
          {data ? (isView ? "View State" : "Edit State") : "Add State"}
        </CustomText>
        <button onClick={handleClose} className="closeBtn">
          <RxCross2 className="w-5 h-5" />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="modalBody space-y-4">
          {/* Country and State Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Select Country */}
            <div>
              <CustomReactSelect
                label="Select Country"
                {...register("countryId", {
                  required: "Country is required",
                })}
                disabled={isView}
                items={countryList}
                bindValue="id"
                bindName="countryName"
                placeholder="Select Country"
                className="w-full "
                onChange={(selectedOption) => {
                  setValue("countryId", selectedOption?.id || "");
                }}
                value={watch("countryId")}
                error={errors.countryId?.message}
                required
              />
          
            </div>

            {/* Enter State */}
            <div>
              <CustomInput
                label="Enter State"
                {...register("stateName", {
                  required: "State name is required",
                })}
                placeholder="Enter State"
                disabled={isView}
                error={errors.stateName?.message}
                className="w-full"
                required
              />
            </div>
          </div>
          <div>
            {(isEdit || isView) && (
            <div className="col-span-2">
              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center gap-3">
                    {/* <CustomText>IsActive ?</CustomText> */}
                    <CustomSwitch
                      id="isActive"
                      label="IsActive ?"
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
        </div>

        {/* Modal Footer */}
        <div className="modalFooter">
          <CustomButton
            type="button"
            className="cancelBtn !border-error !text-error"
            onClick={handleClose}
          >
            Cancel
          </CustomButton>
          {!isView && (
            <CustomButton
              type="submit"
              className="px-6 py-2 bg-primary hover:bg-primary/90"
              loading={loading}
            >
              {data ? "Update State" : "Add State"}
            </CustomButton>
          )}
        </div>
      </form>
    </>
  );
}

export default StateForm;
