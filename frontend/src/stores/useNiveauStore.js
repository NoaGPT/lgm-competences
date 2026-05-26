import { create } from 'zustand'
import { niveauxInitiaux } from '../data/mockData.js'

/* Stockage des niveaux de compétences par employé */
const useNiveauStore = create((set) => ({
  niveaux: niveauxInitiaux,

  ajouterNiveau: (niveau) =>
    set((state) => ({
      niveaux: [...state.niveaux, { ...niveau, id: Date.now() }],
    })),

  modifierNiveau: (id, nouveauNiveau) =>
    set((state) => ({
      niveaux: state.niveaux.map((n) => (n.id === id ? { ...n, niveau: nouveauNiveau } : n)),
    })),

  supprimerNiveau: (id) =>
    set((state) => ({
      niveaux: state.niveaux.filter((n) => n.id !== id),
    })),

  supprimerNiveauxParEmploye: (employeId) =>
    set((state) => ({
      niveaux: state.niveaux.filter((n) => n.employeId !== employeId),
    })),

  supprimerNiveauxParCompetence: (competenceId) =>
    set((state) => ({
      niveaux: state.niveaux.filter((n) => n.competenceId !== competenceId),
    })),
}))

export default useNiveauStore
