// src/components/ui/card.jsx
import React from 'react';

export const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg shadow-sm ${className}`.trim()}>{children}</div>
);

export const CardHeader = ({ children, className = '' }) => (
  <div className={`px-4 py-3 border-b ${className}`.trim()}>{children}</div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold ${className}`.trim()}>{children}</h3>
);

export const CardDescription = ({ children, className = '' }) => (
  <p className={`text-sm text-gray-500 ${className}`.trim()}>{children}</p>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`p-4 ${className}`.trim()}>{children}</div>
);

export default Card;