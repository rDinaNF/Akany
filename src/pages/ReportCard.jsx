// src/pages/ReportCard.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../components/ui/select';
import { getStoredData, mockStudents, mockGrades } from '../mock/schoolData';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { BookOpen } from 'lucide-react';

/**
 * Petit utilitaire local pour formater une date ISO (YYYY-MM-DD ou ISO complet)
 * en dd-mm-yyyy. On évite les problèmes de fuseau en parsant la chaîne.
 */
function formatDateToDDMMYYYY(iso) {
  if (!iso) return '';
  // si déjà au format dd-mm-yyyy, renvoyer tel quel
  if (/^\d{2}-\d{2}-\d{4}$/.test(iso)) return iso;
  // extraire YYYY-MM-DD si la chaîne contient un T
  const datePart = iso.split('T')[0];
  const m = datePart.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  const [, yyyy, mm, dd] = m;
  return `${dd}-${mm}-${yyyy}`;
}

/**
 * Calcule les agrégats par matière et les totaux généraux.
 * visibleTrimesters : array ['T1','T2',...]
 */
function computeAggregates(gradesForStudent, visibleTrimesters) {
  const bySubject = {};

  gradesForStudent.forEach(g => {
    if (!visibleTrimesters.includes(g.trimestre)) return;
    const key = g.matiere || g.matiereId || 'Inconnue';
    if (!bySubject[key]) bySubject[key] = { notes: {}, notesList: [], surList: [] };
    // on garde la note par trimestre (une note par matière/trimestre attendue)
    bySubject[key].notes[g.trimestre] = Number(g.note);
    bySubject[key].notesList.push(Number(g.note));
    bySubject[key].surList.push(Number(g.sur) || 0);
  });

  const subjects = Object.keys(bySubject).map(matiere => {
    const notesObj = bySubject[matiere].notes;
    const notesList = bySubject[matiere].notesList;
    const surList = bySubject[matiere].surList;
    const total = notesList.reduce((a, b) => a + b, 0);
    const totalSur = surList.reduce((a, b) => a + b, 0);
    const moyenne = notesList.length ? total / notesList.length : null;
    return { matiere, notesObj, notesList, surList, total, totalSur, moyenne };
  });

  const globalTotal = subjects.reduce((a, s) => a + s.total, 0);
  const globalCount = subjects.reduce((a, s) => a + s.notesList.length, 0);
  const globalAverage = globalCount ? globalTotal / globalCount : null;

  return { subjects, globalTotal, globalAverage };
}

