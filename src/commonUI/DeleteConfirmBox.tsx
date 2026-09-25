"use client";
import CustomButton from "@/commonUI/Button";
import React, { useEffect, useMemo, useState } from "react";

interface DeleteConfirmBoxProps {
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteConfirmBox = ({ onClose, onConfirm }: DeleteConfirmBoxProps) => {
  return (
    <div className="col-span-2 w-full flex justify-center gap-3 pt-4 pb-4">
      <CustomButton
        type="button"
        className="cancelBtn"
        onClick={onClose}
      >
        Cancel
      </CustomButton>
      <CustomButton className="btn-primary !text-white !border !bg-error !border-error hover:!bg-error/90" onClick={onConfirm}>
        Confirm
      </CustomButton>
    </div>
  );
};

export default DeleteConfirmBox;
