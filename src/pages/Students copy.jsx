// src/pages/Students.jsx
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { getStoredData, setStoredData, mockStudents } from '../mock/schoolData';

export default function Students() {
  const [students, setStudents] = useState(() => {
    const s = getStoredData('students', mockStudents);
    return Array.isArray(s) ? s : [];
  });
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = students.filter(st =>
    `${st.prenom} ${st.nom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (st.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (!window.confirm('Supprimer cet élève ?')) return;
    const updated = students.filter(s => s.id !== id);
    setStudents(updated);
    setStoredData('students', updated);
    toast.success('Élève supprimé');
  };

  const handleAdd = () => {
    const newStudent = {
      id: Date.now().toString(),
      nom: 'Nom',
      prenom: 'Prénom',
      dateNaissance: '2016-01-01',
      classe: 'Classe',
      niveau: 'Niveau',
      email: '',
      telephone: 'telephone',
      adresse: ''
    };
    const updated = [newStudent, ...students];
    setStudents(updated);
    setStoredData('students', updated);
    toast.success('Élève ajouté');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Élèves</h1>
          <p className="text-gray-600 mt-1">{students.length} élèves</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher un élève..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleAdd}>
            <Plus className="w-4 h-4 mr-2" />
            Ajouter un élève
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des élèves</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Prénom</TableHead>
                <TableHead>Date de naissance</TableHead>
                <TableHead>Classe</TableHead>
                <TableHead>Niveau</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-gray-500">Aucun élève trouvé</TableCell>
                </TableRow>
              ) : (
                filtered.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>{s.nom}</TableCell>
                    <TableCell>{s.prenom}</TableCell>
                    <TableCell>{s.dateNaissance}</TableCell>
                    <TableCell>{s.classe}</TableCell>
                    <TableCell>{s.niveau}</TableCell>
                    <TableCell>{s.telephone}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => toast('Édition non implémentée')}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(s.id)}>
                          <Trash2 className="w-4 h-4 text-red-600" />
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
    </div>
  );
}