"use client";

import CustomButton from "@/commonUI/Button";
import CustomInput from "@/commonUI/Input";
import CustomRadio from "@/commonUI/Radio";
import CustomReactQuill from "@/commonUI/ReactQuillEditor";
import CustomReactSelect from "@/commonUI/ReactSelect";
import api from "@/utils/api";
import { NODE_API_URL } from "@/utils/constants";
import { handleServerError, toastAlert } from "@/utils/helpers";
import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaStar } from "react-icons/fa";
import { FiStar, FiUpload, FiX } from "react-icons/fi";
import { v4 as uuidv4 } from "uuid";
import * as yup from "yup";

const MAX_FILES = 12;

interface UploadedImage {
  uid: string;
  file?: File;
  itemImage?: string;
  name?: string;
  id?: number;
}

const schema = yup.object().shape({
  itemCategoryID: yup.string().required("Required"),
  activityTypeID: yup.string().required("Required"),
  itemName: yup.string().required("Required").trim(),
  availabilityDate: yup.string().required("Required"),
  dimension: yup.string().trim(),
  dimensionType: yup.string().trim(),
  weight: yup.string().trim(),
  weightType: yup.string().trim(),
  color: yup.string().trim(),
  ageOfItem: yup.string().required("Required").trim(),
  countryId: yup.string().required("Required"),
  // stateID: yup.string().required("Required"),
  // cityID: yup.string().required("Required"),
  // pincode: yup.string().required("Required").trim(),
  estimatedValue: yup.string().required("Required").trim(),
  modelName: yup.string().trim(),
  brandName: yup.string().trim(),
  UID: yup.string().trim(),
});

