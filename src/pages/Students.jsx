// src/pages/Students.jsx
import Papa from "papaparse";
console.log('Papa', !!Papa);
import { formatDateToDDMMYYYY } from '../utils/date';
import React, { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { getStoredData, setStoredData, mockStudents } from '../mock/schoolData';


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

export default function Students() {
  const [students, setStudents] = useState(() => {
    const s = getStoredData('students', mockStudents);
    return Array.isArray(s) ? s : [];
  });
  const [searchTerm, setSearchTerm] = useState('');

  const fileInputRef = useRef(null);


  const handleImportCSV = (event) => {
    console.log('handleImportCSV called', event);
    const file = event.target.files[0];
    console.log('file:', file);
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data;

        const existing = getStoredData("students", []);
        const newStudents = rows.map((row, index) => ({
          id: `csv-${Date.now()}-${index}`,
          prenom: row.prenom?.trim() || "",
          nom: row.nom?.trim() || "",
          classe: row.classe?.trim() || "",
          dateNaissance: row.dateNaissance?.trim() || "",
        }));

        const updated = [...existing, ...newStudents];
        setStoredData("students", updated);
        setStudents(updated);

        toast.success(`${newStudents.length} élèves importés`);
      },
      error: () => {
        toast.error("Erreur lors de la lecture du fichier CSV");
      }
    });
  };


  // Modal state and form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // null => add mode, otherwise edit mode
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    dateNaissance: '',
    classe: '',
    niveau: '',
    email: '',
    telephone: '',
    adresse: ''
  });

  // Liste des niveaux disponibles (modifiable)
  const niveauxDisponibles = [
    'Maternelle',
    'CP',
    'CE1',
    'CE2',
    'CM1',
    'CM2',
    '6ème',
    '5ème',
    '4ème',
    '3ème',
    '2nde',
    '1ère',
    'Terminale'
  ];

  // Liste des classes disponibles (modifiable)
  const classesDisponibles = [
    'Maternelle A',
    'Maternelle B',
    'CP A',
    'CP B',
    'CE1 A',
    'CE1 B',
    'CE2 A',
    'CM1 A',
    'CM2 A',
    '6ème A',
    '5ème A'
  ];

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

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      nom: '',
      prenom: '',
      dateNaissance: '',
      classe: classesDisponibles[0] || '',
      niveau: niveauxDisponibles[0] || '',
      email: '',
      telephone: '',
      adresse: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingId(student.id);
    setForm({
      nom: student.nom || '',
      prenom: student.prenom || '',
      dateNaissance: student.dateNaissance || '',
      classe: student.classe || (classesDisponibles[0] || ''),
      niveau: student.niveau || (niveauxDisponibles[0] || ''),
      email: student.email || '',
      telephone: student.telephone || '',
      adresse: student.adresse || ''
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.nom.trim() || !form.prenom.trim()) {
      toast.error('Veuillez renseigner le nom et le prénom');
      return;
    }

    if (editingId) {
      // Update existing student
      const updated = students.map(s => {
        if (s.id !== editingId) return s;
        return {
          ...s,
          nom: form.nom.trim(),
          prenom: form.prenom.trim(),
          dateNaissance: form.dateNaissance || '',
          classe: form.classe || '',
          niveau: form.niveau || '',
          email: form.email || '',
          telephone: form.telephone || '',
          adresse: form.adresse || ''
        };
      });
      setStudents(updated);
      setStoredData('students', updated);
      toast.success('Élève mis à jour');
    } else {
      // Create new student
      const newStudent = {
        id: Date.now().toString(),
        nom: form.nom.trim(),
        prenom: form.prenom.trim(),
        dateNaissance: form.dateNaissance || '',
        classe: form.classe || '',
        niveau: form.niveau || '',
        email: form.email || '',
        telephone: form.telephone || '',
        adresse: form.adresse || ''
      };
      const updated = [newStudent, ...students];
      setStudents(updated);
      setStoredData('students', updated);
      toast.success('Élève ajouté');
    }

    closeModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-left text-2xl font-bold text-slate-900">Élèves</h1>
          <p className="text-left text-slate-500 font-medium">{students.length} élèves enregistrés</p>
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
          <div className="flex items-center gap-2">
            <input
              type="file"
              accept=".csv"
              ref={fileInputRef}
              onChange={handleImportCSV}
              className="hidden"
            />
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 sm:flex-none"
            >
              Importer
            </Button>
            <Button onClick={openAddModal} className="flex-1 sm:flex-none">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter
            </Button>
          </div>
        </div>
      </div>

      <Card className="border-none shadow-xl glass overflow-hidden">
        <CardHeader className="border-b border-slate-100/50">
          <CardTitle className="text-lg font-bold text-slate-900">Liste des élèves</CardTitle>
        </CardHeader>
        <CardContent className="p-0 sm:p-6">
          <div className="overflow-x-auto">
            <Table className="min-w-[800px] sm:min-w-0">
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
                    <TableCell colSpan={7} className="text-center text-gray-500">Aucun élève trouvé</TableCell>
                  </TableRow>
                ) : (
                  filtered.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell>{s.nom}</TableCell>
                      <TableCell>{s.prenom}</TableCell>
                      <TableCell>{formatDateToDDMMYYYY(s.dateNaissance)}</TableCell>
                      <TableCell>{s.classe}</TableCell>
                      <TableCell><span className='px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium'>{s.niveau}</span></TableCell>
                      <TableCell>{s.telephone}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => openEditModal(s)}>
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
          </div>
        </CardContent>
      </Card>

      {/* Modal for adding/editing student */}
      <Modal open={isModalOpen} onClose={closeModal} title={editingId ? 'Modifier un élève' : 'Ajouter un élève'}>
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
              <Label htmlFor="dateNaissance">Date de naissance</Label>
              <Input id="dateNaissance" name="dateNaissance" type="date" value={form.dateNaissance} onChange={handleChange} />
            </div>

            {/* Classe as select dropdown */}
            <div>
              <Label htmlFor="classe">Classe</Label>
              <select
                id="classe"
                name="classe"
                value={form.classe}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {classesDisponibles.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Niveau as select dropdown */}
            <div>
              <Label htmlFor="niveau">Niveau</Label>
              <select
                id="niveau"
                name="niveau"
                value={form.niveau}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {niveauxDisponibles.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="telephone">Téléphone</Label>
              <Input id="telephone" name="telephone" value={form.telephone} onChange={handleChange} />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="adresse">Adresse</Label>
              <Input id="adresse" name="adresse" value={form.adresse} onChange={handleChange} />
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