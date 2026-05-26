import useToastStore from '../stores/useToastStore.js'
import './Toast.css'

/* Notifications flottantes en haut à droite */
function Toast() {
  const toasts = useToastStore((state) => state.toasts)

  if (toasts.length === 0) return null

  return (
    <div className="toast-conteneur">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.type}`}>
          {toast.type === 'succes' ? '✅' : '❌'} {toast.message}
        </div>
      ))}
    </div>
  )
}

export default Toast