const CreateContributionModal = ({
  data,
  onClose,
  getMyContributionList,
}: any) => {
  const sensors = useSensors(useSensor(PointerSensor));

  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [categoryList, setCategoryList] = useState<any[]>([]);
  const [activityTypeList, setActivityTypeList] = useState<any[]>([]);
  const [thumbnailImage, setThumbnailImage] = useState<any>(null); // track thumbnail
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);

  const [draftLoading, setDraftLoading] = useState(false);
  const [publishLoading, setPublishLoading] = useState(false);
  const [thumbnailUid, setThumbnailUid] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<any>({
    resolver: yupResolver(schema),
    defaultValues: useMemo(
      () => ({
        itemCategoryID: data?.itemCategoryID
          ? parseInt(data?.itemCategoryID)
          : null,
        activityTypeID: data?.activityTypeID,
        itemName: data?.itemName,
        availabilityDate: data?.availabilityDate,
        brandName: data?.brandName,
        modelName: data?.modelName,
        UID: data?.UID,
        dimension: data?.dimension,
        dimensionType: data?.dimensionType,
        weight: data?.weight,
        weightType: data?.weightType,
        color: data?.color,
        description: data?.description || "",
        condition: data?.condition || "New",
        usage: data?.usage || "Light",
        describeCondition: data?.describeCondition,
        ageOfItem: data?.ageOfItem,
        itemHandoverPreference:
          data?.itemHandoverPreference || "Pick-up by Receiver",
        isProfileVisibility: data?.isProfileVisibility || true,
        countryId: data?.countryId,
        stateID: data?.stateID,
        cityID: data?.cityID,
        pincode: data?.pincode,
        estimatedValue: data?.estimatedValue,
        currencyType: data?.currencyType || "USD",
        itemStatus: data?.itemStatus,
        isActive: data?.isActive,
        googleMapURL: data?.googleMapURL,
      }),
      [data],
    ),
  });

  const conditionOptions = [
    { value: "New", label: "New" },
    { value: "Like New", label: "Like New" },
    { value: "Good", label: "Good" },
    { value: "Fair", label: "Fair" },
    { value: "Needs repair", label: "Needs repair" },
  ];

  const usageOptions = [
    { value: "Light", label: "Light" },
    { value: "Moderate", label: "Moderate" },
    { value: "Heavy", label: "Heavy" },
  ];

  const weightOptions = [
    { value: "gm", label: "gm" },
    { value: "kg", label: "kg" },
    { value: "lbs", label: "lbs" },
  ];

  const dimensionOptions = [
    { value: "inches", label: "inches" },
    { value: "cm", label: "cm" },
    { value: "mm", label: "mm" },
    { value: "meters", label: "mts" },
  ];

  const currencyTypeOptions = [
    // { value: "INR", label: "INR (₹)" },
    { value: "USD", label: "USD ($)" },
    // { value: "eur", label: "EUR" },
  ];

  useEffect(() => {
    getActivityTypeList();
    getCountryList();
  }, []);

  useEffect(() => {
    setUploadedImages(data?.ItemImages || []);

    const thumbnail = data?.ItemImages?.find(
      (i: any) => i.isThumbnail === true,
    );

    if (thumbnail) {
      setThumbnailUid(thumbnail.id); // <-- store UID instead of index
      setThumbnailImage(thumbnail.itemImage);
    }

    const countryId = data?.itemCountry?.id;
    setValue("countryId", countryId);
    if (countryId) {
      getStateList(countryId);
    }
    const stateID = data?.City?.state?.id;
    setValue("stateID", stateID);
    if (stateID) {
      getCityList(stateID);
    }
    const categoryID = data?.itemCategoryID;
    setValue("itemCategoryID", categoryID);
    if (categoryID) {
      getItemCategoryList(categoryID);
    }
  }, [data]);

  const getItemCategoryList = async (activityTypeId: any) => {
    try {
      const apiRes = await api.get(
        `/item-category/getActiveItemCategoryByActivityID/${activityTypeId}`,
      );
      const result = apiRes?.data?.data;
      if (result) {
        setCategoryList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const getActivityTypeList = async () => {
    try {
      const apiRes = await api.get("/activity-type/getActiveActivityType");
      const result = apiRes?.data?.data;
      if (result) {
        setActivityTypeList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const getCountryList = async () => {
    try {
      // Replace with your actual API endpoint
      const response = await api.get("/country/getAllActiveCountry");
      setCountryList(response.data.data);
    } catch (error) {
      console.error("Error fetching countries:", error);
      handleServerError(error);
    }
  };

  const getStateList = async (countryId: string) => {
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

  const getCityList = async (stateId: string) => {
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

  const removeImage = (identifier: any) => {
    const filtered = uploadedImages.filter(
      (img) => img.id !== identifier && img.uid !== identifier,
    );

    setUploadedImages(filtered);
    // Update thumbnail if removed image is thumbnail
    if (thumbnailUid === identifier) {
      setThumbnailUid(null);
      setThumbnailImage(null);
    }
  };

  const onFormSubmit = async (formValues: any) => {
    try {
      const isDraft = formValues.itemStatus === "Draft";

      isDraft ? setDraftLoading(true) : setPublishLoading(true);

      if (!uploadedImages.length) {
        isDraft ? setDraftLoading(false) : setPublishLoading(false);
        return toastAlert("error", "Please upload at least one image");
      }

      if (!thumbnailUid) {
        isDraft ? setDraftLoading(false) : setPublishLoading(false);
        return toastAlert("error", "Please select a thumbnail image");
      }

      const thumbnailIndex = uploadedImages.findIndex(
        (img) => img.uid === thumbnailUid,
      );

      let finalPayload = {
        ...formValues,
        thumbnailIndex: thumbnailIndex,
        thumbnailImage: thumbnailImage,
      };

      // isDraft ? setDraftLoading(false) : setPublishLoading(false);
      // return;

      const formData = new FormData();

      if (uploadedImages.length) {
        const oldImages: any = [];
        const newFiles: any[] = [];

        uploadedImages.forEach((img) => {
          if (img.id && img.itemImage) {
            oldImages.push(img);
          } else if (img.file instanceof File) {
            newFiles.push(img.file);
          }
        });

        for (const file of newFiles) {
          formData.append("images", file);
        }

        formData.append("oldImages", JSON.stringify(oldImages));
      }

      Object.keys(finalPayload).forEach((key) => {
        formData.append(key, finalPayload[key]);
      });

      let res: any;

      if (data && data?.id) {
        res = await api.put(`/item/updateItem/${data.id}`, formData);
      } else {
        res = await api.post("/item/addItem", formData);
      }

      // res: any = await api.post("/item/addItem", formData);

      if (res?.data?.data) {
        isDraft ? setDraftLoading(false) : setPublishLoading(false);
        toastAlert("success", res.data.msg);
        reset();
        setUploadedImages([]);
        setThumbnailUid(null);
        setThumbnailImage(null);
        onClose();
        getMyContributionList();
      }
    } catch (error) {
      setDraftLoading(false);
      setPublishLoading(false);
      handleServerError(error);
    }
  };

  const handleImageDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = uploadedImages.findIndex(
      (img: any) => img.uid === active.id || img.id === active.id,
    );
    const newIndex = uploadedImages.findIndex(
      (img: any) => img.uid === over.id || img.id === over.id,
    );

    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = arrayMove(uploadedImages, oldIndex, newIndex);

    setUploadedImages(reordered);

    // ✅ Keep the thumbnail consistent
    if (thumbnailUid) {
      const stillExists = reordered.find(
        (img: any) => img.uid === thumbnailUid || img.id === thumbnailUid,
      );
      if (!stillExists) setThumbnailUid(null);
    }
  };

  const handleThumbnailSelect = (identifier: any) => {
    setThumbnailUid(identifier);
    const thumb = uploadedImages.find(
      (img) => img.uid === identifier || img.id === identifier,
    );
    setThumbnailImage(
      thumb?.itemImage ? thumb.itemImage : thumb?.file?.name || null,
    );
  };

  const SortableImage = ({
    file,
    onRemove,
    onThumbnail,
    thumbnailUid,
  }: any) => {
    const { attributes, listeners, setNodeRef, transform, transition } =
      useSortable({ id: file.uid || file.id });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      touchAction: "none", // Prevent scrolling issues on mobile
    };

    return (
      <div
        ref={setNodeRef}
        style={style}
        // {...attributes}
        // {...listeners}
        className="relative group aspect-square w-20 h-20"
      >
        <div
          className="aspect-square w-20 h-20 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 cursor-pointer"
          {...attributes}
          {...listeners}
        >
          <img
            src={
              file.itemImage
                ? `${NODE_API_URL}/static/itemImage/${file.itemImage}`
                : URL.createObjectURL(file.file)
            }
            alt="upload"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Thumbnail Selector */}
        <div
          className="absolute top-1 left-1 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onThumbnail(file.uid || file.id);
          }}
        >
          {/* {thumbnailIndex === index ? (
            <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
          ) : (
            <FiStar className="w-4 h-4 text-gray-800" />
          )} */}
          {file.uid === thumbnailUid || file.id === thumbnailUid ? (
            <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
          ) : (
            <FiStar className="w-4 h-4 text-gray-800" />
          )}
        </div>

        {/* Delete Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation(); // ✅ prevent drag trigger
            e.preventDefault();
            const identifier = file.uid || file.id;

            onRemove(identifier);
          }}
          className="absolute top-1 right-1 w-3 h-3 bg-gray-800 bg-opacity-70 text-white rounded-full flex items-center justify-center cursor-pointer"
        >
          <FiX className="w-4 h-4" />
        </button>
      </div>
    );
  };

  const handleAddImages = (e: any) => {
    const files = Array.from(e.target.files) as File[];

    const allowedExtensions = ["jpeg", "jpg", "png", "JPEG", "JPG", "PNG"];

    const validFiles = files.filter((file) => {
      const fileName = file.name.toLowerCase();
      const ext = fileName.split(".").pop();

      if (!ext || !allowedExtensions.includes(ext)) {
        toastAlert(
          "error",
          `${file.name} is not a valid image (only JPG, PNG, or JPEG allowed).`,
        );
        return false;
      } else if (file.size > 5 * 1024 * 1024) {
        toastAlert("error", `File size must be less than 5MB`);
        return false;
      }
      return true;
    });

    const newFiles: UploadedImage[] = validFiles.map((file) => ({
      file,
      uid: uuidv4(),
      name: file.name,
    }));

    if (newFiles.length === 0) {
      e.target.value = ""; // reset input
      return; // stop if no valid files
    }

    // setUploadedImages((prev) => [...prev, ...newFiles]);
    // ✅ Add new images
    setUploadedImages((prev) => {
      const updated = [...prev, ...newFiles];

      // ✅ Auto-select first image as thumbnail if none selected yet
      if (!thumbnailUid && updated.length > 0) {
        const first: any = updated[0];
        setThumbnailUid(first.uid);
        setThumbnailImage(first.file.name);
      }

      return updated;
    });

    e.target.value = ""; // reset input so same file can re-upload if needed
  };

  return (
    // <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-lg shadow-xl w-full">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-0 border-gray-200 sticky top-0 bg-white z-10">
        <h2 className="text-xl font-medium text-primary">
          Create Contribution
        </h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
        >
          <FiX className="w-6 h-6" />
        </button>
      </div>

      {/* Form Content */}
      {/* <div className="flex-1"> */}
      <form onSubmit={handleSubmit(onFormSubmit)} className="">
        <div className="overflow-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-start">
            {/* Left Column - Form Fields */}
            <div className="col-span-2 space-y-3">
              {/* Basic Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CustomReactSelect
                    label="Activity type"
                    items={activityTypeList}
                    bindValue="id"
                    bindName="activityTypeName"
                    required
                    value={watch("activityTypeID")}
                    onChange={(selectedOption) => {
                      setValue("activityTypeID", selectedOption?.id || null, {
                        shouldValidate: true,
                      });
                      getItemCategoryList(selectedOption?.id);
                      setValue("itemCategoryID", null);
                    }}
                    error={errors.activityTypeID?.message}
                  />
                </div>
                <div>
                  <CustomReactSelect
                    label="Item Category"
                    items={categoryList}
                    bindValue="id"
                    bindName="itemCategoryName"
                    required
                    value={watch("itemCategoryID")}
                    onChange={(selectedOption) => {
                      setValue("itemCategoryID", selectedOption?.id || null, {
                        shouldValidate: true,
                      });
                    }}
                    error={errors.itemCategoryID?.message}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CustomInput
                    label="Item Name"
                    required
                    placeholder="Enter item name"
                    className="!rounded-lg"
                    {...register("itemName")}
                    error={errors.itemName?.message}
                  />
                </div>
                <div>
                  <CustomInput
                    label="Availability Starting Date"
                    required
                    type="date"
                    className="!rounded-lg"
                    {...register("availabilityDate")}
                    // {...register("availabilityDate", {
                    //   validate: (value) => {
                    //     const today = new Date().toISOString().split("T")[0];
                    //     if (!data) {
                    //       return value >= today || "Date cannot be in the past";
                    //     }
                    //   },
                    // })}
                    min={
                      data ? undefined : new Date().toISOString().split("T")[0]
                    }
                    error={errors.availabilityDate?.message}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CustomInput
                    label="Brand Name"
                    placeholder="Enter name"
                    className="!rounded-lg"
                    {...register("brandName")}
                  />
                </div>
                <div>
                  <CustomInput
                    label="Model Name"
                    placeholder="Enter name"
                    className="!rounded-lg"
                    {...register("modelName")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CustomInput
                    label="UID/Serial No."
                    optionalData={"if applicable"}
                    placeholder="Enter uid/serial no."
                    {...register("UID")}
                  />
                </div>

                <div>
                  <label className="fieldset-legend block mb-1 mt-1">
                    Dimension/Size{" "}
                    <span className="italic text-sm font-medium">
                      (LxWxH/inches)
                    </span>
                    {/* <span className="text-red-500">*</span> */}
                  </label>
                  <div className="join w-full">
                    <CustomInput
                      placeholder="Enter inches"
                      {...register("dimension")}
                      error={errors.dimension?.message}
                      className="join-item !rounded-r-none !border-r-0"
                    />
                    <CustomReactSelect
                      className="join-item w-full  !rounded-r-lg !border-l-0"
                      items={dimensionOptions}
                      bindValue="value"
                      bindName="label"
                      value={watch("dimensionType")}
                      onChange={(selectedOption) => {
                        setValue(
                          "dimensionType",
                          selectedOption?.value || null,
                          {
                            shouldValidate: true,
                          },
                        );
                      }}
                      error={errors.dimensionType?.message}
                    />
                  </div>
                  <span className="text-red-600 text-xs flex text-end justify-end">
                    (Useful for delivery planning)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="fieldset-legend block mb-1 mt-1">
                    Weight{" "}
                    <span className="italic text-sm font-medium">
                      (gm/kg/lbs)
                    </span>
                    {/* <span className="text-red-500">*</span> */}
                  </label>
                  <div className="join w-full">
                    <CustomInput
                      // label="Weight (gm/kg/lbs)*"
                      placeholder="Enter kg"
                      {...register("weight")}
                      className="join-item !rounded-r-none !border-r-0"
                      error={errors.weight?.message}
                    />
                    <CustomReactSelect
                      className="join-item  !rounded-r-lg !border-l-0"
                      // label="Weight (gm/kg/lbs)*"
                      items={weightOptions}
                      bindValue="value"
                      bindName="label"
                      value={watch("weightType")}
                      onChange={(selectedOption) => {
                        setValue("weightType", selectedOption?.value || null, {
                          shouldValidate: true,
                        });
                      }}
                      error={errors.weightType?.message}
                    />
                  </div>
                </div>

                <div>
                  <CustomInput
                    label="Colour"
                    placeholder="Enter colour"
                    {...register("color")}
                    error={errors.color?.message}
                  />
                </div>
              </div>

              <div>
                {/* <CustomTextArea
                  label="Additional Description"
                  placeholder="Write a description"
                  rows={6}
                  className="w-full"
                  {...register("description")}
                /> */}

                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <CustomReactQuill
                      label="Additional Description"
                      value={field.value || ""}
                      {...register("description")}
                      onChange={field.onChange}
                      placeholder="Write a description..."
                      height="150px"
                      maxHeight="400px"
                      className="mt-2"
                    />
                  )}
                />
              </div>
            </div>

            {/* Right Column - Condition, Usage, Images */}
            <div className="col-span-3 space-y-4 border border-accent p-3 px-6  rounded-xl bg-[#FBFFF9]">
              <div className="md:flex gap-10 space-y-4 md:space-y-0">
                {/* Condition Section */}
                <div>
                  <label className="fieldset-legend block mb-2">
                    Condition
                  </label>
                  <div className="flex flex-wrap items-center gap-4">
                    {conditionOptions.map((option) => (
                      <CustomRadio
                        key={option.value}
                        label={option.label}
                        value={option.value}
                        checked={watch("condition") === option.value}
                        {...register("condition")}
                        onChange={() => setValue("condition", option.value)}
                        className={`text-xs radio-sm    `}
                      />
                    ))}
                  </div>
                  {/* {errors.condition && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.condition.message}
                    </p>
                  )} */}
                </div>

                {/* Usage Section */}
                <div>
                  <label className="fieldset-legend block mb-2">Usage</label>
                  <div className="flex items-center gap-4">
                    {usageOptions.map((option) => (
                      <CustomRadio
                        key={option.value}
                        label={option.label}
                        value={option.value}
                        checked={watch("usage") === option.value}
                        {...register("usage")}
                        onChange={() => setValue("usage", option.value)}
                        className={`radio-sm `}
                      />
                    ))}
                  </div>
                  {/* {errors.usage && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.usage.message}
                    </p>
                  )} */}
                </div>
              </div>

              {/* Describe Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <CustomInput
                    label="Describe Condition"
                    optionalData={"e.g., scratches, missing parts etc."}
                    placeholder="Describe condition"
                    {...register("describeCondition")}
                  />
                </div>
                {/* Age of Item */}
                <div className="sm:col-span-4">
                  <CustomInput
                    label="Age of Item"
                    optionalData={"e.g., 2 years old"}
                    required
                    placeholder="Enter age"
                    {...register("ageOfItem")}
                    error={errors.ageOfItem?.message}
                  />
                </div>
              </div>

          

              {/* Item Handover Reference */}
              <div className="flex flex-wrap gap-10">
                <div className="space-y-2">
                  <label className="fieldset-legend block mb-2">
                    Item Handover Reference
                  </label>
                  <div className="flex flex-wrap items-center gap-4">
                    <CustomRadio
                      label="Pick-up by Receiver"
                      value="Pick-up by Receiver"
                      {...register("itemHandoverPreference")}
                      checked={
                        watch("itemHandoverPreference") ===
                        "Pick-up by Receiver"
                      }
                      onChange={() =>
                        setValue(
                          "itemHandoverPreference",
                          "Pick-up by Receiver",
                        )
                      }
                      className={`radio-sm `}
                    />
                    <CustomRadio
                      label="Drop-off by Contributor"
                      value="Drop-off by Contributor"
                      {...register("itemHandoverPreference")}
                      checked={
                        watch("itemHandoverPreference") ===
                        "Drop-off by Contributor"
                      }
                      onChange={() =>
                        setValue(
                          "itemHandoverPreference",
                          "Drop-off by Contributor",
                        )
                      }
                      className={`radio-sm `}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="fieldset-legend block mb-2">
                    My Profile Visibility for this Post
                  </label>
                  <div className="flex items-center gap-4">
                    <CustomRadio
                      label="Show"
                      value={"true"}
                      {...register("isProfileVisibility")}
                      checked={Boolean(watch("isProfileVisibility")) === true}
                      onChange={() => setValue("isProfileVisibility", true)}
                      className={`radio-sm`}
                    />
                    <CustomRadio
                      label="Hide"
                      value={"false"}
                      {...register("isProfileVisibility")}
                      checked={Boolean(watch("isProfileVisibility")) === false}
                      onChange={() => setValue("isProfileVisibility", false)}
                      className={`radio-sm`}
                    />
                  </div>
                </div>
              </div>

              {/* Upload Images */}
              <div>
                <label className="fieldset-legend block mb-3">
                  Upload Images
                  <span className="text-red-500">*</span>
                  <span className="text-gray-500">
                    (max 12) (Note: Starred image will be your thumbnail image)
                  </span>
                </label>

                <div className="space-y-3">
                  {/* Image Preview Grid */}
                  <div className="flex flex-wrap gap-3 border border-gray-200 p-3 rounded-lg bg-white">
                    {/* Add Image Button */}
                    {uploadedImages?.length < MAX_FILES && (
                      <div className="aspect-square w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-white hover:bg-white transition-colors">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          // onChange={handleImageUpload}
                          onChange={handleAddImages}
                          className="hidden"
                          id="image-upload"
                          disabled={uploadedImages?.length >= MAX_FILES}
                        />
                        <label
                          htmlFor="image-upload"
                          className="cursor-pointer flex flex-col items-center text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mb-1 shadow-sm">
                            <FiUpload className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-medium">Add Image</span>
                        </label>
                      </div>
                    )}

                    {/* Uploaded Images */}
                    {uploadedImages.length > 0 && (
                      <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleImageDragEnd}
                      >
                        <SortableContext
                          items={uploadedImages.map(
                            (img) => img.uid || Number(img.id),
                          )}
                          strategy={rectSortingStrategy}
                        >
                          <div className="flex flex-wrap gap-2">
                            {uploadedImages.map((file: any, index: any) => (
                              <SortableImage
                                key={file.uid || file.id}
                                file={file}
                                onRemove={removeImage}
                                onThumbnail={handleThumbnailSelect}
                                thumbnailUid={thumbnailUid}
                              />
                            ))}
                          </div>
                        </SortableContext>
                      </DndContext>
                    )}
                  </div>
                </div>
              </div>

              {/* Item Location Section */}
              <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Item Location
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
                  <div>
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
                        getStateList(selectedOption?.id);
                        setValue("stateID", null);
                        setValue("cityID", null);
                      }}
                      value={watch("countryId")}
                      error={errors.countryId?.message}
                      required
                    />
                  </div>
                  

                <div className="">
                  <CustomInput
                    label="Google map URL"
                    placeholder="Google map URL"
                    {...register("googleMapURL")}
                  />
                </div>
  

                  {/* <div>
                    <CustomReactSelect
                      label="State"
                      placeholder="select"
                      items={stateList}
                      bindName="stateName"
                      bindValue="id"
                      {...register("stateID")}
                      onChange={(selectedOption) => {
                        setValue("stateID", selectedOption?.id, {
                          shouldValidate: true,
                        });
                        getCityList(selectedOption?.id);
                        setValue("cityID", null);
                      }}
                      value={watch("stateID")}
                      error={errors.stateID?.message}
                      required
                    />
                  </div>
                  <div>
                    <CustomReactSelect
                      label="City"
                      placeholder="select city"
                      items={cityList}
                      bindName="cityName"
                      bindValue="id"
                      {...register("cityID")}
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
                  <div>
                    <CustomInput
                      label="Pincode"
                      required
                      placeholder="Enter pincode"
                      {...register("pincode")}
                      error={errors.pincode?.message}
                    />
                  </div> */}
                </div>
              </div>

              {/* Estimated Value */}
              <div className="mt-6">
                <div>
                  <label className="fieldset-legend block mb-1">
                    Estimated Value{" "}
                    <span className="text-red-500 text-xs">*</span>
                  </label>
                  <div className="join">
                    <CustomReactSelect
                      className="join-item  !rounded-l-lg border-r-0"
                      items={currencyTypeOptions}
                      bindValue="value"
                      bindName="label"
                      value={watch("currencyType")}
                      defaultValue={currencyTypeOptions[0].value}
                      onChange={(selectedOption) => {
                        setValue(
                          "currencyType",
                          selectedOption?.value || null,
                          {
                            shouldValidate: true,
                          },
                        );
                      }}
                      // error={errors.currencyType?.message}
                    />
                    <CustomInput
                      placeholder="Enter value"
                      className="!rounded-l-none border-l-0"
                      {...register("estimatedValue")}
                      required
                      error={errors.estimatedValue?.message}
                    />
                  </div>
                </div>
                {/* <div className="w-full md:w-1/3">
                  <CustomInput
                    label="Estimated Value"
                    placeholder="Enter value"
                    {...register("estimatedValue")}
                  />
                </div> */}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {data ? (
          <div className="flex justify-end gap-4 border-0 border-gray-200 modalFooter sticky bottom-0 bg-white">
            <CustomButton
              type="submit"
              loading={publishLoading}
              className="px-6 py-2 !bg-primary text-white hover:bg-primary/90 rounded-md"
            >
              Update Item
            </CustomButton>
          </div>
        ) : (
          <div className="flex justify-end gap-4 border-0 border-gray-200 modalFooter sticky bottom-0 bg-white">
            <CustomButton
              type="submit"
              loading={draftLoading}
              onClick={() => setValue("itemStatus", "Draft")}
              // onClick={handleSaveDraft}
              className="px-6 py-2 !border !border-primary !text-primary bg-white  rounded-md"
            >
              Save Draft
            </CustomButton>
            <CustomButton
              type="submit"
              loading={publishLoading}
              onClick={() => setValue("itemStatus", "Available")}
              className="px-6 py-2 !bg-primary text-white hover:bg-primary/90 rounded-md"
            >
              Publish
            </CustomButton>
          </div>
        )}
      </form>
      {/* </div> */}
    </div>
    // </div>
  );
};

export default CreateContributionModal;
