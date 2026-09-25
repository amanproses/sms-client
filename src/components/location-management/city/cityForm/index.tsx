"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import CustomSelect from "@/commonUI/Select";
import { RxCross2 } from "react-icons/rx";
import CustomReactSelect from "@/commonUI/ReactSelect";
import api from "@/utils/api";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { handleServerError, toastAlert } from "@/utils/helpers";
import CustomSwitch from "@/commonUI/Switch";

const schema = yup.object().shape({
  cityName: yup.string().trim().required("City name is required"),
  countryId: yup.string().trim().required("Country is required"),
  stateId: yup.string().required("State is required"),
  isActive: yup.boolean(),
});

interface CityFormProps {
  data?: any;
  isView?: boolean;
  isEdit?: boolean;
  onClose: () => void;
  toggleForm: (pageType: any) => void;
  showInvCloseModal: () => void;
  setRefreshKey: any;
}

const mockCountries = [
  { value: "1", label: "United States" },
  { value: "2", label: "Canada" },
  { value: "3", label: "Australia" },
];

const mockStates = [
  { value: "1", label: "California", countryId: "1" },
  { value: "2", label: "Texas", countryId: "1" },
  { value: "3", label: "Ontario", countryId: "2" },
  { value: "4", label: "New South Wales", countryId: "3" },
];

function CityForm({
  data,
  isView,
  isEdit,
  onClose,
  toggleForm,
  showInvCloseModal,
  setRefreshKey,
}: CityFormProps) {
  const [loading, setLoading] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: useMemo(() => {
      return {
        cityName: data?.cityName,
        countryId: data?.state?.country?.id,
        stateId: data?.stateId,
        isActive: data?.isActive,
      };
    }, [data]),
  });

    useEffect(() => {
    if (!data) {
      reset({
        cityName: null,
        countryId: null,
        stateId: null,
        isActive: true,
      });
    }
  }, [data, reset]);

  useEffect(() => {
    getCountryList();
  }, []);

  useEffect(() => {
    const countryID = data?.state?.country?.id;
    if (countryID) {
      getStateList(countryID);
    }
  }, [data]);



  // const goToList = () => {
  //   toggleForm("list");
  //   showInvCloseModal();
  //   reset({
  //     cityName: '',
  //     countryId: '',
  //     stateId: '',
  //   });
  // };

  useEffect(() => {
    if (data) {
    
      // debugger
      setValue("cityName", data.cityName || "");
      setValue("countryId", data?.["state.country.id"] || "");
      setValue("stateId", data.stateId || "");
      
    
    }
  }, [data, setValue]);

  useEffect(() => {
    getCountryList();
  }, []);

  useEffect(() => {
    const countryID = data?.["state.country.id"];
    if (countryID) {
      getStateList(countryID);
    }
  }, [data]);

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
  const getStateList = async (countryID: string) => {
    try {
      const apiRes = await api.get(`/state/getAllActiveState/${countryID}`);
      const result = apiRes?.data?.data;
      if (result) {
        setStateList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);
      if (data?.id) {
        const apiRes = await api.put(`/city/updateCity/${data.id}`, values);
        const result = apiRes?.data?.data;
        // console.log(apiRes, "apiRes");
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
        }
      } else {
        const apiRes = await api.post("/city/addCity", values);
        const result = apiRes?.data?.data;
        // console.log(apiRes, "apiRes");
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
        }
      }
      setLoading(false);

      goToList();
      setRefreshKey((prev: any) => prev + 1);
    } catch (error) {
      handleServerError(error);
    }
  };
  const goToList = () => {
    toggleForm("list");
    showInvCloseModal();
    reset({
      cityName: null,
      countryId: null,
      stateId: null,
      isActive: true, 
    });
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
          {data ? (isView ? "View City" : "Edit City") : "Add City"}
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
                label={"Select Country"}
                {...register("countryId", {
                  required: "Country is required",
                })}
                disabled={isView}
                items={countryList}
                bindValue="id"
                bindName="countryName"
                placeholder="Select Country"
                onChange={(selectedOption) => {
                  setValue("countryId", selectedOption?.id, {
                    shouldValidate: true,
                  });
                 
                  getStateList(selectedOption?.id);
                 
                }}
                value={watch("countryId")}
                required
                error={errors.countryId?.message}
              />
            </div>

            {/* Select State */}
            <div>
              <CustomReactSelect
                label={"Select State"}
                {...register("stateId", {
                  required: "State is required",
                })}
                disabled={isView || !watch("countryId")}
                items={stateList}
                bindValue="id"
                bindName="stateName"
                placeholder="Select State"
                onChange={(selectedOption) => {
                  setValue("stateId", selectedOption?.id, {
                    shouldValidate: true,
                  });
                }}
                value={watch("stateId")}
                required
                error={errors.stateId?.message}

              />
            </div>
          </div>

          {/* City Name */}
          <div>
            <CustomInput
              label="Enter City"
              {...register("cityName", {
                required: "City name is required",
              })}
              placeholder="Enter City"
              disabled={isView}
              error={errors.cityName?.message}
              className="w-full"
              required
            />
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
              {data ? "Update City" : "Add City"}
            </CustomButton>
          )}
        </div>
      </form>
    </>
  );
}

export default CityForm;





