import { create } from 'zustand'

/* Gestion des notifications flottantes (toasts) */
const useToastStore = create((set) => ({
  toasts: [],

  ajouterToast: (message, type = 'succes') => {
    const id = Date.now()
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }))
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
    }, 3000)
  },
}))

export default useToastStore
