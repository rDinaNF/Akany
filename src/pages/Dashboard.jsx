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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-600 mt-1">
          Bienvenue, {currentUser.prenom} {currentUser.nom} {currentUser.role ? `(${currentUser.role})` : ''}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Activités récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 pb-3 border-b">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                <div>
                  <p className="text-sm font-medium">Nouveau élève inscrit</p>
                  <p className="text-left text-xs text-gray-500">Il y a 2 heures</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 pb-3 border-b">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                <div>
                  <p className="text-sm font-medium">Notes saisies - Mathématiques CP-A</p>
                  <p className="text-left text-xs text-gray-500">Il y a 5 heures</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
                <div>
                  <p className="text-sm font-medium">Nouvelle classe créée - CE2-B</p>
                  <p className="text-left text-xs text-gray-500">Hier</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition par niveau</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['CP', 'CE1', 'CE2', 'CM1', 'CM2'].map((niveau) => {
                const count = Array.isArray(stats.studentsList)
                  ? stats.studentsList.filter(s => s.niveau === niveau).length
                  : 0;
                const percentage = stats.students > 0 ? Math.round((count / stats.students) * 100) : 0;
                return (
                  <div key={niveau}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{niveau}</span>
                      <span className="text-gray-600">{count} élèves ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full transition-all"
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