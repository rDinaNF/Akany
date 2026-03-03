// src/components/ui/table.jsx
import React from 'react';

export const Table = ({ children, className = '' }) => (
  <div className={`w-full overflow-auto ${className}`.trim()}><table className="min-w-full">{children}</table></div>
);

export const TableHeader = ({ children }) => <thead>{children}</thead>;
export const TableBody = ({ children }) => <tbody>{children}</tbody>;
export const TableRow = ({ children }) => <tr>{children}</tr>;
export const TableHead = ({ children, className = '' }) => <th className={`px-4 py-2 text-left text-sm font-medium ${className}`.trim()}>{children}</th>;
export const TableCell = ({ children, className = '', colSpan }) => <td colSpan={colSpan} className={`px-4 py-2 text-sm ${className}`.trim()}>{children}</td>;

export default Table;
