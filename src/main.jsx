// src/main.jsx

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './App.css'; // ou App.css si vous préférez


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);