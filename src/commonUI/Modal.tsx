"use client";
 
import React, { useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";
import CustomText from "./Text";
import deleteIcon from '../../public/deleteIcon.svg'
import CustomButton from "./Button";
 
interface ModalProps {
  isOpen: boolean;
  warning : string;
  onClose: () => void;
  title?: string;
  subTitle?: string;
  children: React.ReactNode;
  size?:
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl"
    | "7xl"
    | "full";
  showCloseButton?: boolean;
}
 
const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subTitle,
  warning,
  children,
  size = "md",
  showCloseButton = true,
}) => {
  const modalRef = useRef<HTMLDialogElement>(null);
 
  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;
 
    if (isOpen) {
      modal.showModal();
    } else {
      modal.close();
    }
  }, [isOpen]);
 
  const handleClose = () => {
    onClose();
  };
 
  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };
 
  const getSizeClass = () => {
    switch (size) {
      case "sm":
        return "max-w-sm";
      case "md":
        return "max-w-md";
      case "lg":
        return "max-w-lg";
      case "xl":
        return "max-w-xl";
      case "2xl":
        return "max-w-2xl";
      case "3xl":
        return "max-w-3xl";
      case "4xl":
        return "max-w-4xl";
      case "5xl":
        return "max-w-5xl";
      case "6xl":
        return "max-w-6xl";
      case "7xl":
        return "max-w-7xl";
      case "full":
        return "max-w-full";
      default:
        return "max-w-md";
    }
  };
 
  return (
    <dialog
      ref={modalRef}
      className="modal"
      onClick={handleBackdropClick}
      onClose={handleClose}
    >
      <div className={`modal-box ${getSizeClass()} relative`} >
        {/* Header */}
        {(title || showCloseButton) && (
         
          <div className="my-4">
           <div className="flex justify-center mb-6  ">
              <span className="bg-error/35 p-4 rounded-full ">
                <img src={deleteIcon.src} alt="img" className="w-6 h-6 "/>
              </span>
           </div>
            <CustomText className="text-lg text-primary font-bold text-center">{warning}</CustomText>
            {title && (
              <CustomText className="text-sm font-semibold  text-center mt-2">{title}</CustomText>
            )}
           
          </div>
        )}
 
        {subTitle && (
          <div className="flex justify-center items-center mb-4">
            
            <CustomText className="text-sm text-gray-900">{subTitle}</CustomText>
          </div>
        )}
        {/* Content */}
        <div className="modal-content">{children}</div>
      </div>
    </dialog>
  );
};
 
export default Modal;
 