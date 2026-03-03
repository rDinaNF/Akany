// src/components/ui/dialog.jsx
import React from 'react';

export const Dialog = ({ children }) => {
  // onOpenChange is expected to be a setter; this is a minimal wrapper
  return <div>{children}</div>;
};

export const DialogTrigger = ({ children, asChild, ...props }) => {
  return asChild ? React.cloneElement(children, props) : <button {...props}>{children}</button>;
};

export const DialogContent = ({ children }) => <div className="bg-white rounded-md shadow p-4">{children}</div>;
export const DialogHeader = ({ children }) => <div className="mb-2">{children}</div>;
export const DialogTitle = ({ children }) => <h3 className="text-lg font-semibold">{children}</h3>;

export default Dialog;
