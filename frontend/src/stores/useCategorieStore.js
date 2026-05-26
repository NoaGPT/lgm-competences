import { create } from 'zustand'

const useCategorieStore = create((set) => ({
  categories: [
    { nom: 'Bureautique',   description: 'Outils bureautiques : traitement de texte, tableur, présentation.' },
    { nom: 'Technique',     description: 'Compétences informatiques et technologiques.' },
    { nom: 'Communication', description: 'Expression orale, écrite et relationnelle.' },
    { nom: 'Management',    description: "Gestion d'équipe, de projet et leadership." },
    { nom: 'Langue',        description: 'Langues étrangères parlées et écrites.' },
  ],

  ajouterCategorie: (nom) =>
    set((state) => ({
      categories: [...state.categories, { nom, description: '' }],
    })),

  renommerCategorie: (ancienNom, nouveauNom) =>
    set((state) => ({
      categories: state.categories.map((c) =>
        c.nom === ancienNom ? { ...c, nom: nouveauNom } : c
      ),
    })),

  supprimerCategorie: (nom) =>
    set((state) => ({
      categories: state.categories.filter((c) => c.nom !== nom),
    })),
}))

export default useCategorieStore
