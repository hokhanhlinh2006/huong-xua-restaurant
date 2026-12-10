import { useEffect, useState } from 'react'
import { seedCategories, seedMenu } from '../data/menu'
import { seedOrders } from '../data/demoData'
import { authService } from '../services/authService'
import { cartService } from '../services/cartService'
import { menuService } from '../services/menuService'
import { orderService } from '../services/orderService'
import { readStorage, removeStorage, writeStorage } from '../services/storage'
import { AppContext } from './context'
import type { AppContextValue, AppState } from './context'
import type {
  Category,
  DemoOrder,
  IngredientEntry,
  MenuItem,
  OrderStatus,
  Role,
  ToastMessage,
} from '../types'

const INGREDIENT_KEY = 'huong-xua-demo-ingredients-v1'

function safeLoad<T>(load: () => T, fallback: T, issues: string[]): T {
  try {
    return load()
  } catch (error) {
    issues.push(error instanceof Error ? error.message : 'Không thể tải dữ liệu demo.')
    return fallback
  }
}

function loadInitialState(): AppState {
  const issues: string[] = []
  const user = safeLoad(() => authService.current(), null, issues)
  return {
    user,
    menu: safeLoad(() => menuService.list(), seedMenu, issues),
    categories: safeLoad(() => menuService.categories(), seedCategories, issues),
    cart: safeLoad(() => cartService.read(user?.id), [], issues),
    orders: safeLoad(() => orderService.list(), seedOrders, issues),
    ingredients: safeLoad(() => readStorage<IngredientEntry[]>(INGREDIENT_KEY, []), [], issues),
    issues,
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(loadInitialState)
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const showToast = (message: string, tone: ToastMessage['tone'] = 'info') => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current, { id, message, tone }])
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 4200)
  }

  useEffect(() => {
    state.issues.forEach((issue) => showToast(issue, 'error'))
  }, [state.issues])

  const run = (action: () => void, successMessage?: string) => {
    try {
      action()
      if (successMessage) showToast(successMessage, 'success')
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Thao tác demo không thành công.', 'error')
    }
  }

  const login = (email: string, role: Role) => run(() => {
    const user = authService.login(email, role)
    const cart = cartService.mergeGuest(user.id)
    setState((current) => ({ ...current, user, cart }))
  }, 'Đăng nhập demo thành công.')

  const register = (name: string, email: string) => run(() => {
    const user = authService.register(name, email)
    const cart = cartService.mergeGuest(user.id)
    setState((current) => ({ ...current, user, cart }))
  }, 'Tạo tài khoản CUSTOMER demo thành công.')

  const logout = () => run(() => {
    authService.logout()
    setState((current) => ({ ...current, user: null, cart: cartService.read() }))
  }, 'Đã đăng xuất khỏi phiên demo.')

  const addToCart = (dishCode: string, quantity = 1) => run(() => {
    const item = state.menu.find((dish) => dish.code === dishCode)
    if (!item || !item.visible || !item.available) throw new Error('Món này hiện không thể thêm vào giỏ.')
    const cart = cartService.add(state.cart, dishCode, quantity)
    cartService.write(cart, state.user?.id)
    setState((current) => ({ ...current, cart }))
  }, 'Đã thêm món vào giỏ.')

  const setCartQuantity = (dishCode: string, quantity: number) => run(() => {
    const cart = cartService.setQuantity(state.cart, dishCode, quantity)
    cartService.write(cart, state.user?.id)
    setState((current) => ({ ...current, cart }))
  })

  const removeFromCart = (dishCode: string) => run(() => {
    const cart = cartService.remove(state.cart, dishCode)
    cartService.write(cart, state.user?.id)
    setState((current) => ({ ...current, cart }))
  }, 'Đã xóa món khỏi giỏ.')

  const clearCart = () => run(() => {
    cartService.write([], state.user?.id)
    setState((current) => ({ ...current, cart: [] }))
  })

  const saveMenu = (menu: MenuItem[]) => run(() => {
    menuService.save(menu)
    setState((current) => ({ ...current, menu }))
  }, 'Đã lưu thay đổi menu demo.')

  const saveCategories = (categories: Category[]) => run(() => {
    menuService.saveCategories(categories)
    setState((current) => ({ ...current, categories }))
  }, 'Đã lưu danh mục demo.')

  const createOrder = (input: Omit<DemoOrder, 'id' | 'createdAt' | 'status' | 'paymentStatus' | 'history'>) => {
    const order = orderService.create(input)
    setState((current) => ({ ...current, orders: orderService.list() }))
    showToast('Đơn demo đã được tạo.', 'success')
    return order
  }

  const transitionOrder = (id: string, next: OrderStatus, reason?: string) => run(() => {
    if (!state.user) throw new Error('Đăng nhập demo để cập nhật đơn.')
    orderService.transition(id, next, state.user.id, state.user.name, state.user.role, reason)
    setState((current) => ({ ...current, orders: orderService.list() }))
  }, 'Đã cập nhật trạng thái đơn demo.')

  const confirmPayment = (id: string) => run(() => {
    if (!state.user) throw new Error('Đăng nhập STAFF/ADMIN demo để xác nhận.')
    orderService.confirmPayment(id, state.user.name, state.user.role)
    setState((current) => ({ ...current, orders: orderService.list() }))
  }, 'Đã xác nhận thanh toán demo.')

  const saveIngredients = (ingredients: IngredientEntry[]) => run(() => {
    writeStorage(INGREDIENT_KEY, ingredients)
    setState((current) => ({ ...current, ingredients }))
  }, 'Đã lưu dữ liệu nguyên liệu demo.')

  const resetDemo = () => run(() => {
    menuService.reset()
    removeStorage('huong-xua-demo-orders-v1')
    removeStorage(INGREDIENT_KEY)
    cartService.write([])
    if (state.user) cartService.write([], state.user.id)
    setState((current) => ({
      ...current,
      menu: seedMenu,
      categories: seedCategories,
      orders: seedOrders,
      ingredients: [],
      cart: [],
    }))
  }, 'Đã đặt lại dữ liệu demo trong trình duyệt.')

  const value: AppContextValue = {
    ...state,
    toasts,
    showToast,
    dismissToast: (id) => setToasts((current) => current.filter((toast) => toast.id !== id)),
    login,
    register,
    logout,
    addToCart,
    setCartQuantity,
    removeFromCart,
    clearCart,
    saveMenu,
    saveCategories,
    createOrder,
    transitionOrder,
    confirmPayment,
    saveIngredients,
    resetDemo,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
