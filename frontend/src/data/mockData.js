/* Données de test — employés et compétences fictifs LGM (Phase 1-2 uniquement) */
export const employesInitiaux = [
  {
    id: 1,
    prenom: 'Marie',
    nom: 'Dubois',
    email: 'marie.dubois@lgm.fr',
    departement: 'RH',
    dateArrivee: '2022-03-15',
  },
  {
    id: 2,
    prenom: 'Thomas',
    nom: 'Martin',
    email: 'thomas.martin@lgm.fr',
    departement: 'Technique',
    dateArrivee: '2021-09-01',
  },
  {
    id: 3,
    prenom: 'Sophie',
    nom: 'Bernard',
    email: 'sophie.bernard@lgm.fr',
    departement: 'Marketing',
    dateArrivee: '2023-01-10',
  },
  {
    id: 4,
    prenom: 'Lucas',
    nom: 'Petit',
    email: 'lucas.petit@lgm.fr',
    departement: 'Finance',
    dateArrivee: '2020-06-20',
  },
  {
    id: 5,
    prenom: 'Emma',
    nom: 'Leroy',
    email: 'emma.leroy@lgm.fr',
    departement: 'Direction',
    dateArrivee: '2019-04-05',
  },
  {
    id: 6,
    prenom: 'Julie',
    nom: 'Moreau',
    email: 'julie.moreau@lgm.fr',
    departement: 'RH',
    dateArrivee: '2021-11-15',
  },
  {
    id: 7,
    prenom: 'Antoine',
    nom: 'Dupont',
    email: 'antoine.dupont@lgm.fr',
    departement: 'Technique',
    dateArrivee: '2022-05-03',
  },
  {
    id: 8,
    prenom: 'Camille',
    nom: 'Rousseau',
    email: 'camille.rousseau@lgm.fr',
    departement: 'Marketing',
    dateArrivee: '2023-03-20',
  },
  {
    id: 9,
    prenom: 'Paul',
    nom: 'Lefebvre',
    email: 'paul.lefebvre@lgm.fr',
    departement: 'Finance',
    dateArrivee: '2020-09-01',
  },
  {
    id: 10,
    prenom: 'Léa',
    nom: 'Girard',
    email: 'léa.girard@lgm.fr',
    departement: 'Direction',
    dateArrivee: '2018-06-12',
  },
]

