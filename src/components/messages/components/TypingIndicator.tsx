"use client";

import React from 'react';


const TypingIndicator= ({ userName, isVisible }: any) => {
  if (!isVisible) return null;

  return (
    <div className="flex items-center space-x-2 px-4 py-2 animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
        <span className="text-xs font-medium text-gray-600">
          {userName?.charAt(0) || 'U'}
        </span>
      </div>
      
      <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-2">
        <div className="flex space-x-1">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
