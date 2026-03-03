// src/pages/ReportCard.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../components/ui/select';
import { getStoredData, mockStudents, mockGrades, mockSubjects } from '../mock/schoolData';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';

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

  return { subjects, globalTotal, globalCount, globalAverage };
}

export default function ReportCard() {
  const { studentId: paramStudentId } = useParams();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [grades, setGrades] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [selectedStudentId, setSelectedStudentId] = useState(paramStudentId || '');
  const [trimester, setTrimester] = useState('ALL'); // 'T1' | 'T2' | 'T3' | 'ALL'

  useEffect(() => {
    // Charger les données mock / localStorage
    const s = getStoredData('students', mockStudents);
    const g = getStoredData('grades', mockGrades);
    const sub = getStoredData('subjects', mockSubjects);

    setStudents(Array.isArray(s) ? s : []);
    setGrades(Array.isArray(g) ? g : []);
    setSubjects(Array.isArray(sub) ? sub : []);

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

  const { subjects: subjectsAgg, globalTotal, globalCount, globalAverage } = useMemo(
    () => computeAggregates(gradesForStudent, visibleTrimesters),
    [gradesForStudent, visibleTrimesters]
  );

  const handlePrint = () => {
    window.print();
  };

  const handleOpenStudent = (id) => {
    // naviguer vers la fiche élève si besoin
    navigate(`/students`);
    // on pourrait naviguer vers une route détaillée si existante
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Bulletin de notes</h1>
          <p className="text-gray-600 mt-1">Générer le bulletin d'un élève et l'imprimer</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-72">
            <Select value={selectedStudentId} onValueChange={(v) => setSelectedStudentId(v)}>
              <SelectTrigger>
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

          <div>
            <Select value={trimester} onValueChange={(v) => setTrimester(v)}>
              <SelectTrigger>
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

          <Button onClick={handlePrint}>Imprimer</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Prévisualisation du bulletin</CardTitle>
        </CardHeader>
        <CardContent>
          <div id="bulletin" className="bg-white p-6 rounded shadow">
            {/* En-tête */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-semibold">École Primaire</h2>
                <p className="text-sm text-gray-600">Bulletin scolaire</p>
              </div>
              <div className="text-sm text-right">
                <div>Date d'édition: {formatDateToDDMMYYYY(new Date().toISOString())}</div>
                <div>Année scolaire: {new Date().getFullYear()}</div>
              </div>
            </div>

            {/* Informations élève */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-600">Nom et prénom</p>
                <p className="font-medium">{student ? `${student.prenom} ${student.nom}` : '—'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Classe</p>
                <p className="font-medium">{student?.classe || '—'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date de naissance</p>
                <p className="font-medium">{student?.dateNaissance ? formatDateToDDMMYYYY(student.dateNaissance) : '—'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Trimestres affichés</p>
                <p className="font-medium">{visibleTrimesters.join(', ')}</p>
              </div>
            </div>

            {/* Tableau des matières / notes */}
            <div className="overflow-x-auto">
              <table className="w-full border-separate border-spacing-0">
                <thead>
                  <tr>
                    <th className="text-left px-3 py-2">Matière</th>
                    {visibleTrimesters.map(t => (
                      <th key={t} className="text-left px-3 py-2">{t}</th>
                    ))}
                    <th className="text-left px-3 py-2">Total</th>
                    <th className="text-left px-3 py-2">Moyenne</th>
                  </tr>
                </thead>

                <tbody>
                  {subjectsAgg.length === 0 ? (
                    <tr>
                      <td colSpan={3 + visibleTrimesters.length} className="text-center py-6">Aucune note disponible</td>
                    </tr>
                  ) : (
                    subjectsAgg.map(s => {
                      // construire map trimestre->note pour affichage
                      const notesByTrim = {};
                      gradesForStudent.forEach(g => {
                        if (g.matiere === s.matiere && visibleTrimesters.includes(g.trimestre)) {
                          notesByTrim[g.trimestre] = g.note;
                        }
                      });

                      return (
                        <tr key={s.matiere} className="odd:bg-white even:bg-gray-50">
                          <td className="px-3 py-2 font-medium">{s.matiere}</td>
                          {visibleTrimesters.map(t => (
                            <td key={t} className="px-3 py-2">{notesByTrim[t] != null ? `${notesByTrim[t]}` : '-'}</td>
                          ))}
                          <td className="px-3 py-2">{s.total}</td>
                          <td className="px-3 py-2">{s.moyenne != null ? s.moyenne.toFixed(2) : '-'}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>

                <tfoot>
                  <tr>
                    <td className="px-3 py-3 font-semibold">Total général</td>
                    <td colSpan={visibleTrimesters.length} />
                    <td className="px-3 py-3 font-semibold">{globalTotal}</td>
                    <td className="px-3 py-3 font-semibold">{globalAverage != null ? globalAverage.toFixed(2) : '-'}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Observations et signature */}
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600">Observations</p>
                <div className="min-h-[80px] border border-gray-200 rounded p-3 text-sm">
                  {gradesForStudent.length ? gradesForStudent.map(g => g.commentaire).filter(Boolean).join(' — ') : 'Aucune observation.'}
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-600">Signature du professeur</p>
                <div className="mt-8 border-t border-gray-200 pt-4 text-sm">Nom et signature</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}