import React, { memo, useRef, useState, useCallback, useEffect } from "react";
import { FiSend, FiImage, FiFile } from "react-icons/fi";
import { HiPaperClip } from "react-icons/hi";

interface ChatInputProps {
  messageDisplay: string;
  selectedFiles: File[];
  isConnected: boolean;
  onSendMessage: () => void;
  onFileSelect: (event: any, type: "file" | "image") => void;
  onMessageChange: (value: string) => void;
  messageRef: React.RefObject<HTMLInputElement | null>;
}

const ChatInput = memo(({
  messageDisplay,
  selectedFiles,
  isConnected,
  onSendMessage,
  onFileSelect,
  onMessageChange,
  messageRef,
}: ChatInputProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const attachmentMenuRef = useRef<HTMLDivElement>(null);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        attachmentMenuRef.current &&
        !attachmentMenuRef.current.contains(event.target as Node)
      ) {
        setShowAttachmentMenu(false);
      }
    };

    if (showAttachmentMenu) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [showAttachmentMenu]);

  const handleImageClick = useCallback(() => {
    imageInputRef.current?.click();
  }, []);

  const handleFileClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleImageSelect = useCallback((e: any) => {
    onFileSelect(e, "image");
  }, [onFileSelect]);

  const handleFileSelectChange = useCallback((e: any) => {
    onFileSelect(e, "file");
  }, [onFileSelect]);

  return (
    <div className="p-4 bg-white border-t border-gray-200 rounded-b-xl rounded-t-xl">
      {/* Input Area */}
      <div className="flex items-center gap-2 relative">
        {/* Attachment Button */}
        <div className="relative" ref={attachmentMenuRef}>
          <button
            onClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            title="Attach files"
          >
            <HiPaperClip className="w-5 h-5 text-gray-600" />
          </button>

          {/* Attachment Menu */}
          {showAttachmentMenu && (
            <div className="absolute bottom-12 left-0 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-10 overflow-hidden">
              <button
                onClick={() => {
                  handleImageClick();
                  setShowAttachmentMenu(false);
                }}
                className="w-full px-4 py-2 text-left hover:bg-gray-500 flex items-center gap-2 text-sm cursor-pointer text-white"
              >
                <FiImage className="w-5 h-5" />
                Image
              </button>
              <button
                onClick={() => {
                  handleFileClick();
                  setShowAttachmentMenu(false);
                }}
                className="w-full px-4 py-2 text-left hover:bg-gray-500 flex items-center gap-2 text-sm border-t border-gray-600 cursor-pointer text-white"
              >
                <FiFile className="w-5 h-5" />
                File
              </button>
            </div>
          )}
        </div>

        {/* Hidden File Inputs */}
        <input
          ref={imageInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageSelect}
          className="hidden"
        />
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.xlsx,.xls"
          onChange={handleFileSelectChange}
          className="hidden"
        />

        {/* Message Input */}
        <input
          ref={messageRef}
          type="text"
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 pr-14"
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), onSendMessage())}
          onChange={(e) => onMessageChange(e.target.value)}
          disabled={!isConnected}
        />

        {/* Send Button */}
        <button
          onClick={onSendMessage}
          disabled={(!messageDisplay.trim() && selectedFiles.length === 0) || !isConnected}
          className="absolute right-2 p-2 rounded-full hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <FiSend
            className={`w-5 h-5 ${(messageDisplay.trim() || selectedFiles.length > 0) && isConnected
              ? "text-blue-500"
              : "text-gray-400"
              }`}
          />
        </button>
      </div>
    </div>
  );
});

ChatInput.displayName = "ChatInput";

export default ChatInput;

