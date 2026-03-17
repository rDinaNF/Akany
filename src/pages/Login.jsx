// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { mockUsers } from '../mock/schoolData';
import { GraduationCap } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const user = mockUsers.find(u => u.email === email && u.password === password);

      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        toast.success('Connexion réussie !');
        navigate('/dashboard');
      } else {
        toast.error('Email ou mot de passe incorrect');
      }
      setLoading(false);
    }, 700);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full -mr-48 -mt-48 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full -ml-48 -mb-48 blur-3xl" />

      <Card className="w-full max-w-md mx-auto border-none shadow-2xl glass-dark md:glass relative z-10 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500" />
        
        <CardHeader className="space-y-4 text-center pt-10 pb-6">
          <div className="mx-auto w-20 h-20 bg-slate-900 rounded-2xl flex items-center justify-center shadow-xl mb-2 rotate-3 hover:rotate-0 transition-transform duration-300">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <div>
            <CardTitle className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Akany Ando</CardTitle>
            <CardDescription className="text-sm font-bold text-slate-500 tracking-widest uppercase mt-1">Plateforme de Gestion</CardDescription>
          </div>
        </CardHeader>

        <CardContent className="px-6 sm:px-10 pb-10">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider">Adresse e-mail</Label>
              <div className="relative group">
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@ecole.fr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 rounded-xl bg-white/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" name="password" className="text-xs font-bold text-slate-700 uppercase tracking-wider">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 rounded-xl bg-white/50"
              />
            </div>

            <Button type="submit" className="w-full h-12 mt-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg shadow-slate-900/10 transition-all active:scale-[0.98]" disabled={loading}>
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Validation...</span>
                </div>
              ) : 'S\'identifier'}
            </Button>
          </form>

          <div className="mt-10 p-5 bg-slate-50/50 rounded-2xl border border-slate-100 flex flex-col gap-3">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center border-b border-slate-100 pb-2">Accès Démo</p>
            <div className="grid grid-cols-1 gap-2 text-xs">
              <div className="flex justify-between items-center group cursor-pointer" onClick={() => {setEmail('admin@ecole.fr'); setPassword('admin123');}}>
                <span className="text-slate-500 font-medium">Administrateur</span>
                <span className="font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">Utiliser</span>
              </div>
              <div className="flex justify-between items-center group cursor-pointer" onClick={() => {setEmail('prof1@ecole.fr'); setPassword('prof123');}}>
                <span className="text-slate-500 font-medium">Enseignant</span>
                <span className="font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">Utiliser</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}