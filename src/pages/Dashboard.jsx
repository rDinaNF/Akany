// src/pages/Dashboard.jsx
import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Users, GraduationCap, BookOpen, ClipboardList } from 'lucide-react';
import { getStoredData, mockStudents, mockTeachers, mockClasses, mockSubjects } from '../mock/schoolData';

export default function Dashboard() {
  // Lazy read from storage synchronously and compute stats with useMemo
  const stats = useMemo(() => {
    const students = Array.isArray(getStoredData('students', mockStudents)) ? getStoredData('students', mockStudents) : [];
    const teachers = Array.isArray(getStoredData('teachers', mockTeachers)) ? getStoredData('teachers', mockTeachers) : [];
    const classes = Array.isArray(getStoredData('classes', mockClasses)) ? getStoredData('classes', mockClasses) : [];
    const subjects = Array.isArray(getStoredData('subjects', mockSubjects)) ? getStoredData('subjects', mockSubjects) : [];

    return {
      students: students.length,
      teachers: teachers.length,
      classes: classes.length,
      subjects: subjects.length,
      studentsList: students
    };
  }, []);

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const statCards = [
    { title: 'Élèves', value: stats.students, icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { title: 'Professeurs', value: stats.teachers, icon: GraduationCap, color: 'text-green-600', bgColor: 'bg-green-100' },
    { title: 'Classes', value: stats.classes, icon: BookOpen, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { title: 'Matières', value: stats.subjects, icon: ClipboardList, color: 'text-orange-600', bgColor: 'bg-orange-100' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-left text-2xl font-bold tracking-tight text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500 mt-2 font-medium">
            Ravi de vous revoir, <span className="text-slate-900">{currentUser.prenom} {currentUser.nom}</span> {currentUser.role ? `— ${currentUser.role}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-slate-600">Système en ligne</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border-none glass overflow-hidden">
              <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-150 ${stat.bgColor}`} />
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.title}</CardTitle>
                <div className={`p-2.5 rounded-xl ${stat.bgColor} shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-slate-900">{stat.value}</div>
                <p className="text-xs text-slate-400 mt-2 font-medium">Total enregistré</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <Card className="lg:col-span-2 border-none glass shadow-xl rounded-2xl">
          <CardHeader className="border-b border-slate-100/50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold text-slate-900">Activités récentes</CardTitle>
              <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Voir tout</button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {[
                { title: 'Nouveau élève inscrit', time: 'Il y a 2 heures', color: 'bg-blue-500', details: 'Lucas Durand a rejoint la classe CP-A' },
                { title: 'Notes saisies - Mathématiques', time: 'Il y a 5 heures', color: 'bg-green-500', details: 'Notes enregistrées pour la classe CP-A' },
                { title: 'Nouvelle classe créée', time: 'Hier', color: 'bg-purple-500', details: 'La classe CE2-B est maintenant disponible' }
              ].map((activity, i) => (
                <div key={i} className="flex items-start space-x-4 group">
                  <div className="relative mt-1">
                    <div className={`w-3 h-3 ${activity.color} rounded-full ring-4 ring-white shadow-sm`} />
                    {i !== 2 && <div className="absolute top-3 left-1.5 w-px h-12 bg-slate-100" />}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{activity.title}</p>
                      <span className="text-xs font-medium text-slate-400">{activity.time}</span>
                    </div>
                    <p className="text-left text-sm text-slate-500 mt-1">{activity.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Level Distribution */}
        <Card className="border-none glass shadow-xl rounded-2xl">
          <CardHeader className="border-b border-slate-100/50">
            <CardTitle className="text-xl font-bold text-slate-900">Répartition par niveau</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-5">
              {['CP', 'CE1', 'CE2', 'CM1', 'CM2'].map((niveau) => {
                const count = Array.isArray(stats.studentsList)
                  ? stats.studentsList.filter(s => s.niveau === niveau).length
                  : 0;
                const percentage = stats.students > 0 ? Math.round((count / stats.students) * 100) : 0;
                return (
                  <div key={niveau} className="group">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-bold text-slate-700">{niveau}</span>
                      <span className="text-slate-500 font-medium">{count} élèves <span className="text-slate-300 mx-1">|</span> {percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-indigo-600 to-violet-600 h-full rounded-full transition-all duration-1000 group-hover:shadow-[0_0_8px_rgba(79,70,229,0.5)]"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}