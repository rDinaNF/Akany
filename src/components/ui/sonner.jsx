// src/components/ui/sonner.jsx
import 'sonner/dist/styles.css';
import React from 'react';
import { Toaster as SonnerToaster } from 'sonner';

// R�-exporter sous le nom Toaster attendu par votre App
export const Toaster = (props) => <SonnerToaster {...props} />;
export default Toaster;