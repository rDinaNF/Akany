// src/components/ui/select.jsx
import React from 'react';

export const Select = ({ value, onValueChange, children, className = '' }) => {
  // children expected to be SelectItem components
  return (
    <div className={className}>
      <select value={value} onChange={(e) => onValueChange?.(e.target.value)} className="border rounded-md px-3 py-2 w-full">
        {React.Children.map(children, (child) => child)}
      </select>
    </div>
  );
};

export const SelectTrigger = ({ children }) => <div>{children}</div>;
export const SelectValue = ({ placeholder }) => <option value="">{placeholder}</option>;
export const SelectContent = ({ children }) => <>{children}</>;
export const SelectItem = ({ value, children }) => <option value={value}>{children}</option>;

export default Select;
