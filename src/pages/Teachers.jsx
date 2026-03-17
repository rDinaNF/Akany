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

function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl mx-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 id="modal-title" className="text-lg font-semibold text-gray-900">{title}</h2>
          </div>
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function Teachers() {
  const [teachers, setTeachers] = useState(() => {
    const t = getStoredData('teachers', mockTeachers);
    return Array.isArray(t) ? t : [];
  });
  const [searchTerm, setSearchTerm] = useState('');

  // Modal & form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // null => add mode
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    matieresEnseignees: [],
    classesPrincipales: []
  });

  // Options (modifiable)
  const matieresDisponibles = [
    'Mathématiques',
    'Français',
    'Histoire-Géographie',
    'Sciences',
    'Anglais',
    'EPS',
    'Arts Plastiques',
    'Musique'
  ];

  const classesDisponibles = [
    'Maternelle A',
    'Maternelle B',
    'CP A',
    'CP B',
    'CE1 A',
    'CE2 A',
    'CM1 A',
    'CM2 A',
    '6ème A',
    '5ème A'
  ];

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

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      matieresEnseignees: [],
      classesPrincipales: []
    });
    setIsModalOpen(true);
  };

  const openEditModal = (teacher) => {
    setEditingId(teacher.id);
    setForm({
      nom: teacher.nom || '',
      prenom: teacher.prenom || '',
      email: teacher.email || '',
      telephone: teacher.telephone || '',
      matieresEnseignees: Array.isArray(teacher.matieresEnseignees) ? teacher.matieresEnseignees : [],
      classesPrincipales: Array.isArray(teacher.classesPrincipales) ? teacher.classesPrincipales : []
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value, multiple, options } = e.target;
    if (multiple) {
      const selected = Array.from(options).filter(o => o.selected).map(o => o.value);
      setForm(prev => ({ ...prev, [name]: selected }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.nom.trim() || !form.prenom.trim()) {
      toast.error('Veuillez renseigner le nom et le prénom');
      return;
    }

    if (editingId) {
      const updated = teachers.map(t => {
        if (t.id !== editingId) return t;
        return {
          ...t,
          nom: form.nom.trim(),
          prenom: form.prenom.trim(),
          email: form.email || '',
          telephone: form.telephone || '',
          matieresEnseignees: Array.isArray(form.matieresEnseignees) ? form.matieresEnseignees : [],
          classesPrincipales: Array.isArray(form.classesPrincipales) ? form.classesPrincipales : []
        };
      });
      setTeachers(updated);
      setStoredData('teachers', updated);
      toast.success('Professeur mis à jour');
    } else {
      const newTeacher = {
        id: Date.now().toString(),
        nom: form.nom.trim(),
        prenom: form.prenom.trim(),
        email: form.email || '',
        telephone: form.telephone || '',
        matieresEnseignees: Array.isArray(form.matieresEnseignees) ? form.matieresEnseignees : [],
        classesPrincipales: Array.isArray(form.classesPrincipales) ? form.classesPrincipales : []
      };
      const updated = [newTeacher, ...teachers];
      setTeachers(updated);
      setStoredData('teachers', updated);
      toast.success('Professeur ajouté');
    }

    closeModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-left text-2xl font-bold text-slate-900">Professeurs</h1>
          <p className="text-left text-slate-500 font-medium">{teachers.length} professeurs enregistrés</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative group w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-slate-900 transition-colors" />
            <Input
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-10 w-full"
            />
          </div>
          <Button onClick={openAddModal} className="w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Ajouter un professeur
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-xl glass overflow-hidden">
        <CardHeader className="border-b border-slate-100/50">
          <CardTitle className="text-lg font-bold text-slate-900">Liste des professeurs</CardTitle>
        </CardHeader>
        <CardContent className="p-0 sm:p-6">
          <div className="overflow-x-auto">
            <Table className="min-w-[800px] sm:min-w-0">
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Matières</TableHead>
                  <TableHead>Classes</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-gray-500">Aucun professeur trouvé</TableCell>
                  </TableRow>
                ) : (
                  filtered.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell>{t.prenom} {t.nom}</TableCell>
                      <TableCell>{t.email}</TableCell>
                      <TableCell>{t.telephone}</TableCell>
                      <TableCell><span className='px-2 py-1 bg-green-100 text-blue-800 rounded-full text-xs'>{(t.matieresEnseignees || []).join(', ')}</span></TableCell>
                      <TableCell><span className='px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs'>{(t.classesPrincipales || []).join(', ')}</span></TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => openEditModal(t)}>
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
          </div>
        </CardContent>
      </Card>

      {/* Modal for add/edit teacher */}
      <Modal open={isModalOpen} onClose={closeModal} title={editingId ? 'Modifier un professeur' : 'Ajouter un professeur'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="prenom">Prénom</Label>
              <Input id="prenom" name="prenom" value={form.prenom} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="nom">Nom</Label>
              <Input id="nom" name="nom" value={form.nom} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
            </div>
            <div>
              <Label htmlFor="telephone">Téléphone</Label>
              <Input id="telephone" name="telephone" value={form.telephone} onChange={handleChange} />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="matieresEnseignees">Matières enseignées</Label>
              <select
                id="matieresEnseignees"
                name="matieresEnseignees"
                multiple
                value={form.matieresEnseignees}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                size={Math.min(6, matieresDisponibles.length)}
              >
                {matieresDisponibles.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Maintenez Ctrl (ou Cmd) pour sélectionner plusieurs matières.</p>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="classesPrincipales">Classes principales</Label>
              <select
                id="classesPrincipales"
                name="classesPrincipales"
                multiple
                value={form.classesPrincipales}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                size={Math.min(6, classesDisponibles.length)}
              >
                {classesDisponibles.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Maintenez Ctrl (ou Cmd) pour sélectionner plusieurs classes.</p>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Annuler</Button>
            <Button type="submit">
              Enregistrer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}