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
import CustomSelect from "@/commonUI/Select";
import CustomTextarea from "@/commonUI/TextArea";
import { RxCross2 } from "react-icons/rx";

const schema = yup.object().shape({
  name: yup.string().trim().required("Subject Name is required"),
  code: yup.string().trim().required("Subject Code is required"),
  type: yup.string().trim().required("Subject Type is required"),
  description: yup.string().trim(),
  isActive: yup.boolean(),
});

type SubjectsFormProps = {
  isOpen: boolean;
  data: any;
  isView?: boolean;
  isEdit?: boolean;
  setRefreshKey?: any;
  toggleForm: (pageType: any) => void;
  showCloseModal: () => void;
};

function SubjectsForm({
  data,
  isOpen,
  isView,
  isEdit,
  setRefreshKey,
  toggleForm,
  showCloseModal,
}: SubjectsFormProps) {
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
        name: data?.name || "",
        code: data?.code || "",
        type: data?.type || "",
        description: data?.description || "",
        isActive: data?.isActive !== undefined ? data?.isActive : true,
      }),
      [data],
    ),
  });

  useEffect(() => {
    if (!data) {
      reset({
        name: "",
        code: "",
        type: "",
        description: "",
        isActive: true,
      });
    }
  }, [data, reset]);

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);

      const submitData = {
        ...values,
        isActive: Boolean(values.isActive),
      };

      if (data?.id) {
        const apiRes = await api.put(`/subjects/update-subject/${data.id}`, values);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", "Update successfully.");
        }
      } else {
        const apiRes = await api.post("/subjects/add-subject", values);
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
      name: "",
      code: "",
      type: "",
      description: "",
      isActive: true,
    });
  };
  // console.log(watch("isActive"), "watchwatchwatchwatchwatchwatchwatchwatch");

  return (
    <div className={`modal ${isOpen ? "modal-open" : ""}`}>
      <div className="modal-box">
        <div className="modalHeader">
          <CustomText className="modalTitle">
            {isEdit ? "Update" : isView ? "View" : "Create"} Subject
          </CustomText>
          <button onClick={() => goToList()} className="closeBtn">
            <RxCross2 className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modalBody flex flex-col gap-4">
            <div>
              <CustomInput
                label="Subject Name"
                {...register("name")}
                required
                placeholder="Enter Subject Name"
                disabled={isView ? true : false}
                error={errors.name?.message}
                className="w-full"
              />
            </div>
            <div>
              <CustomInput
                label="Subject Code"
                {...register("code")}
                required
                placeholder="Enter Subject Code"
                disabled={isView ? true : false}
                error={errors.code?.message}
                className="w-full"
              />
            </div>
            <div>
              <CustomSelect
                label="Subject Type"
                {...register("type")}
                required
                disabled={isView ? true : false}
                error={errors.type?.message}
                items={[
                  { id: "Theory", name: "Theory" },
                  { id: "Practical", name: "Practical" },
                ]}
                bindValue="id"
                bindName="name"
                onChange={(e: any) => setValue("type", e.target.value)}
              />
            </div>
            <div>
              <CustomTextarea
                label="Description"
                {...register("description")}
                placeholder="Enter Description"
                disabled={isView ? true : false}
                error={errors.description?.message}
                className="w-full"
                rows={3}
              />
            </div>
            {(isEdit || isView) && (
              <div className="flex flex-col space-x-2 py-2 justify-center">
                <Controller
                  name="isActive"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-center gap-3">
                      <CustomSwitch
                        label="Status"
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
              className="  text-error! bg-white border! border-red-400! hover:bg-red-50 normal-case"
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
                {data ? "Update Subject" : "Add Subject"}
              </CustomButton>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default SubjectsForm;
