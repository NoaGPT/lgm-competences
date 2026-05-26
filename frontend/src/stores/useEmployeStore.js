import { create } from 'zustand'
import { employesInitiaux } from '../data/mockData.js'

/* Stockage des données employés partagées entre toutes les pages */
const useEmployeStore = create((set) => ({
  employes: employesInitiaux,

  ajouterEmploye: (employe) =>
    set((state) => ({
      employes: [...state.employes, { ...employe, id: Date.now() }],
    })),

  supprimerEmploye: (id) =>
    set((state) => ({
      employes: state.employes.filter((e) => e.id !== id),
    })),

  modifierEmploye: (id, modifications) =>
    set((state) => ({
      employes: state.employes.map((e) => (e.id === id ? { ...e, ...modifications } : e)),
    })),
}))

export default useEmployeStore
