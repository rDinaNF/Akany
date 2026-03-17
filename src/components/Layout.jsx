// src/components/Layout.jsx
import React, { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { GraduationCap, LayoutDashboard, Users, BookOpen, School, ClipboardList, LogOut, Menu, X } from 'lucide-react';
import { toast } from 'sonner';

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Initialisation propre sans effet
  const [currentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  // ✅ État pour le menu mobile
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ✅ Effet uniquement pour redirection
  useEffect(() => {
    if (!currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  // Fermer le menu mobile lors d'un changement de route
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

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

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-slate-200/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-slate-900 to-slate-700 rounded-xl flex items-center justify-center shadow-lg">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Akany Ando</h1>
            <p className="text-left text-xs font-medium text-slate-500 uppercase tracking-widest">School</p>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path}>
              <Button
                variant={isActive ? 'default' : 'ghost'}
                className={`w-full justify-start rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-slate-900 text-white shadow-md hover:bg-slate-800' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 mr-3 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                <span className="font-medium">{item.label}</span>
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200/50 glass">
        {currentUser && (
          <div className="mb-4 px-3 py-3 bg-slate-900/5 rounded-xl border border-slate-200/50">
            <p className="text-left text-sm font-semibold text-slate-900">
              {currentUser.prenom} {currentUser.nom}
            </p>
            <p className="text-xs text-slate-500 font-medium capitalize text-left">{currentUser.role}</p>
          </div>
        )}
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-3" />
          <span className="font-medium">Déconnexion</span>
        </Button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 glass border-b z-20 px-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-6 h-6 text-slate-900" />
          <span className="font-bold text-slate-900">Akany Ando</span>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-slate-900"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </header>

      {/* Backdrop for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Desktop */}
      <aside className={`fixed left-0 top-0 h-full w-64 glass border-r z-40 transition-transform duration-300 lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </aside>

      {/* Main content */}
      <main className={`transition-all duration-300 pt-16 lg:pt-0 lg:ml-64 p-4 md:p-8 min-h-screen`}>
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;