"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { handleServerError, toastAlert } from "@/utils/helpers";
import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import api from "@/utils/api";
import CustomSwitch from "@/commonUI/Switch";
import CustomText from "@/commonUI/Text";
import { RxCross2 } from "react-icons/rx";

const schema = yup.object().shape({
  roleName: yup.string().trim().required("RoleName is required"),
  isActive: yup.boolean(),
});

type TeacherFormProps = {
  data: any;
  isView?: boolean;
  isEdit?: boolean;
  setRefreshKey?: any;
  toggleForm: (pageType: any) => void;
  showCloseModal: () => void;
};

function TeacherForm({
  data,
  isView,
  isEdit,
  setRefreshKey,
  toggleForm,
  showCloseModal,
}: TeacherFormProps) {
  const [loading, setLoading] = useState<boolean>(false);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm({
    //@ts-ignore
    resolver: yupResolver(schema),
    defaultValues: useMemo(
      () => ({
        roleName: data?.roleName || "",
        isActive: data?.isActive,
      }),
      [data]
    ),
  });

  useEffect(() => {
    if (!data) {
      reset({
        roleName: null,
        isActive: true,
      });
    }
  }, [data, reset]);

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);


      // const submitData = {
      //   ...values,
      //   // isActive: Boolean(values.isActive),
      // };

      if (data?.id) {
        const apiRes = await api.put(`/role/updateRole/${data.id}`, values);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", "Update successfully.");
        }
      } else {
        const apiRes = await api.post("/role/addRole", values);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", "Save successfully.");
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

  const goToList = () => {
    toggleForm("list");
    showCloseModal();
    reset({
      roleName: null,
      isActive: true,
    });
  };
  // console.log(watch("isActive"), "watchwatchwatchwatchwatchwatchwatchwatch");

  return (
    <>
      <div className="modal-box">
        <div className="modalHeader">
          <CustomText className="modalTitle">
            {isEdit ? "Update" : isView ? "View" : "Create"} Role
          </CustomText>
          <button onClick={() => goToList()} className="closeBtn">
            <RxCross2 className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modalBody">
            <div>
              <CustomInput
                label="Role Name"
                {...register("roleName")}
                required
                placeholder="Enter Role"
                disabled={isView ? true : false}
                error={errors.roleName?.message}
                className="w-full"
              />
            </div>
          {(isEdit || isView) && (
            <div className="flex flex-col space-x-2 py-2 justify-center">
              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center gap-3">
                    {/* <CustomText>IsActive ?</CustomText> */}
                    <CustomSwitch
                      label="IsActive ?"
                      id="isActive"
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

          <div className="modalFooter">
            <CustomButton
              className="  !text-error bg-white border-1 !border-red-400 bg- normal-case"
              onClick={() => goToList()}
            >
              Cancel
            </CustomButton>

            {!isView && (
              <CustomButton
                type="submit"
                className="flex normal-case"
                loading={loading}
              >
                {data ? "Update Role" : "Add Role"}
              </CustomButton>
            )}
          </div>
        </form>
      </div>
    </>
  );
}

export default TeacherForm;
