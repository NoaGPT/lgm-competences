import { create } from 'zustand'
import { competencesInitiales } from '../data/mockData.js'

/* Stockage des données compétences partagées entre toutes les pages */
const useCompetenceStore = create((set) => ({
  competences: competencesInitiales,

  ajouterCompetence: (competence) =>
    set((state) => ({
      competences: [...state.competences, { ...competence, id: Date.now() }],
    })),

  supprimerCompetence: (id) =>
    set((state) => ({
      competences: state.competences.filter((c) => c.id !== id),
    })),

  modifierCompetence: (id, modifications) =>
    set((state) => ({
      competences: state.competences.map((c) => (c.id === id ? { ...c, ...modifications } : c)),
    })),

  renommerCategorieCompetences: (ancienNom, nouveauNom) =>
    set((state) => ({
      competences: state.competences.map((c) =>
        c.categorie === ancienNom ? { ...c, categorie: nouveauNom } : c
      ),
    })),
}))

export default useCompetenceStore
