"// Mock data pour l'application de gestion scolaire"

export const mockUsers = [
  {
    id: '1',
    email: 'dina@akanyando.com',
    password: 'admin123',
    role: 'administrateur',
    nom: 'Randriatsarafara',
    prenom: 'Dina'
  },
  {
    id: '2',
    email: 'prof1@ecole.fr',
    password: 'prof123',
    role: 'professeur',
    nom: 'Razafindrakoto',
    prenom: 'Hanta'
  }
];

export const mockClasses = [
  { id: '1', nom: 'CP-A', niveau: 'CP', effectif: 25, professeurPrincipal: 'Sophie Martin' },
  { id: '2', nom: 'CP-B', niveau: 'CP', effectif: 24, professeurPrincipal: 'Marie Dubois' },
  { id: '3', nom: 'CE1-A', niveau: 'CE1', effectif: 26, professeurPrincipal: 'Pierre Leroy' },
  { id: '4', nom: 'CE1-B', niveau: 'CE1', effectif: 23, professeurPrincipal: 'Claire Bernard' },
  { id: '5', nom: 'CE2-A', niveau: 'CE2', effectif: 27, professeurPrincipal: 'Thomas Petit' },
  { id: '6', nom: 'CM1-A', niveau: 'CM1', effectif: 25, professeurPrincipal: 'Julie Moreau' }
];

export const mockTeachers = [
  { 
    id: '1', 
    nom: 'Martin', 
    prenom: 'Sophie', 
    email: 'sophie.martin@ecole.fr', 
    telephone: '0601020304',
    matieresEnseignees: ['Mathématiques', 'Français'],
    classesPrincipales: ['CP-A']
  },
  { 
    id: '2', 
    nom: 'Dubois', 
    prenom: 'Marie', 
    email: 'marie.dubois@ecole.fr', 
    telephone: '0602030405',
    matieresEnseignees: ['Français', 'Histoire'],
    classesPrincipales: ['CP-B']
  },
  { 
    id: '3', 
    nom: 'Leroy', 
    prenom: 'Pierre', 
    email: 'pierre.leroy@ecole.fr', 
    telephone: '0603040506',
    matieresEnseignees: ['Mathématiques', 'Sciences'],
    classesPrincipales: ['CE1-A']
  },
  { 
    id: '4', 
    nom: 'Bernard', 
    prenom: 'Claire', 
    email: 'claire.bernard@ecole.fr', 
    telephone: '0604050607',
    matieresEnseignees: ['Français', 'Arts'],
    classesPrincipales: ['CE1-B']
  },
  { 
    id: '5', 
    nom: 'Petit', 
    prenom: 'Thomas', 
    email: 'thomas.petit@ecole.fr', 
    telephone: '0605060708',
    matieresEnseignees: ['Mathématiques', 'Sport'],
    classesPrincipales: ['CE2-A']
  },
  { 
    id: '6', 
    nom: 'Moreau', 
    prenom: 'Julie', 
    email: 'julie.moreau@ecole.fr', 
    telephone: '0606070809',
    matieresEnseignees: ['Français', 'Géographie'],
    classesPrincipales: ['CM1-A']
  }
];

export const mockStudents = [
  { 
    id: '1', 
    nom: 'Durand', 
    prenom: 'Lucas', 
    dateNaissance: '12-05-2016',
    classe: 'CP-A',
    niveau: 'CP',
    email: 'parent.durand@email.fr',
    telephone: '0611223344',
    adresse: '15 rue des Écoles, 75001 Paris'
  },
  { 
    id: '2', 
    nom: 'Lefebvre', 
    prenom: 'Emma', 
    dateNaissance: '2016-08-23',
    classe: 'CP-A',
    niveau: 'CP',
    email: 'parent.lefebvre@email.fr',
    telephone: '0612233445',
    adresse: '8 avenue Victor Hugo, 75002 Paris'
  },
  { 
    id: '3', 
    nom: 'Rousseau', 
    prenom: 'Noah', 
    dateNaissance: '2016-03-15',
    classe: 'CP-B',
    niveau: 'CP',
    email: 'parent.rousseau@email.fr',
    telephone: '0613244556',
    adresse: '22 boulevard Saint-Germain, 75003 Paris'
  },
  { 
    id: '4', 
    nom: 'Garnier', 
    prenom: 'Léa', 
    dateNaissance: '2015-11-08',
    classe: 'CE1-A',
    niveau: 'CE1',
    email: 'parent.garnier@email.fr',
    telephone: '0614255667',
    adresse: '5 place de la République, 75004 Paris'
  },
  { 
    id: '5', 
    nom: 'Fontaine', 
    prenom: 'Louis', 
    dateNaissance: '2015-07-19',
    classe: 'CE1-A',
    niveau: 'CE1',
    email: 'parent.fontaine@email.fr',
    telephone: '0615266778',
    adresse: '31 rue Montmartre, 75005 Paris'
  },
  { 
    id: '6', 
    nom: 'Lambert', 
    prenom: 'Chloé', 
    dateNaissance: '2015-09-25',
    classe: 'CE1-B',
    niveau: 'CE1',
    email: 'parent.lambert@email.fr',
    telephone: '0616277889',
    adresse: '18 rue de Rivoli, 75006 Paris'
  },
  { 
    id: '7', 
    nom: 'Girard', 
    prenom: 'Hugo', 
    dateNaissance: '2014-12-03',
    classe: 'CE2-A',
    niveau: 'CE2',
    email: 'parent.girard@email.fr',
    telephone: '0617288990',
    adresse: '9 avenue des Champs, 75007 Paris'
  },
  { 
    id: '8', 
    nom: 'Bonnet', 
    prenom: 'Jade', 
    dateNaissance: '2014-06-14',
    classe: 'CE2-A',
    niveau: 'CE2',
    email: 'parent.bonnet@email.fr',
    telephone: '0618299001',
    adresse: '27 rue Lafayette, 75008 Paris'
  },
  { 
    id: '9', 
    nom: 'Dupuis', 
    prenom: 'Gabriel', 
    dateNaissance: '2013-10-21',
    classe: 'CM1-A',
    niveau: 'CM1',
    email: 'parent.dupuis@email.fr',
    telephone: '0619300112',
    adresse: '14 boulevard Haussmann, 75009 Paris'
  },
  { 
    id: '10', 
    nom: 'Lemoine', 
    prenom: 'Alice', 
    dateNaissance: '2013-04-30',
    classe: 'CM1-A',
    niveau: 'CM1',
    email: 'parent.lemoine@email.fr',
    telephone: '0620311223',
    adresse: '6 rue de la Paix, 75010 Paris'
  }
];

