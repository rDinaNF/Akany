// src/components/ui/label.jsx
import React from 'react';

export const Label = ({ children, htmlFor, className = '' }) => (
  <label htmlFor={htmlFor} className={`block text-sm font-medium text-gray-700 ${className}`.trim()}>
    {children}
  </label>
);

export default Label;
