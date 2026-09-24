"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomText from "@/commonUI/Text";
import { RxCross2 } from "react-icons/rx";
import CustomSelect from "@/commonUI/Select";
import CustomReactSelect from "@/commonUI/ReactSelect";
import api from "@/utils/api";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { handleServerError, toastAlert } from "@/utils/helpers";

const schema = yup.object().shape({
  CountryID: yup.string().required("Country is required"),
  stateID: yup.string().required("State is required"),
  cityID: yup.string().required("City is required"),
  beachName: yup.string().trim().required("Beach name is required"),
  latitude: yup.string().required("Latitude is required"),
  longitude: yup.string().required("Longitude is required"),
});

interface LocationFormProps {
  data?: any;
  isView?: boolean;
  isEdit?: boolean;
  onClose: () => void;
  toggleForm: (pageType: any) => void;
  showInvCloseModal: () => void;
  setRefreshKey: any;
}



function LocationForm({
  data,
  isView = false,
  isEdit = false,
  onClose,
  setRefreshKey,
  toggleForm,
  showInvCloseModal,
}: LocationFormProps) {
  const [loading, setLoading] = useState(false);
 
  const [countryList, setCountryList] = useState<any[]>([]);
  const [stateList, setStateList] = useState<any[]>([]);
  const [cityList, setCityList] = useState<any[]>([]);

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: useMemo(
      () => ({
        CountryID: data?.country?.id,
        stateID: data?.state?.id,
        cityID: data?.city?.id,
        beachName: data?.beachName,
        latitude: data?.latitude,
        longitude: data?.longitude,
      }),
      [data]
    ),
  });

   useEffect(() => {
      if (!data) {
        reset({
          CountryID: null,
          stateID: null,
          cityID: null,
          beachName: null,
          latitude: null,
          longitude: null,
        });
      }
    }, [data, reset]);

  useEffect(() => {
    getCountryList();
  }, []);

  // useEffect(() => {
  //   if (data) {
  //     setValue("beachName", data.beachName || "");
  //     setValue("latitude", data.latitude || "");
  //     setValue("longitude", data.longitude || "");
      
  //     const countryId = data["city.state.country.id"];
  //     if (countryId) {
  //       setValue("CountryID", countryId);
  //       getStateList(countryId).then(() => {
  //         const stateId = data["city.state.id"];
  //         if (stateId) {
  //           setValue("stateID", stateId);
  //           getCityList(stateId).then(() => {
  //             const cityId = data["city.id"];
  //             if (cityId) {
  //               setValue("cityID", cityId);
  //             }
  //           });
  //         }
  //       });
  //     }
  //   }
  // }, [data, setValue]);
  
    useEffect(() => {
      if (data) {
        // console.log("Location data:", data);
        
        setValue("beachName", data.beachName || "");
        setValue("latitude", data.latitude || "");
        setValue("longitude", data.longitude || "");
        
        
        setValue("cityID", data.city?.id || "");
        setValue("stateID", data.city?.state?.id || "");
        setValue("CountryID", data.city?.state?.country?.id || "");
        
        
        const countryId = data.city?.state?.country?.id;
        if (countryId) {
          getStateList(countryId).then(() => {
            const stateId = data.city?.state?.id;
            if (stateId) {
              getCityList(stateId);
            }
          });
        }
      }
    }, [data, setValue]);

  const goToList = () => {
    toggleForm("list");
    showInvCloseModal();
    reset({
      stateID: "",
      CountryID: "",
      cityID: "",
      beachName: "",
      latitude: "",
      longitude: "",

    });
  };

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

  const getStateList = async (CountryID: string) => {
    try {
      const apiRes = await api.get(`/state/getAllActiveState/${CountryID}`);
      const result = apiRes?.data?.data;
      if (result) {
        setStateList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const getCityList = async (stateID: string) => {
    try {
      const apiRes = await api.get(`/city/getAllActiveCity/${stateID}`);
      const result = apiRes?.data?.data;
      if (result) {
        setCityList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  // Removed duplicate useEffect as we're now handling all form value setting in the main useEffect

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);
      
      const payload = {
        beachName: values.beachName,
        cityID: parseInt(values.cityID),
        stateID: parseInt(values.stateID),
        CountryID: parseInt(values.CountryID),
        latitude: parseFloat(values.latitude),
        longitude: parseFloat(values.longitude),
        status: true
      };

      if (data?.id) {
        const apiRes = await api.put(`/location/updateLocation/${data.id}`, payload);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
        }
      } else {
        const apiRes = await api.post("/location/addLocation", payload);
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
          {data ? (isView ? "View Location" : "Edit Location") : "Add Location"}
        </CustomText>
        <button onClick={handleClose} className="closeBtn">
          <RxCross2 className="w-5 h-5" />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="modalBody space-y-4">
          {/* Select Country */}
          <div>
            <CustomReactSelect
              {...register("CountryID")}
              label={"Select Country"}
              disabled={isView}
              items={countryList}
              bindValue="id"
              bindName="countryName"
              placeholder="Select Country"
              onChange={(selectedOption) => {
                setValue("CountryID", selectedOption?.id, {
                  shouldValidate: true,
                });
               
                if (selectedOption?.id) {
                  getStateList(selectedOption.id);
                }
              }}
              value={watch("CountryID")}
              error={errors.CountryID?.message}
              required
            />

           
          </div>

          {/* State and City Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Select State */}
            <div>
              <CustomReactSelect
                label="Select State"
                {...register("stateID")}
                disabled={isView || !watch("CountryID")}
                items={stateList}
                bindValue="id"
                bindName="stateName"
                placeholder="Select State"
                onChange={(selectedOption) => {
                  setValue("stateID", selectedOption?.id, {
                    shouldValidate: true,
                  });
                  setValue("cityID", "");
                  setCityList([]);
                  if (selectedOption?.id) {
                    getCityList(selectedOption.id);
                  }
                }}
                value={watch("stateID")}
                error={errors.stateID?.message}
                required
              />
            </div>

            {/* Select City */}
            <div>
              <CustomReactSelect
                label="Select City"
                {...register("cityID")}
                disabled={isView || !watch("stateID")}
                items={cityList}
                bindValue="id"
                bindName="cityName"
                placeholder="Select City"
                onChange={(selectedOption) => {
                  setValue("cityID", selectedOption?.id, {
                    shouldValidate: true,
                  });
                }}
                value={watch("cityID")}
                error={errors.cityID?.message}
                required
              />
            </div>
          </div>

          {/* Beach Name */}
          <div>
            <CustomInput
              label="Beach Name"
              {...register("beachName", {
                required: "Beach name is required",
              })}
              placeholder="Enter Beach Name"
              disabled={isView}
              error={errors.beachName?.message}
              className="w-full"
              required
            />
          </div>

          {/* Coordinates Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Latitude */}
            <div>
              <CustomInput
                label="Enter Coordinates"
                {...register("latitude", {
                  required: "Latitude is required",
                  pattern: {
                    value: /^-?([1-8]?[1-9]|[1-9]0)\.{1}\d{1,6}$/,
                    message: "Enter valid latitude",
                  },
                  
                })}
                placeholder="Enter Latitude"
                disabled={isView}
                error={errors.latitude?.message}
                className="w-full"
                required
              />
            </div>

            {/* Longitude */}
            <div>
              <CustomInput
                label=" "
                {...register("longitude", {
                  required: "Longitude is required",
                  pattern: {
                    value:
                      /^-?([1]?[1-7][1-9]|[1]?[1-8][0]|[1-9]?[0-9])\.{1}\d{1,6}$/,
                    message: "Enter valid longitude",
                  },
                })}
                placeholder="Enter Longitude"
                disabled={isView}
                error={errors.longitude?.message}
                className="w-full"
              />
            </div>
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
              {data ? "Update Location" : "Add Beach"}
            </CustomButton>
          )}
        </div>
      </form>
    </>
  );
}

export default LocationForm;


