// src/components/ui/button.jsx
import React from 'react';

export const Button = ({ children, className = '', variant = 'default', size, ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium';
  const variants = {
    default: 'bg-indigo-600 text-white hover:bg-indigo-700',
    ghost: 'bg-transparent hover:bg-gray-100',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
    outline: 'border border-gray-300 bg-white'
  };
  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: '',
    lg: 'px-4 py-2 text-base'
  };

  const cls = `${base} ${variants[variant] ?? variants.default} ${sizes[size] ?? ''} ${className}`.trim();

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
};

export default Button;
