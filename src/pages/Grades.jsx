// src/pages/Grades.jsx
import { formatDateToDDMMYYYY } from '../utils/date';
import React, { useState, useEffect, useMemo } from 'react';
import { Label } from '../components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../components/ui/select';
import { toast } from 'sonner';
import { Pencil, Trash2, Search, Filter, FileText } from 'lucide-react';
import { getStoredData, setStoredData, mockGrades, mockStudents, mockSubjects } from '../mock/schoolData';
import { useNavigate } from 'react-router-dom';

// Simple Modal réutilisable (overlay)
function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          </div>
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function Grades() {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // null => add mode
  const [searchTerm, setSearchTerm] = useState('');
  const [trimesterFilter, setTrimesterFilter] = useState('T1'); // default to T1
  const [classFilter, setClassFilter] = useState(''); // '' means all classes

  const navigate = useNavigate();

  const [form, setForm] = useState({
    eleveId: '',
    classe: '',
    matiereId: '',
    note: '',
    sur: '20',
    trimestre: 'T1',
    date: new Date().toISOString().slice(0, 10),
    commentaire: ''
  });

  useEffect(() => {
    setGrades(getStoredData('grades', mockGrades));
    setStudents(getStoredData('students', mockStudents));
    setSubjects(getStoredData('subjects', mockSubjects));
  }, []);

  // derive available classes from students (unique)
  const classesDisponibles = useMemo(() => {
    const setC = new Set();
    students.forEach(s => {
      if (s.classe) setC.add(s.classe);
    });
    return Array.from(setC).sort();
  }, [students]);

  // When eleveId changes, update classe in form automatically
  useEffect(() => {
    if (!form.eleveId) {
      setForm(prev => ({ ...prev, classe: '' }));
      return;
    }
    const student = students.find(s => s.id === form.eleveId);
    const classe = student?.classe || '';
    setForm(prev => ({ ...prev, classe }));
  }, [form.eleveId, students]);

  // Filtrage combiné : recherche + trimestre + classe
  const filteredGrades = grades.filter(g => {
    const q = searchTerm.trim().toLowerCase();
    if (trimesterFilter && g.trimestre !== trimesterFilter) return false;
    if (classFilter) {
      const student = students.find(s => s.id === g.eleveId);
      if (!student || (student.classe || '') !== classFilter) return false;
    }
    if (!q) return true;
    return (
      (g.eleveName || '').toLowerCase().includes(q) ||
      (g.matiere || '').toLowerCase().includes(q) ||
      (g.trimestre || '').toLowerCase().includes(q) ||
      (g.classe || '').toLowerCase().includes(q)
    );
  });

  // Ouvre le modal pour l'ajout
  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      eleveId: students[0]?.id || '',
      classe: students[0]?.classe || '',
      matiereId: subjects[0]?.id || '',
      note: '',
      sur: '20',
      trimestre: trimesterFilter || 'T1',
      date: new Date().toISOString().slice(0, 10),
      commentaire: ''
    });
    setIsModalOpen(true);
  };

  // Ouvre le modal pour l'édition (préremplit le formulaire)
  const handleOpenEdit = (grade) => {
    setEditingId(grade.id);
    setForm({
      eleveId: grade.eleveId || (students[0]?.id || ''),
      classe: students.find(s => s.id === grade.eleveId)?.classe || '',
      matiereId: grade.matiereId || (subjects[0]?.id || ''),
      note: grade.note != null ? String(grade.note) : '',
      sur: grade.sur != null ? String(grade.sur) : '20',
      trimestre: grade.trimestre || trimesterFilter || 'T1',
      date: grade.date || new Date().toISOString().slice(0, 10),
      commentaire: grade.commentaire || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation minimale
    if (!form.eleveId) {
      toast.error('Veuillez sélectionner un élève');
      return;
    }
    if (!form.matiereId) {
      toast.error('Veuillez sélectionner une matière');
      return;
    }
    if (form.note === '') {
      toast.error('Veuillez saisir la note');
      return;
    }

    const student = students.find(s => s.id === form.eleveId);
    const subject = subjects.find(s => s.id === form.matiereId);

    const gradeData = {
      id: editingId || Date.now().toString(),
      eleveId: form.eleveId,
      eleveName: `${student?.prenom || ''} ${student?.nom || ''}`.trim(),
      classe: student?.classe || form.classe || '',
      matiereId: form.matiereId,
      matiere: subject?.nom || '',
      note: Number(form.note),
      sur: Number(form.sur),
      trimestre: form.trimestre,
      date: form.date || new Date().toISOString().slice(0, 10),
      commentaire: form.commentaire || ''
    };

    let updatedGrades;
    if (editingId) {
      updatedGrades = grades.map(g => g.id === editingId ? gradeData : g);
      toast.success('Note mise à jour');
    } else {
      updatedGrades = [gradeData, ...grades];
      toast.success('Note ajoutée');
    }

    setGrades(updatedGrades);
    setStoredData('grades', updatedGrades);
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Supprimer cette note ?')) return;
    const updated = grades.filter(g => g.id !== id);
    setGrades(updated);
    setStoredData('grades', updated);
    toast.success('Note supprimée');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Gestion des notes</h1>
          <p className="text-left text-gray-600 mt-1">{grades.length} notes enregistrées</p>
        </div>

        {/* Barre de recherche + bouton Ajouter */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher une note, élève, matière ou classe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleOpenAdd}>
            Ajouter une note
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des notes</CardTitle>

          {/* Tablist trimestres + filtre par classe (à droite) */}
          <div className="mt-4 flex items-center justify-between">
            {/* Tablist */}
            <div role="tablist" aria-label="Trimestres" className="flex items-center gap-2">
              {['T1', 'T2', 'T3'].map((t, idx) => {
                const label = `Trimestre ${idx + 1}`;
                const active = trimesterFilter === t;
                return (
                  <button
                    key={t}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTrimesterFilter(t)}
                    className={`px-3 py-1 rounded-md text-sm font-medium ${active ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Filtre par classe : icône + combobox-like select */}
            <div className="flex items-center gap-2">
              <div className="flex items-center px-3 py-1 rounded-md bg-gray-50 border border-gray-200">
                <Filter className="w-4 h-4 text-gray-600 mr-2" />
                <label className="text-sm text-gray-700 mr-2">Classe</label>
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="bg-transparent text-sm outline-none"
                >
                  <option value="">Toutes</option>
                  {classesDisponibles.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Élève</TableHead>
                <TableHead>Classe</TableHead>
                <TableHead>Matière</TableHead>
                <TableHead>Note</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Commentaires</TableHead>
                <TableHead>Trimestre</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredGrades.length === 0 ? (
                <TableRow><TableCell colSpan={8} className="text-center py-4">Aucune note</TableCell></TableRow>
              ) : (
                filteredGrades.map(g => (
                  <TableRow key={g.id}>
                    <TableCell className="font-medium">{g.eleveName}</TableCell>
                    <TableCell><span className='px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs'>{g.classe || '-'}</span></TableCell>
                    <TableCell>{g.matiere}</TableCell>
                    <TableCell><span className='font-semibold text-green-600'>{g.note} / {g.sur}</span></TableCell>
                    <TableCell>{formatDateToDDMMYYYY(g.date)}</TableCell>
                    <TableCell>{g.commentaire || '-'}</TableCell>
                    <TableCell>{g.trimestre}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(g)}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(g.id)}>
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => navigate(`/report/${g.eleveId}`)} aria-label="Voir le bulletin">
                          <FileText className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modal add / edit */}
      <Modal open={isModalOpen} onClose={closeModal} title={editingId ? 'Modifier la note' : 'Ajouter une note'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Élève</Label>
            <Select value={form.eleveId} onValueChange={(v) => setForm(prev => ({ ...prev, eleveId: v }))}>
              <SelectTrigger><SelectValue placeholder="Choisir un élève" /></SelectTrigger>
              <SelectContent>
                {students.map(s => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.prenom} {s.nom}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Classe</Label>
              <Input value={form.classe || ''} readOnly />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => setForm(prev => ({ ...prev, date: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Matière</Label>
            <Select value={form.matiereId} onValueChange={(v) => setForm(prev => ({ ...prev, matiereId: v }))}>
              <SelectTrigger><SelectValue placeholder="Choisir une matière" /></SelectTrigger>
              <SelectContent>
                {subjects.map(s => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.nom}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="note">Note obtenue</Label>
              <Input id="note" type="number" step="0.5" value={form.note} onChange={(e) => setForm(prev => ({ ...prev, note: e.target.value }))} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sur">Sur (/20, /100...)</Label>
              <Input id="sur" type="number" value={form.sur} onChange={(e) => setForm(prev => ({ ...prev, sur: e.target.value }))} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Trimestre</Label>
            <Select value={form.trimestre} onValueChange={(v) => setForm(prev => ({ ...prev, trimestre: v }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="T1">Trimestre 1</SelectItem>
                <SelectItem value="T2">Trimestre 2</SelectItem>
                <SelectItem value="T3">Trimestre 3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="commentaire">Commentaire</Label>
            <Input id="commentaire" value={form.commentaire} onChange={(e) => setForm(prev => ({ ...prev, commentaire: e.target.value }))} />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="ghost" onClick={closeModal}>Annuler</Button>
            <Button type="submit">{editingId ? 'Mettre à jour' : 'Enregistrer'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}