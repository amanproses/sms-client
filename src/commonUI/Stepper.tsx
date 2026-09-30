import React from 'react';
import { FaCheck } from 'react-icons/fa';

export interface StepItem {
  label: string;
  title?: string;
}

export interface StepperProps {
  steps: StepItem[];
  title: string;
  activeStep: number; // 1-indexed for active step (e.g. 1, 2, 3)
  onStepClick?: (stepNumber: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ steps,activeStep, onStepClick }) => {
  return (
    <div className="w-full flex items-center justify-between relative mb-6 md:mb-8 mt-2 px-2 md:px-4">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = activeStep === stepNumber;
        const isCompleted = activeStep > stepNumber;
        
        return (
          <div key={index} className="flex flex-col items-center relative flex-1">
            {/* The line connecting steps */}
            {index !== steps.length - 1 && (
              <div 
                className={`absolute top-3 md:top-4 left-[50%] w-full h-[2px] ${
                  isCompleted ? 'bg-primary' : 'bg-gray-200'
                }`}
              ></div>
            )}
            
            <div 
              onClick={() => isCompleted && onStepClick && onStepClick(stepNumber)}
              className={`w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full text-xs md:text-sm font-semibold z-10 transition-colors ${isCompleted ? 'cursor-pointer' : ''} ${
                isActive 
                  ? 'bg-primary text-white ring-[3px] md:ring-4 ring-primary/20' 
                  : isCompleted 
                    ? 'bg-primary text-white hover:bg-primary/90' 
                    : 'bg-white text-gray-400 border-2 border-gray-200'
              }`}
            >
              {isCompleted ? <FaCheck className="w-2 h-2 md:w-3 md:h-3" /> : stepNumber}
            </div>
            
            <span 
              onClick={() => isCompleted && onStepClick && onStepClick(stepNumber)}
              className={`text-[10px] md:text-xs mt-1 md:mt-2 font-medium absolute -bottom-5 md:-bottom-6 w-max max-w-[60px] md:max-w-none text-center whitespace-normal md:whitespace-nowrap leading-tight ${isCompleted ? 'cursor-pointer hover:text-primary/90' : ''} ${
                isActive ? 'text-primary font-bold' : isCompleted ? 'text-primary' : 'text-gray-400'
              } hidden sm:block`}
              title={step.title}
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
