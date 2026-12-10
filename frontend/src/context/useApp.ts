import { useContext } from 'react'
import { AppContext } from './context'

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp phải được dùng bên trong AppProvider.')
  return context
}
