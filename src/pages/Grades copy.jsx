// src/pages/Grades.jsx

// Modifie cette ligne (ou ajoute-la si elle manque)
import { Label } from '../components/ui/label';
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../components/ui/select';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { toast } from 'sonner';
import { getStoredData, setStoredData, mockGrades, mockStudents, mockSubjects } from '../mock/schoolData';

export default function Grades() {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [form, setForm] = useState({
    eleveId: '',
    matiereId: '',
    note: '',
    sur: '20',
    trimestre: 'T1',
    commentaire: ''
  });

  useEffect(() => {
    const g = getStoredData('grades', mockGrades);
    const s = getStoredData('students', mockStudents);
    const sub = getStoredData('subjects', mockSubjects);
    setGrades(g);
    setStudents(s);
    setSubjects(sub);
  }, []);

  const handleOpenAdd = () => {
    setForm({
      eleveId: students[0]?.id || '',
      matiereId: subjects[0]?.id || '',
      note: '',
      sur: '20',
      trimestre: 'T1',
      commentaire: ''
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newGrade = {
      id: Date.now().toString(),
      eleveId: form.eleveId,
      eleveName: students.find(s => s.id === form.eleveId)?.prenom + ' ' + students.find(s => s.id === form.eleveId)?.nom,
      matiereId: form.matiereId,
      matiere: subjects.find(s => s.id === form.matiereId)?.nom,
      note: Number(form.note),
      sur: Number(form.sur),
      trimestre: form.trimestre,
      date: new Date().toISOString().slice(0,10),
      commentaire: form.commentaire
    };
    const updated = [newGrade, ...grades];
    setGrades(updated);
    setStoredData('grades', updated);
    toast.success('Note ajoutée');
    setIsDialogOpen(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Supprimer cette note ?')) return;
    const updated = grades.filter(g => g.id !== id);
    setGrades(updated);
    setStoredData('grades', updated);
    toast.success('Note supprimée');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Gestion des notes</h1>
          <p className="text-gray-600 mt-1">{grades.length} notes</p>
        </div>
        <div>
          <Button onClick={handleOpenAdd}>Ajouter une note</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Élève</TableHead>
                <TableHead>Matière</TableHead>
                <TableHead>Note</TableHead>
                <TableHead>Trimestre</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grades.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500">Aucune note</TableCell>
                </TableRow>
              ) : (
                grades.map(g => (
                  <TableRow key={g.id}>
                    <TableCell>{g.eleveName}</TableCell>
                    <TableCell>{g.matiere}</TableCell>
                    <TableCell>{g.note} / {g.sur}</TableCell>
                    <TableCell>{g.trimestre}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => toast('Édition non implémentée')}>Éditer</Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(g.id)}>Supprimer</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ajouter une note</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Élève</label>
              <Select value={form.eleveId} onValueChange={(v) => setForm({...form, eleveId: v})}>
                <SelectTrigger><SelectValue placeholder="Sélectionner un élève" /></SelectTrigger>
                <SelectContent>
                  {students.map(s => <SelectItem key={s.id} value={s.id}>{s.prenom} {s.nom}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Matière</label>
              <Select value={form.matiereId} onValueChange={(v) => setForm({...form, matiereId: v})}>
                <SelectTrigger><SelectValue placeholder="Sélectionner une matière" /></SelectTrigger>
                <SelectContent>
                  {subjects.map(s => <SelectItem key={s.id} value={s.id}>{s.nom}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="note">Note</Label>
              <Input id="note" type="number" value={form.note} onChange={(e) => setForm({...form, note: e.target.value})} required />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
              <Button type="submit">Ajouter</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}