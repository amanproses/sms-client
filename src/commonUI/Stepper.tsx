import React from 'react';
import { FaCheck } from 'react-icons/fa';

export interface StepItem {
  label: string;
}

export interface StepperProps {
  steps: StepItem[];
  activeStep: number; // 1-indexed for active step (e.g. 1, 2, 3)
  onStepClick?: (stepNumber: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ steps, activeStep, onStepClick }) => {
  return (
    <div className="w-full flex items-center justify-between relative mb-8 mt-2 px-4">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = activeStep === stepNumber;
        const isCompleted = activeStep > stepNumber;
        
        return (
          <div key={index} className="flex flex-col items-center relative flex-1">
            {/* The line connecting steps */}
            {index !== steps.length - 1 && (
              <div 
                className={`absolute top-4 left-[50%] w-full h-[2px] ${
                  isCompleted ? 'bg-primary' : 'bg-gray-200'
                }`}
              ></div>
            )}
            
            <div 
              onClick={() => isCompleted && onStepClick && onStepClick(stepNumber)}
              className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold z-10 transition-colors ${isCompleted ? 'cursor-pointer' : ''} ${
                isActive 
                  ? 'bg-primary text-white ring-4 ring-primary/20' 
                  : isCompleted 
                    ? 'bg-primary text-white hover:bg-primary/90' 
                    : 'bg-white text-gray-400 border-2 border-gray-200'
              }`}
            >
              {isCompleted ? <FaCheck className="w-3 h-3" /> : stepNumber}
            </div>
            
            <span 
              onClick={() => isCompleted && onStepClick && onStepClick(stepNumber)}
              className={`text-xs mt-2 font-medium absolute -bottom-6 w-max text-center ${isCompleted ? 'cursor-pointer hover:text-primary/90' : ''} ${
                isActive ? 'text-primary font-bold' : isCompleted ? 'text-primary' : 'text-gray-400'
              }`}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
