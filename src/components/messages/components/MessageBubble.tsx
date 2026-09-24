"use client";

import { NODE_API_URL } from "@/utils/constants";
import { format, isToday, isYesterday } from "date-fns";
import { useState } from "react";
import { BiCheck, BiCheckDouble } from "react-icons/bi";
import { FiFile, FiDownload, FiX } from "react-icons/fi";

const MessageBubble = ({
  message,
  isOwn,
  showAvatar = false,
  isLastInGroup = false,
}: any) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Handle direct download to local device
  const handleDownload = async (imageUrl: string) => {
    try {
      // Fetch the image
      const response = await fetch(imageUrl);
      const blob = await response.blob();

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      // Extract filename from URL or use default
      const filename = imageUrl.split('/').pop() || 'downloaded-image';
      link.download = filename;

      // Trigger download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error('Download failed:', error);
      // Fallback: open in new tab
      window.open(imageUrl, '_blank');
    }
  };

  const formatMessageTime = (timestamp: any) => {
    const date = new Date(timestamp);

    if (isToday(date)) {
      return format(date, "HH:mm");
    } else if (isYesterday(date)) {
      return `Yesterday ${format(date, "HH:mm")}`;
    } else {
      return format(date, "HH:mm");
    }
  };

  const getMessageStatusIcon = () => {
    if (!isOwn) return null;
    if (message.isView) {
      return <BiCheckDouble className="w-5 h-5 text-green-400" />;
    } else {
      return <BiCheck className="w-5 h-5 text-gray-400" />;
    }
    // if (message.isView) {
    //   return <BiCheckDouble className="w-4 h-4 text-blue-500" />;
    // } else if (message.isDelivered) {
    //   return <BiCheck className="w-4 h-4 text-gray-400" />;
    // } else {
    //   return <FiCheck className="w-4 h-4 text-gray-400" />;
    // }
  };
  return (
    <>
      <div className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-2`}>
        <div
          className={`flex space-x-2 max-w-[70%] ${isOwn ? "flex-row-reverse space-x-reverse" : ""
            }`}
        >
          {/* Avatar */}
          {/* {showAvatar && !isOwn && (
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-medium text-gray-600">
                {message.senderAvatar || message.senderName?.charAt(0) || "U"}
              </span>
            </div>
          )} */}

          {/* Message Content */}
          <div className={`relative group ${isOwn ? "ml-auto" : ""}`}>
            {/* Message Bubble */}
            <div
              className={`
              px-4 py-2 pe-1 rounded-2xl max-w-full break-words flex gap-3 items-end
              ${isOwn
                  ? "bg-blue-500 text-white rounded-br-md"
                  : "bg-gray-200 text-black rounded-bl-md"
                }
              ${isLastInGroup ? (isOwn ? "rounded-br-md" : "rounded-bl-md") : ""
                }
            `}
            >
              {/* Message Type Handling */}
              {message.bodyType === "text" && (
                <p className="text-md leading-relaxed whitespace-pre-wrap break-words">
                  {message.body}
                </p>
              )}

              {message.bodyType === "image" && (
                <div className="space-y-2">
                  <img
                    src={`${NODE_API_URL}/static/messageDocs/${message.body}`}
                    alt="Shared image"
                    className="max-w-80 h-auto rounded-lg bg-white"
                    style={{ maxHeight: "300px" }}
                    onClick={() => setPreviewImage(`${NODE_API_URL}/static/messageDocs/${message.body}`)}

                  />
                </div>
              )}

              {message.bodyType === "file" && (
                <button
                  onClick={() => handleDownload(`${NODE_API_URL}/static/messageDocs/${message.body}`)}
                  className="flex items-center space-x-3 p-3 bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-all cursor-pointer group w-full text-left"
                >
                  <div className="w-10 h-10 bg-white bg-opacity-30 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-opacity-50 transition-all">
                    <FiFile className="w-5 h-5 " />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate ">
                      {message.body.split("/").pop() || "File"}
                    </p>
                    <p className="text-xs opacity-75  group-hover:opacity-100">
                      Click to download
                    </p>
                  </div>
                  <FiDownload className="w-4 h-4 opacity-75 group-hover:opacity-100 flex-shrink-0" />
                </button>
              )}

              {/* Message Info */}
              <div
                className={`
              flex items-center space-x-1 mt-1 px-1 text-nowrap
              ${isOwn ? "justify-end" : "justify-end"}
            `}
              >
                <span className={`text-xs opacity-70 ${isOwn ? "text-white" : "text-gray-600"}`} >
                  {formatMessageTime(message?.createdAt)}
                </span>
                <div className="flex items-center">
                {getMessageStatusIcon()}
                </div>
              </div>
            </div>
          </div>

          {/* Spacer for own messages when no avatar */}
          {showAvatar && isOwn && <div className="w-8 h-8 flex-shrink-0" />}
        </div>
      </div>
      {previewImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

          {/* Close Button */}
          <button
            className="absolute top-4 right-4 bg-white text-black rounded-full p-2 hover:bg-gray-200 transition"
            onClick={() => setPreviewImage(null)}
          >
            <FiX className="w-4 h-4" />
          </button>

          {/* Download Button */}
          <button
            className="absolute top-4 right-14 bg-white text-black rounded-full p-2 hover:bg-gray-200 transition"
            onClick={() => handleDownload(previewImage)}
          >
            <FiDownload className="w-4 h-4" />
          </button>

          {/* Full Image */}
          <img
            src={previewImage}
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-xl"
            alt="Preview"
          />
        </div>
      )}
    </>

  );
};

export default MessageBubble;
