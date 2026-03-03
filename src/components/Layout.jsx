// src/components/Layout.jsx
import React, { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { GraduationCap, LayoutDashboard, Users, BookOpen, School, ClipboardList, LogOut } from 'lucide-react';
import { toast } from 'sonner';

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Initialisation propre sans effet
  const [currentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  // ✅ Effet uniquement pour redirection
  useEffect(() => {
    if (!currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    toast.success('Déconnexion réussie');
    navigate('/');
  };

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
    { path: '/students', icon: Users, label: 'Élèves' },
    { path: '/teachers', icon: GraduationCap, label: 'Professeurs' },
    { path: '/classes', icon: School, label: 'Classes' },
    { path: '/grades', icon: ClipboardList, label: 'Notes' },
    { path: '/report', icon: GraduationCap, label: 'Bulletins' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-10">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">École Primaire</h1>
              <p className="text-left text-xs text-gray-500">Gestion scolaire</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? 'default' : 'ghost'}
                  className={`w-full justify-start ${isActive ? '' : 'hover:bg-gray-100'}`}
                >
                  <Icon className="w-4 h-4 mr-3" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          {currentUser && (
            <div className="mb-3 px-3 py-2 bg-gray-50 rounded-lg">
              <p className="text-left text-sm font-medium text-gray-900">
                {currentUser.prenom} {currentUser.nom}
              </p>
              <p className="text-xs text-gray-500 capitalize text-left">{currentUser.role}</p>
            </div>
          )}
          <Button
            variant="ghost"
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-3" />
            Déconnexion
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;