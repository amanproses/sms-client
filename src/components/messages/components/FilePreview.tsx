import React, { memo, useCallback } from "react";
import { FiImage, FiFile, FiX } from "react-icons/fi";

interface FilePreviewProps {
  selectedFiles: File[];
  fileTypes: ("file" | "image")[];
  onRemoveFile: (index: number) => void;
}

const FilePreview = memo(({
  selectedFiles,
  fileTypes,
  onRemoveFile,
}: FilePreviewProps) => {
  const handleRemove = useCallback((index: number) => {
    onRemoveFile(index);
  }, [onRemoveFile]);

  if (selectedFiles.length === 0) {
    return null;
  }

  return (
    <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 !rounded-t-xl">
      <div className="flex flex-wrap gap-2">
        {selectedFiles.map((file, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors group"
          >
            {/* File Icon */}
            <div className="flex-shrink-0">
              {fileTypes[idx] === "image" ? (
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                  <FiImage className="w-4 h-4 text-blue-600" />
                </div>
              ) : (
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                  <FiFile className="w-4 h-4 text-blue-600" />
                </div>
              )}
            </div>

            {/* File Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {file.name}
              </p>
              <p className="text-xs text-gray-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>

            {/* Remove Button */}
            <button
              onClick={() => handleRemove(idx)}
              className="flex-shrink-0 p-1 hover:bg-red-100 rounded transition-colors opacity-0 group-hover:opacity-100"
              title="Remove this file"
            >
              <FiX className="w-4 h-4 text-gray-600 hover:text-red-600" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
});

FilePreview.displayName = "FilePreview";

export default FilePreview;