/* Compétences attribuées aux employés avec niveaux — données de test */
export const niveauxInitiaux = [
  /* Marie Dubois (RH) */
  { id: 1,  employeId: 1,  competenceId: 1, niveau: 4, dateEvaluation: '2024-06-10' },
  { id: 2,  employeId: 1,  competenceId: 6, niveau: 2, dateEvaluation: '2024-09-03' },
  { id: 3,  employeId: 1,  competenceId: 3, niveau: 3, dateEvaluation: '2024-03-05' },
  { id: 4,  employeId: 1,  competenceId: 7, niveau: 4, dateEvaluation: '2024-11-20' },
  /* Thomas Martin (Technique) */
  { id: 5,  employeId: 2,  competenceId: 4, niveau: 5, dateEvaluation: '2024-01-15' },
  { id: 6,  employeId: 2,  competenceId: 5, niveau: 4, dateEvaluation: '2024-04-22' },
  { id: 7,  employeId: 2,  competenceId: 8, niveau: 3, dateEvaluation: '2024-07-08' },
  /* Sophie Bernard (Marketing) */
  { id: 8,  employeId: 3,  competenceId: 2, niveau: 4, dateEvaluation: '2024-02-14' },
  { id: 9,  employeId: 3,  competenceId: 6, niveau: 3, dateEvaluation: '2024-05-30' },
  { id: 10, employeId: 3,  competenceId: 8, niveau: 5, dateEvaluation: '2024-08-19' },
  { id: 11, employeId: 3,  competenceId: 9, niveau: 2, dateEvaluation: '2024-10-01' },
  /* Lucas Petit (Finance) */
  { id: 12, employeId: 4,  competenceId: 1, niveau: 5, dateEvaluation: '2024-01-30' },
  { id: 13, employeId: 4,  competenceId: 3, niveau: 3, dateEvaluation: '2024-06-17' },
  { id: 14, employeId: 4,  competenceId: 7, niveau: 4, dateEvaluation: '2024-09-25' },
  /* Emma Leroy (Direction) */
  { id: 15, employeId: 5,  competenceId: 6, niveau: 5, dateEvaluation: '2024-03-12' },
  { id: 16, employeId: 5,  competenceId: 7, niveau: 5, dateEvaluation: '2024-07-04' },
  { id: 17, employeId: 5,  competenceId: 8, niveau: 4, dateEvaluation: '2024-11-11' },
  /* Julie Moreau (RH) */
  { id: 18, employeId: 6,  competenceId: 3, niveau: 3, dateEvaluation: '2024-02-28' },
  { id: 19, employeId: 6,  competenceId: 6, niveau: 4, dateEvaluation: '2024-06-03' },
  { id: 20, employeId: 6,  competenceId: 9, niveau: 2, dateEvaluation: '2024-10-14' },
  /* Antoine Dupont (Technique) */
  { id: 21, employeId: 7,  competenceId: 4, niveau: 4, dateEvaluation: '2024-01-09' },
  { id: 22, employeId: 7,  competenceId: 5, niveau: 5, dateEvaluation: '2024-05-21' },
  { id: 23, employeId: 7,  competenceId: 8, niveau: 3, dateEvaluation: '2024-08-06' },
  { id: 24, employeId: 7,  competenceId: 7, niveau: 2, dateEvaluation: '2024-11-30' },
  /* Camille Rousseau (Marketing) */
  { id: 25, employeId: 8,  competenceId: 2, niveau: 5, dateEvaluation: '2024-03-18' },
  { id: 26, employeId: 8,  competenceId: 6, niveau: 4, dateEvaluation: '2024-07-29' },
  { id: 27, employeId: 8,  competenceId: 8, niveau: 4, dateEvaluation: '2024-09-10' },
  { id: 28, employeId: 8,  competenceId: 9, niveau: 3, dateEvaluation: '2024-12-02' },
  /* Paul Lefebvre (Finance) */
  { id: 29, employeId: 9,  competenceId: 1, niveau: 4, dateEvaluation: '2024-04-07' },
  { id: 30, employeId: 9,  competenceId: 3, niveau: 4, dateEvaluation: '2024-08-23' },
  { id: 31, employeId: 9,  competenceId: 7, niveau: 3, dateEvaluation: '2024-10-16' },
  /* Léa Girard (Direction) */
  { id: 32, employeId: 10, competenceId: 6, niveau: 5, dateEvaluation: '2024-02-05' },
  { id: 33, employeId: 10, competenceId: 7, niveau: 5, dateEvaluation: '2024-06-27' },
  { id: 34, employeId: 10, competenceId: 8, niveau: 5, dateEvaluation: '2024-09-15' },
  { id: 35, employeId: 10, competenceId: 2, niveau: 3, dateEvaluation: '2024-12-10' },
]

export const competencesInitiales = [
  { id: 1, nom: 'Excel',               categorie: 'Bureautique', description: 'Tableur Microsoft Excel' },
  { id: 2, nom: 'PowerPoint',          categorie: 'Bureautique', description: 'Présentation Microsoft PowerPoint' },
  { id: 3, nom: 'Word',                categorie: 'Bureautique', description: 'Traitement de texte Microsoft Word' },
  { id: 4, nom: 'JavaScript',          categorie: 'Technique',   description: 'Langage de programmation web' },
  { id: 5, nom: 'Python',              categorie: 'Technique',   description: 'Langage de programmation polyvalent' },
  { id: 6, nom: 'Communication orale', categorie: 'Communication', description: 'Prise de parole et présentation' },
  { id: 7, nom: 'Gestion de projet',   categorie: 'Management',  description: 'Planification et suivi de projets' },
  { id: 8, nom: 'Anglais',             categorie: 'Langue',      description: 'Langue anglaise (oral et écrit)' },
  { id: 9, nom: 'Espagnol',            categorie: 'Langue',      description: 'Langue espagnole (oral et écrit)' },
]
