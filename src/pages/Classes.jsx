// src/pages/Classes.jsx
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Search, Users } from 'lucide-react';
import { getStoredData, setStoredData, mockClasses, mockTeachers } from '../mock/schoolData';

// Générateur d'ID déclaré en dehors du composant pour éviter d'appeler des fonctions impures pendant le rendu
const generateId = () => String(Date.now());

// Simple Modal réutilisable
function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl mx-4">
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

const Classes = () => {
  const [classes, setClasses] = useState(() => {
    const c = getStoredData('classes', mockClasses);
    return Array.isArray(c) ? c : [];
  });

  const [teachers] = useState(() => {
    const t = getStoredData('teachers', mockTeachers);
    return Array.isArray(t) ? t : [];
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    niveau: '',
    effectif: '',
    professeurPrincipal: ''
  });

  const niveaux = ['Maternelle', 'CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème', '5ème', '4ème', '3ème'];

  const filteredClasses = classes.filter(classe =>
    (classe.nom || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (classe.niveau || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (classe.professeurPrincipal || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setEditingClass(null);
    setFormData({
      nom: '',
      niveau: niveaux[0] || '',
      effectif: '',
      professeurPrincipal: teachers.length > 0 ? `${teachers[0].prenom} ${teachers[0].nom}` : ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (classe) => {
    setEditingClass(classe);
    setFormData({
      nom: classe.nom || '',
      niveau: classe.niveau || (niveaux[0] || ''),
      effectif: classe.effectif != null ? String(classe.effectif) : '',
      professeurPrincipal: classe.professeurPrincipal || (teachers.length > 0 ? `${teachers[0].prenom} ${teachers[0].nom}` : '')
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      niveau: '',
      effectif: '',
      professeurPrincipal: ''
    });
    setEditingClass(null);
    setIsModalOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation minimale
    if (!formData.nom.trim()) {
      toast.error('Le nom de la classe est requis');
      return;
    }
    if (!formData.niveau) {
      toast.error('Le niveau est requis');
      return;
    }
    const effectifParsed = parseInt(formData.effectif || '0', 10);

    const classData = {
      nom: formData.nom.trim(),
      niveau: formData.niveau,
      effectif: Number.isNaN(effectifParsed) ? 0 : effectifParsed,
      professeurPrincipal: formData.professeurPrincipal
    };

    if (editingClass) {
      const updatedClasses = classes.map(c =>
        c.id === editingClass.id ? { ...c, ...classData } : c
      );
      setClasses(updatedClasses);
      setStoredData('classes', updatedClasses);
      toast.success('Classe modifiée avec succès');
    } else {
      const newClass = {
        ...classData,
        id: generateId()
      };
      const updatedClasses = [newClass, ...classes];
      setClasses(updatedClasses);
      setStoredData('classes', updatedClasses);
      toast.success('Classe ajoutée avec succès');
    }

    resetForm();
  };

  const handleDelete = (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette classe ?')) return;
    const updatedClasses = classes.filter(c => c.id !== id);
    setClasses(updatedClasses);
    setStoredData('classes', updatedClasses);
    toast.success('Classe supprimée avec succès');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des classes</h1>
          <p className="text-left text-slate-500 font-medium">{classes.length} classes enregistrées</p>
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
            Ajouter une classe
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-xl glass overflow-hidden">
        <CardHeader className="border-b border-slate-100/50">
          <CardTitle className="text-lg font-bold text-slate-900">Liste des classes</CardTitle>
        </CardHeader>
        <CardContent className="p-0 sm:p-6">
          <div className="overflow-x-auto">
            <Table className="min-w-[700px] sm:min-w-0">
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Niveau</TableHead>
                <TableHead>Effectif</TableHead>
                <TableHead>Professeur principal</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClasses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500">
                    Aucune classe trouvée
                  </TableCell>
                </TableRow>
              ) : (
                filteredClasses.map((classe) => (
                  <TableRow key={classe.id}>
                    <TableCell className="font-medium">{classe.nom}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
                        {classe.niveau}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2 text-gray-400" />
                        {classe.effectif} élèves
                      </div>
                    </TableCell>
                    <TableCell>{classe.professeurPrincipal}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => openEditModal(classe)}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(classe.id)}>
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

      {/* Modal add / edit */}
      <Modal
        open={isModalOpen}
        onClose={resetForm}
        title={editingClass ? 'Modifier la classe' : 'Ajouter une classe'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nom">Nom de la classe *</Label>
            <Input
              id="nom"
              placeholder="ex: CP-A"
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="niveau">Niveau *</Label>
            <select
              id="niveau"
              value={formData.niveau}
              onChange={(e) => setFormData({ ...formData, niveau: e.target.value })}
              className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="" disabled>Sélectionner un niveau</option>
              {niveaux.map((niveau) => (
                <option key={niveau} value={niveau}>
                  {niveau}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="effectif">Effectif *</Label>
            <Input
              id="effectif"
              type="number"
              min="0"
              placeholder="Nombre d'élèves"
              value={formData.effectif}
              onChange={(e) => setFormData({ ...formData, effectif: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="professeurPrincipal">Professeur principal *</Label>
            <select
              id="professeurPrincipal"
              value={formData.professeurPrincipal}
              onChange={(e) => setFormData({ ...formData, professeurPrincipal: e.target.value })}
              className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="" disabled>Sélectionner un professeur</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={`${teacher.prenom} ${teacher.nom}`}>
                  {teacher.prenom} {teacher.nom}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={resetForm}>
              Annuler
            </Button>
            <Button type="submit">
              {editingClass ? 'Modifier' : 'Ajouter'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Classes;