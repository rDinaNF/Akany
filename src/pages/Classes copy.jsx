// src/pages/Classes.jsx
import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Search, Users } from 'lucide-react';
import { getStoredData, setStoredData, mockClasses, mockTeachers } from '../mock/schoolData';

// Générateur d'ID déclaré en dehors du composant pour éviter d'appeler des fonctions impures pendant le rendu
const generateId = () => String(Date.now());

const Classes = () => {
  const [classes, setClasses] = useState(() => {
    const c = getStoredData('classes', mockClasses);
    return Array.isArray(c) ? c : [];
  });

  const [teachers, setTeachers] = useState(() => {
    const t = getStoredData('teachers', mockTeachers);
    return Array.isArray(t) ? t : [];
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    niveau: '',
    effectif: '',
    professeurPrincipal: ''
  });

  const filteredClasses = classes.filter(classe =>
    (classe.nom || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (classe.niveau || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (classe.professeurPrincipal || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const classData = {
      ...formData,
      effectif: parseInt(formData.effectif || '0', 10)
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
      const updatedClasses = [...classes, newClass];
      setClasses(updatedClasses);
      setStoredData('classes', updatedClasses);
      toast.success('Classe ajoutée avec succès');
    }

    resetForm();
  };

  const handleEdit = (classe) => {
    setEditingClass(classe);
    setFormData({
      nom: classe.nom || '',
      niveau: classe.niveau || '',
      effectif: classe.effectif || '',
      professeurPrincipal: classe.professeurPrincipal || ''
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette classe ?')) {
      const updatedClasses = classes.filter(c => c.id !== id);
      setClasses(updatedClasses);
      setStoredData('classes', updatedClasses);
      toast.success('Classe supprimée avec succès');
    }
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      niveau: '',
      effectif: '',
      professeurPrincipal: ''
    });
    setEditingClass(null);
    setIsDialogOpen(false);
  };

  const niveaux = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des classes</h1>
          <p className="text-gray-600 mt-1">{classes.length} classes</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { resetForm(); setIsDialogOpen(true); }}>
              <Plus className="w-4 h-4 mr-2" />
              Ajouter une classe
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingClass ? 'Modifier la classe' : 'Ajouter une classe'}
              </DialogTitle>
            </DialogHeader>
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
                <Select value={formData.niveau} onValueChange={(value) => setFormData({ ...formData, niveau: value })} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un niveau" />
                  </SelectTrigger>
                  <SelectContent>
                    {niveaux.map((niveau) => (
                      <SelectItem key={niveau} value={niveau}>
                        {niveau}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                <Select
                  value={formData.professeurPrincipal}
                  onValueChange={(value) => setFormData({ ...formData, professeurPrincipal: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un professeur" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={`${teacher.prenom} ${teacher.nom}`}>
                        {teacher.prenom} {teacher.nom}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des classes</CardTitle>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher une classe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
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
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(classe)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(classe.id)}
                        >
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
};

export default Classes;