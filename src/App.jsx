// src/App.jsx
import { useEffect } from 'react';
import './App.css'; // ou './index.css' selon votre fichier
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import { Toaster } from './components/ui/sonner';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Classes from './pages/Classes';
import Grades from './pages/Grades';
import Layout from './components/Layout';
import { initializeMockData } from './mock/schoolData';
import ReportCard from './pages/ReportCard';


// Utiliser la variable d'environnement Vite
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || '';
const API = BACKEND_URL ? `${BACKEND_URL}/api` : '';

if (API) {
  axios.defaults.baseURL = API;
}

function App() {
  useEffect(() => {
    initializeMockData();

    // Exemple d'appel test si API configurée
    const helloWorldApi = async () => {
      if (!API) return;
      try {
        const response = await axios.get('/');
        console.log(response.data.message);
      } catch (e) {
        console.error('Erreur requête /api :', e);
      }
    };

    helloWorldApi();
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/grades" element={<Grades />} />
            <Route path="/report" element={<ReportCard />} />
            <Route path="/report/:studentId" element={<ReportCard />} />
            
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </div>
  );
}




export default App;


