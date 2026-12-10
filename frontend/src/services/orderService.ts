import { seedOrders } from '../data/demoData'
import type { DemoOrder, OrderStatus, PaymentStatus, Role } from '../types'
import { readStorage, writeStorage } from './storage'

const ORDER_KEY = 'huong-xua-demo-orders-v1'
const transitions: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PREPARING', 'CANCELLED'],
  PREPARING: ['READY', 'CANCELLED'],
  READY: ['COMPLETED', 'CANCELLED'],
  COMPLETED: [],
  CANCELLED: [],
}

export const orderService = {
  list(): DemoOrder[] {
    return readStorage(ORDER_KEY, seedOrders)
  },
  save(orders: DemoOrder[]) {
    writeStorage(ORDER_KEY, orders)
  },
  create(input: Omit<DemoOrder, 'id' | 'createdAt' | 'status' | 'paymentStatus' | 'history'>) {
    const order: DemoOrder = {
      ...input,
      id: `HX-DEMO-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'PENDING',
      paymentStatus: 'UNPAID',
      history: [{ status: 'PENDING', actor: input.customerName, at: new Date().toISOString() }],
      demoOnly: true,
    }
    this.save([order, ...this.list()])
    return order
  },
  transition(id: string, next: OrderStatus, actorId: string, actorName: string, role: Role, reason?: string) {
    const orders = this.list()
    const order = orders.find((item) => item.id === id)
    if (!order) throw new Error('Không tìm thấy đơn hàng demo.')
    if (!transitions[order.status].includes(next)) {
      throw new Error(`Không thể chuyển đơn từ ${order.status} sang ${next}.`)
    }
    if (next === 'CANCELLED' && order.status !== 'PENDING' && !reason?.trim()) {
      throw new Error('Vui lòng nhập lý do hủy đơn đang xử lý.')
    }
    if (role === 'CUSTOMER' && (order.customerId !== actorId || order.status !== 'PENDING')) {
      throw new Error('Khách chỉ có thể hủy đơn của mình khi đơn còn PENDING.')
    }

    const updated: DemoOrder = {
      ...order,
      status: next,
      history: [...order.history, {
        status: next,
        actor: actorName,
        at: new Date().toISOString(),
        note: reason?.trim() || undefined,
      }],
    }
    this.save(orders.map((item) => item.id === id ? updated : item))
    return updated
  },
  confirmPayment(id: string, actor: string, role: Role) {
    if (role === 'CUSTOMER') throw new Error('CUSTOMER không thể xác nhận thanh toán.')
    const orders = this.list()
    const order = orders.find((item) => item.id === id)
    if (!order) throw new Error('Không tìm thấy đơn hàng demo.')
    if (order.paymentStatus === 'PAID') throw new Error('Đơn demo đã được xác nhận thanh toán.')
    const updated: DemoOrder = {
      ...order,
      paymentStatus: 'PAID' satisfies PaymentStatus,
      paymentConfirmedBy: actor,
      paymentConfirmedAt: new Date().toISOString(),
    }
    this.save(orders.map((item) => item.id === id ? updated : item))
    return updated
  },
}
