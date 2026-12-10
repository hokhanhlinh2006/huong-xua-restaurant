export type Role = 'CUSTOMER' | 'STAFF' | 'ADMIN'

export type Category = {
  id: string
  name: string
  demoOnly?: boolean
}

export type MenuItem = {
  code: string
  name: string
  categoryId: string
  price: number
  imageUrl: string
  unit?: string
  visible: boolean
  available: boolean
  demoOnly?: boolean
}

export type CartLine = {
  dishCode: string
  quantity: number
}

export type AuthUser = {
  id: string
  name: string
  email: string
  role: Role
}

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'COMPLETED'
  | 'CANCELLED'

export type PaymentStatus = 'UNPAID' | 'PAID'
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER'
export type OrderType = 'DINE_IN' | 'TAKEAWAY'

export type OrderLine = {
  dishCode: string
  name: string
  unitPrice: number
  quantity: number
}

export type OrderHistoryEntry = {
  status: OrderStatus
  actor: string
  at: string
  note?: string
}

export type DemoOrder = {
  id: string
  customerId: string
  customerName: string
  customerPhone?: string
  createdAt: string
  type: OrderType
  tableCode?: string
  pickupAt?: string
  note?: string
  status: OrderStatus
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  paymentConfirmedBy?: string
  paymentConfirmedAt?: string
  items: OrderLine[]
  history: OrderHistoryEntry[]
  demoOnly?: boolean
}

export type IngredientEntry = {
  id: string
  dishCode: string
  name: string
  enteredBy: string
  verifiedBy?: string
  verifiedAt?: string
}

export type ToastMessage = {
  id: number
  message: string
  tone: 'success' | 'error' | 'info'
}