export default function ReportCard() {
  const { studentId: paramStudentId } = useParams();

  const [students, setStudents] = useState([]);
  const [grades, setGrades] = useState([]);

  const [selectedStudentId, setSelectedStudentId] = useState(paramStudentId || '');
  const [trimester, setTrimester] = useState('ALL'); // 'T1' | 'T2' | 'T3' | 'ALL'

  useEffect(() => {
    // Charger les données mock / localStorage
    const s = getStoredData('students', mockStudents);
    const g = getStoredData('grades', mockGrades);

    setStudents(Array.isArray(s) ? s : []);
    setGrades(Array.isArray(g) ? g : []);

    // si paramStudentId présent, le sélectionner ; sinon sélectionner le premier élève si aucun sélectionné
    if (paramStudentId) {
      setSelectedStudentId(paramStudentId);
    } else if (!selectedStudentId && Array.isArray(s) && s.length > 0) {
      setSelectedStudentId(s[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramStudentId]);

  // Trimestres visibles selon le filtre
  const visibleTrimesters = useMemo(() => {
    if (trimester === 'ALL') return ['T1', 'T2', 'T3'];
    return [trimester];
  }, [trimester]);

  // Élève sélectionné
  const student = useMemo(() => students.find(s => s.id === selectedStudentId) || null, [students, selectedStudentId]);

  // Notes de l'élève
  const gradesForStudent = useMemo(() => {
    if (!selectedStudentId) return [];
    return grades.filter(g => g.eleveId === selectedStudentId);
  }, [grades, selectedStudentId]);

  const { subjects: subjectsAgg, globalTotal, globalAverage } = useMemo(
    () => computeAggregates(gradesForStudent, visibleTrimesters),
    [gradesForStudent, visibleTrimesters]
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-left text-2xl font-bold">Bulletin de notes</h1>
          <p className="text-gray-600 mt-1">Générer le bulletin d'un élève et l'imprimer</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="w-full sm:w-72">
            <Select value={selectedStudentId} onValueChange={(v) => setSelectedStudentId(v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sélectionner un élève" />
              </SelectTrigger>
              <SelectContent>
                {students.map(s => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.prenom} {s.nom} — {s.classe || '—'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto">
            <Select value={trimester} onValueChange={(v) => setTrimester(v)}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Tous les trimestres</SelectItem>
                <SelectItem value="T1">Trimestre 1</SelectItem>
                <SelectItem value="T2">Trimestre 2</SelectItem>
                <SelectItem value="T3">Trimestre 3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handlePrint} className="w-full sm:w-auto">Imprimer</Button>
        </div>
      </div>

      <Card className="border-none shadow-none bg-transparent lg:bg-white lg:border lg:shadow-sm">
        <CardHeader className="hidden lg:block">
          <CardTitle>Prévisualisation du bulletin</CardTitle>
        </CardHeader>
        <CardContent className="p-0 sm:p-6">
          <div id="bulletin" className="bg-white p-4 sm:p-10 rounded-xl shadow-2xl border border-slate-100 max-w-4xl mx-auto my-0 sm:my-8 print:shadow-none print:border-none print:m-0 print:p-0">
            {/* Header / Seal */}
            <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start space-y-4 sm:space-y-0 mb-10 pb-8 border-b-2 border-slate-900">
              <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg print:shadow-none">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Akany Ando</h2>
                  <p className="text-sm font-bold text-slate-500 tracking-[0.2em] uppercase">Excellence Scolaire</p>
                </div>
              </div>
              <div className="text-center sm:text-right">
                <h3 className="text-xl font-bold text-slate-900 uppercase">Bulletin Officiel</h3>
                <p className="text-sm font-medium text-slate-500">Année Académique {new Date().getFullYear()}-{new Date().getFullYear() + 1}</p>
              </div>
            </div>

            {/* Student Info Box */}
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 border border-slate-100 print:bg-transparent print:border-slate-200">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Élève</p>
                <p className="font-bold text-slate-900 text-lg uppercase">{student ? `${student.prenom} ${student.nom}` : '—'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Classe / Niveau</p>
                <p className="font-bold text-slate-900 text-lg">{student?.classe || '—'} <span className="text-slate-300 font-light mx-1">|</span> {student?.niveau || '—'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date de Naissance</p>
                <p className="font-bold text-slate-900 text-lg">{student?.dateNaissance ? formatDateToDDMMYYYY(student.dateNaissance) : '—'}</p>
              </div>
              <div className="space-y-1 text-left sm:text-right lg:text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Période</p>
                <p className="font-bold text-slate-900 text-lg uppercase">{trimester === 'ALL' ? 'Annuel' : trimester}</p>
              </div>
            </div>

            {/* Grades Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 mb-10">
              <table className="w-full border-collapse min-w-[600px] sm:min-w-0">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="text-left px-6 py-4 font-bold uppercase tracking-wider text-xs">Matières Enseignées</th>
                    {visibleTrimesters.map(t => (
                      <th key={t} className="text-center px-4 py-4 font-bold uppercase tracking-wider text-xs">{t}</th>
                    ))}
                    <th className="text-center px-6 py-4 font-bold uppercase tracking-wider text-xs bg-slate-800">Total / 20</th>
                    <th className="text-center px-6 py-4 font-bold uppercase tracking-wider text-xs bg-slate-700">Moyenne</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {subjectsAgg.length === 0 ? (
                    <tr>
                      <td colSpan={3 + visibleTrimesters.length} className="text-center py-12 text-slate-400 font-medium italic">Aucun relevé de notes pour cette période</td>
                    </tr>
                  ) : (
                    subjectsAgg.map(s => {
                      const notesByTrim = {};
                      gradesForStudent.forEach(g => {
                        if (g.matiere === s.matiere && visibleTrimesters.includes(g.trimestre)) {
                          notesByTrim[g.trimestre] = g.note;
                        }
                      });

                      return (
                        <tr key={s.matiere} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-700">{s.matiere}</td>
                          {visibleTrimesters.map(t => (
                            <td key={t} className="px-4 py-4 text-center font-medium text-slate-600">
                              {notesByTrim[t] != null ? (
                                <span className={Number(notesByTrim[t]) < 10 ? 'text-red-500 font-bold' : ''}>{notesByTrim[t]}</span>
                              ) : '-'}
                            </td>
                          ))}
                          <td className="px-6 py-4 text-center font-black text-slate-900 bg-slate-50/50">{s.total}</td>
                          <td className="px-6 py-4 text-center font-black text-slate-900 bg-slate-100/30">
                            {s.moyenne != null ? (
                              <span className={s.moyenne < 10 ? 'text-red-600' : 'text-indigo-600'}>{s.moyenne.toFixed(2)}</span>
                            ) : '-'}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>

                <tfoot>
                  <tr className="bg-slate-50 border-t-2 border-slate-200">
                    <td className="px-6 py-6 font-black text-slate-900 uppercase tracking-tighter text-lg">Résultat Global</td>
                    <td colSpan={visibleTrimesters.length} />
                    <td className="px-6 py-6 text-center font-black text-slate-900 text-xl">{globalTotal}</td>
                    <td className="px-6 py-6 text-center">
                      <div className={`inline-block px-4 py-2 rounded-xl font-black text-xl shadow-sm ${globalAverage && globalAverage >= 10 ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                        }`}>
                        {globalAverage != null ? globalAverage.toFixed(2) : '-'}
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Observations and Footer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 pb-10">
              <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-l-4 border-slate-900 pl-3">Appréciation de l'équipe pédagogique</h4>
                <div className="min-h-[120px] bg-slate-50 border border-slate-100 rounded-2xl p-6 text-sm text-slate-600 leading-relaxed italic print:bg-transparent print:border-slate-200">
                  {gradesForStudent.length ? gradesForStudent.map(g => g.commentaire).filter(Boolean).join(' — ') : 'Aucune observation enregistrée pour cette période.'}
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div className="text-right space-y-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fait à Paris, le {formatDateToDDMMYYYY(new Date().toISOString())}</p>
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-widest">Le Directeur d'Établissement</p>
                </div>
                <div className="mt-12 border-b-2 border-dashed border-slate-200 h-24 relative">
                  <span className="absolute -bottom-6 right-0 text-[10px] font-medium text-slate-400 italic">Cachet et Signature Authentifiés</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}