import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomReactSelect from "@/commonUI/ReactSelect";
import CustomSwitch from "@/commonUI/Switch";
import CustomText from "@/commonUI/Text";
import api from "@/utils/api";
import { handleServerError, toastAlert } from "@/utils/helpers";
import { yupResolver } from "@hookform/resolvers/yup";
import { set } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";
import * as yup from "yup";

interface ItemCategoryFormProps {
  data?: any;
  isView?: boolean;
  isEdit?: boolean;
  onClose: () => void;
  toggleForm: (pageType: any) => void;
  showCategoryCloseModal: () => void;
  setRefreshKey: any;
}
const schema = yup.object().shape({
  itemCategoryName: yup
    .string()
    .required("Item category name is required")
    .trim()
  ,
  expirydays: yup.string().required("Expirydays is required").trim(),
  isActive: yup.boolean().required("Status is required"),
  activityTypeID: yup.number().required("Activity type is required").typeError("Activity type is required"),
});
export default function ItemCategoryForm({
  data,
  isView = false,
  isEdit = false,
  onClose,
  setRefreshKey,
  toggleForm,
  showCategoryCloseModal,
}: ItemCategoryFormProps) {
  const [loading, setLoading] = useState(false);
  const [activityTypeList, setActivityTypeList] = useState<any[]>([]);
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
        itemCategoryName: data?.itemCategoryName || "",
        expirydays: data?.expirydays || "",
        isActive: data?.isActive ?? true,
        activityTypeID: data?.activityTypeID || "",
      }),
      [data]
    ),
  });


  const handleClose = () => {
    reset();
    onClose();
  };

  useEffect(() => {
    getActivityType();
  }, []);

  useEffect(() => {
    if (data) {
      setValue("itemCategoryName", data.itemCategoryName || "");
      setValue("expirydays", data.expirydays || "");
      setValue("isActive", data.isActive ?? true);
      setValue("activityTypeID", data.activityTypeID || "");
    }
  }, [data, setValue]);

  const getActivityType = async () => {
    try {
      const apiRes = await api.get(`/activity-type/getActiveActivityType`);
      const result = apiRes?.data?.data;
      if (result) {
        setActivityTypeList(result);
       
      }
    } catch (error) {
      handleServerError(error);
    }
  };
  const onSubmit = async (values: any) => {
    
    setLoading(true);
    try {
      if (data?.id) {
        const apiRes = await api.put(
          `/item-category/updateItemCategory/${data.id}`,
          values
        );
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
        }
      } else {
        const apiRes = await api.post("/item-category/addItemCategory", values);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
        }
      }
    } catch (error: any) {
      console.error(error);
      toastAlert("error", error.msg);
    }
    setLoading(false);
    setRefreshKey((prev: any) => prev + 1);
    reset();
    onClose();
  };

  return (
    <>
      <div className="modalHeader">
        <CustomText className="modalTitle">
          {data
            ? isView
              ? "View Item Category"
              : "Edit Item Category"
            : "Add Item Category"}
        </CustomText>
        <button onClick={handleClose} className="closeBtn">
          <RxCross2 className="w-5 h-5" />
        </button>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="modalBody space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <CustomReactSelect
                {...register("activityTypeID")}
                label={"Select Activity Type"}
                disabled={isView}
                items={activityTypeList}
                bindValue="id"
                bindName="activityTypeName"
                placeholder="Select Activity Type"
                onChange={(selectedOption) => {
                  setValue("activityTypeID", selectedOption?.id, {
                    shouldValidate: true,
                  });
                }}
                value={watch("activityTypeID")}
                error={errors.activityTypeID?.message}
                required
              />
            </div>
            <div>
              <CustomInput
                label="Item Category Name"
                {...register("itemCategoryName")}
                placeholder="enter item category name"
                disabled={isView}
                error={errors.itemCategoryName?.message}
                className="w-full"
                required
              />
            </div>
            </div>
            <div
              className={`grid  gap-4 ${
                isView || isEdit ? "md:grid-cols-2" : "md:grid-cols-1"
              }`}
            >
              <div>
                <CustomInput
                  type="number"
                  label="After how many days it expires"
                  {...register("expirydays")}
                  placeholder="enter days"
                  disabled={isView}
                  error={errors.expirydays?.message}
                  className="w-full"
                  required
                />
              </div>
              {(isEdit || isView) && (
                <div className="flex items-center">
                  <CustomSwitch
                    label="IsActive ?"
                    id="isActive"
                    checked={watch("isActive")}
                    onChange={() =>
                      setValue("isActive", !watch("isActive"), {
                        shouldValidate: true,
                      })
                    }
                    disabled={isView}
                    className="checked:bg-green-500"
                  />
                </div>
              )}
            </div>
          
        </div>
        <div className="modalFooter">
          <CustomButton
            type="button"
            className="!border-error !text-error cancelBtn"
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
              {data ? "Update Item Category" : "Add Item Category"}
            </CustomButton>
          )}
        </div>
      </form>
    </>
  );
}
