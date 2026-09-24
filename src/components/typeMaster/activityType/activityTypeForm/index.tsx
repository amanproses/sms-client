import CustomButton from '@/commonUI/Button';
import CustomInput from '@/commonUI/Input';
import CustomReactSelect from '@/commonUI/ReactSelect';
import CustomSwitch from '@/commonUI/Switch';
import CustomText from '@/commonUI/Text';
import api from '@/utils/api';
import { toastAlert } from '@/utils/helpers';
import { yupResolver } from '@hookform/resolvers/yup';
import { set } from 'date-fns';
import React, { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form';
import { RxCross2 } from 'react-icons/rx';
import * as yup from "yup";


interface ItemActivityFormProps {
    data?: any;
    isView?: boolean;
    isEdit?: boolean;
    onClose: () => void;
    toggleForm: (pageType: any) => void;
    showActivityCloseModal: () => void;
    setRefreshKey: any;
}
const schema = yup.object().shape({
    activityTypeName: yup.string().required("Activity type name is required").trim(),
    // expirydays: yup.string().required("Expirydays is required"),
    isActive: yup.boolean().required("Status is required"),
});
export default function ItemActivityForm({
    data,
    isView = false,
    isEdit = false,
    onClose,
    setRefreshKey,
    toggleForm,
    showActivityCloseModal }: ItemActivityFormProps) {
    const [loading, setLoading] = useState(false);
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
                activityTypeName: data?.activityTypeName,
                // expirydays: data?.expirydays,
                isActive: data?.isActive ?? true,
            }),
            [data]
        ),
    });

    const handleClose = () => {
        reset();
        onClose();
    };

    const onSubmit = async (values: any) => {
        setLoading(true);
        try {
            if (data?.id) {
                const apiRes = await api.put(`/activity-type/updateActivityType/${data.id}`, values);
                const result = apiRes?.data?.data;
                if (result) {
                    toastAlert("success", apiRes?.data?.msg);
                }
            } else {
                const apiRes = await api.post("/activity-type/addActivityType", values);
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
                    {data ? (isView ? "View Activity Type " : "Edit Activity Type ") : "Add Activity Type "}
                </CustomText>
                <button onClick={handleClose} className="closeBtn">
                    <RxCross2 className="w-5 h-5" />
                </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="modalBody space-y-4">
                    <div className="space-y-2">
                        <div>
                            <CustomInput
                                label="Activity Type Name"
                                {...register("activityTypeName")}
                                placeholder="enter activity type name"
                                disabled={isView}
                                error={errors.activityTypeName?.message}
                                className="w-full"
                                required
                            />
                        </div>
                        <div className='grid md:grid-cols-2 gap-4'>
                            {/* <div>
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
                            </div> */}
                            {(isEdit || isView) && (
                            <div className='py-3'>
                                <CustomSwitch
                                    label="IsActive ?"
                                    id="isActive"
                                    checked={watch("isActive")}
                                    onChange={() => setValue("isActive", !watch("isActive"), { shouldValidate: true })}
                                    disabled={isView}
                                    className="checked:bg-green-500"
                                />
                            </div>
                            )}
                        </div>
                    </div>
                </div>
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
                            {data ? "Update Activity Type" : "Add Activity Type"}
                        </CustomButton>
                    )}
                </div>
            </form>
        </>
    )
}
