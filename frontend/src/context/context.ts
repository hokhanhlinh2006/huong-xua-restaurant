import { createContext } from 'react'
import type {
  AuthUser,
  CartLine,
  Category,
  DemoOrder,
  IngredientEntry,
  MenuItem,
  OrderStatus,
  Role,
  ToastMessage,
} from '../types'

export type AppState = {
  user: AuthUser | null
  menu: MenuItem[]
  categories: Category[]
  cart: CartLine[]
  orders: DemoOrder[]
  ingredients: IngredientEntry[]
  issues: string[]
}

export type AppContextValue = AppState & {
  toasts: ToastMessage[]
  showToast: (message: string, tone?: ToastMessage['tone']) => void
  dismissToast: (id: number) => void
  login: (email: string, role: Role) => void
  register: (name: string, email: string) => void
  logout: () => void
  addToCart: (dishCode: string, quantity?: number) => void
  setCartQuantity: (dishCode: string, quantity: number) => void
  removeFromCart: (dishCode: string) => void
  clearCart: () => void
  saveMenu: (next: MenuItem[]) => void
  saveCategories: (next: Category[]) => void
  createOrder: (input: Omit<DemoOrder, 'id' | 'createdAt' | 'status' | 'paymentStatus' | 'history'>) => DemoOrder
  transitionOrder: (id: string, next: OrderStatus, reason?: string) => void
  confirmPayment: (id: string) => void
  saveIngredients: (next: IngredientEntry[]) => void
  resetDemo: () => void
}

export const AppContext = createContext<AppContextValue | null>(null)