export const mockSubjects = [
  { id: '1', nom: 'Mathématiques', code: 'MATH', coefficient: 3 },
  { id: '2', nom: 'Français', code: 'FR', coefficient: 3 },
  { id: '3', nom: 'Histoire-Géographie', code: 'HG', coefficient: 2 },
  { id: '4', nom: 'Sciences', code: 'SCI', coefficient: 2 },
  { id: '5', nom: 'Anglais', code: 'ANG', coefficient: 2 },
  { id: '6', nom: 'Arts Plastiques', code: 'ARTS', coefficient: 1 },
  { id: '7', nom: 'Éducation Physique', code: 'EPS', coefficient: 1 },
  { id: '8', nom: 'Musique', code: 'MUS', coefficient: 1 }
];

export const mockGrades = [
  { id: '1', eleveId: '1', eleveName: 'Lucas Durand', matiereId: '1', matiere: 'Mathématiques', note: 15, sur: 20, trimestre: 'T1', date: '2024-11-15', commentaire: 'Bon travail' },
  { id: '2', eleveId: '1', eleveName: 'Lucas Durand', matiereId: '2', matiere: 'Français', note: 14, sur: 20, trimestre: 'T1', date: '2024-11-18', commentaire: 'Bien' },
  { id: '3', eleveId: '2', eleveName: 'Emma Lefebvre', matiereId: '1', matiere: 'Mathématiques', note: 18, sur: 20, trimestre: 'T1', date: '2024-11-15', commentaire: 'Excellent' },
  { id: '4', eleveId: '2', eleveName: 'Emma Lefebvre', matiereId: '2', matiere: 'Français', note: 17, sur: 20, trimestre: 'T1', date: '2024-11-18', commentaire: 'Très bien' },
  { id: '5', eleveId: '3', eleveName: 'Noah Rousseau', matiereId: '1', matiere: 'Mathématiques', note: 12, sur: 20, trimestre: 'T1', date: '2024-11-15', commentaire: 'Peut mieux faire' },
  { id: '6', eleveId: '4', eleveName: 'Léa Garnier', matiereId: '1', matiere: 'Mathématiques', note: 16, sur: 20, trimestre: 'T1', date: '2024-11-15', commentaire: 'Très bon travail' },
  { id: '7', eleveId: '4', eleveName: 'Léa Garnier', matiereId: '3', matiere: 'Histoire-Géographie', note: 15, sur: 20, trimestre: 'T1', date: '2024-11-20', commentaire: 'Bien' }
];

// Helper functions pour gérer les données en localStorage
export const getStoredData = (key, defaultData) => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultData;
};

export const setStoredData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialize data in localStorage if not exists
export const initializeMockData = () => {
  if (!localStorage.getItem('classes')) {
    setStoredData('classes', mockClasses);
  }
  if (!localStorage.getItem('teachers')) {
    setStoredData('teachers', mockTeachers);
  }
  if (!localStorage.getItem('students')) {
    setStoredData('students', mockStudents);
  }
  if (!localStorage.getItem('subjects')) {
    setStoredData('subjects', mockSubjects);
  }
  if (!localStorage.getItem('grades')) {
    setStoredData('grades', mockGrades);
  }
};