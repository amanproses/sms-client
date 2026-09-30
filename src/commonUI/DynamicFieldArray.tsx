import React from 'react';
import CustomButton from './Button';
import CustomText from './Text';
import { RxCross2 } from 'react-icons/rx';

interface DynamicFieldArrayProps {
  title?: string;
  fields: any[];
  append: (data: any) => void;
  remove: (index: number) => void;
  defaultAppendValue: any;
  renderItem: (field: any, index: number) => React.ReactNode;
  isView?: boolean;
  addButtonText?: string;
  containerClassName?: string;
  itemClassName?: string;
}

const DynamicFieldArray: React.FC<DynamicFieldArrayProps> = ({
  title,
  fields,
  append,
  remove,
  defaultAppendValue,
  renderItem,
  isView = false,
  addButtonText = "Add More",
  containerClassName = "w-full",
  itemClassName = "p-4 border border-gray-200 rounded-lg relative mt-2 pt-8 md:pt-4",
}) => {
  return (
    <div className={containerClassName}>
      {title && (
        <div className="flex justify-between items-center mb-2">
          <CustomText className="font-semibold text-lg">
            {title}
          </CustomText>
          {!isView && (
            <CustomButton
              type="button"
              className="bg-primary text-white normal-case btn-sm h-8 min-h-8"
              onClick={() => append(defaultAppendValue)}
            >
              {addButtonText}
            </CustomButton>
          )}
        </div>
      )}
      
      {fields.map((field, index) => (
        <div key={field.id} className={itemClassName}>
          {index > 0 && !isView && (
            <button 
              type="button" 
              className="absolute top-1 right-1 text-red-500 hover:bg-red-50 p-1 rounded-full transition-colors z-10 cursor-pointer"
              onClick={() => remove(index)}
              title="Remove"
            >
              <RxCross2 className="w-5 h-5" />
            </button>
          )}
          
          {renderItem(field, index)}
        </div>
      ))}
    </div>
  );
};

export default DynamicFieldArray;
