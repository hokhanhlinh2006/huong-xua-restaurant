import type { DemoOrder, Role } from '../types'
import { orderService } from './orderService'

export const paymentService = {
  list(): DemoOrder[] {
    return orderService.list()
  },
  confirm(orderId: string, actor: string, role: Role) {
    return orderService.confirmPayment(orderId, actor, role)
  },
}
