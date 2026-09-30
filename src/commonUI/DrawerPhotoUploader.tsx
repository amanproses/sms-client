import React, { useState, useEffect } from 'react';
import { RiCameraLine } from 'react-icons/ri';

interface DrawerPhotoUploaderProps {
  label?: string;
  rightLabel?: string;
  onFileSelect: (file: File) => void;
  selectedFile?: any; 
  isView?: boolean;
}

const DrawerPhotoUploader: React.FC<DrawerPhotoUploaderProps> = ({
  label = "Profile Photo",
  rightLabel = "Upload photo",
  onFileSelect,
  selectedFile,
  isView = false,
}) => {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (selectedFile instanceof File) {
      setPreview(URL.createObjectURL(selectedFile));
    } else if (typeof selectedFile === 'string') {
      setPreview(selectedFile);
    } else {
      setPreview(null);
    }
  }, [selectedFile]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5 px-1">
        <span className="text-[13px] font-semibold text-gray-700">{label}</span>
        <span className="text-xs text-gray-400">{rightLabel}</span>
      </div>
      <div className="relative w-full border border-gray-200 rounded-2xl bg-white flex items-center p-5 cursor-pointer hover:border-primary transition-all shadow-sm group">
        {preview ? (
          <img src={preview} alt="Profile" className="w-16 h-16 rounded-xl object-cover shadow-sm" />
        ) : (
          <div className="w-15 h-15 bg-primary rounded-[14px] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm">
            <RiCameraLine className="w-6 h-6" />
          </div>
        )}
        <div className="ml-5 flex flex-col">
          <span className="font-semibold text-gray-700 text-[15px]">Click to upload profile photo</span>
          <span className="text-xs text-gray-400 mt-1.5 font-medium tracking-wide">JPG, JPEG, PNG (Max 5MB)</span>
        </div>
        {!isView && (
          <input 
            type="file" 
            accept=".jpg,.jpeg,.png"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleUpload}
          />
        )}
      </div>
    </div>
  );
};

export default DrawerPhotoUploader;
