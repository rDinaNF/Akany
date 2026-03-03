// src/pages/Teachers.jsx
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { Pencil, Trash2, Plus, Search } from 'lucide-react';
import { getStoredData, setStoredData, mockTeachers } from '../mock/schoolData';

export default function Teachers() {
  const [teachers, setTeachers] = useState(() => {
    const t = getStoredData('teachers', mockTeachers);
    return Array.isArray(t) ? t : [];
  });
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = teachers.filter(t =>
    `${t.prenom} ${t.nom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (t.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (!window.confirm('Supprimer ce professeur ?')) return;
    const updated = teachers.filter(t => t.id !== id);
    setTeachers(updated);
    setStoredData('teachers', updated);
    toast.success('Professeur supprimé');
  };

  const handleAdd = () => {
    const newTeacher = {
      id: Date.now().toString(),
      nom: 'Nom',
      prenom: 'Prénom',
      email: 'nouveau@ecole.fr',
      telephone: '',
      matieresEnseignees: [],
      classesPrincipales: []
    };
    const updated = [newTeacher, ...teachers];
    setTeachers(updated);
    setStoredData('teachers', updated);
    toast.success('Professeur ajouté');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Professeurs</h1>
          <p className="text-gray-600 mt-1">{teachers.length} professeurs</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher un professeur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleAdd}>
            <Plus className="w-4 h-4 mr-2" />
            Ajouter
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des professeurs</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Téléphone</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-gray-500">Aucun professeur trouvé</TableCell>
                </TableRow>
              ) : (
                filtered.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>{t.prenom} {t.nom}</TableCell>
                    <TableCell>{t.email}</TableCell>
                    <TableCell>{t.telephone}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => toast('Édition non implémentée')}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(t.id)}>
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