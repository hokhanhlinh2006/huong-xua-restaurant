import { Check, Info, X, XCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { useApp } from '../context/useApp'

export function Modal({
  open,
  title,
  onClose,
  children,
  size = 'normal',
}: {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  size?: 'normal' | 'wide'
}) {
  if (!open) return null
  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section
        aria-labelledby="modal-heading"
        aria-modal="true"
        className={`modal-panel ${size === 'wide' ? 'modal-wide' : ''}`}
        role="dialog"
      >
        <header className="modal-header">
          <h2 id="modal-heading">{title}</h2>
          <button type="button" className="icon-button quiet" aria-label="Đóng" onClick={onClose}>
            <X size={19} />
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}

export function ToastViewport() {
  const { toasts, dismissToast } = useApp()
  return (
    <div aria-live="polite" className="toast-viewport">
      {toasts.map((toast) => {
        const Icon = toast.tone === 'success' ? Check : toast.tone === 'error' ? XCircle : Info
        return (
          <div className={`toast toast-${toast.tone}`} key={toast.id} role="status">
            <Icon size={18} />
            <span>{toast.message}</span>
            <button type="button" aria-label="Đóng thông báo" onClick={() => dismissToast(toast.id)}>
              <X size={15} />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export function DemoNotice({ children, tone = 'gold' }: { children: ReactNode; tone?: 'gold' | 'blue' }) {
  return <div className={`demo-notice demo-notice-${tone}`}><Info size={16} /> <span>{children}</span></div>
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="empty-state">
      <span className="empty-mark"><Info size={22} /></span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  )
}
