import type { CartLine, MenuItem } from '../types'
import { readStorage, writeStorage } from './storage'

const GUEST_KEY = 'huong-xua-demo-guest-cart-v1'
const accountKey = (userId: string) => `huong-xua-demo-account-cart-${userId}-v1`

export const cartService = {
  read(userId?: string): CartLine[] {
    return readStorage(userId ? accountKey(userId) : GUEST_KEY, [])
  },
  write(lines: CartLine[], userId?: string) {
    writeStorage(userId ? accountKey(userId) : GUEST_KEY, lines)
  },
  mergeGuest(userId: string) {
    const guest = this.read()
    const account = this.read(userId)
    const merged = new Map(account.map((line) => [line.dishCode, line.quantity]))

    for (const line of guest) {
      merged.set(line.dishCode, (merged.get(line.dishCode) ?? 0) + line.quantity)
    }

    const lines = [...merged].map(([dishCode, quantity]) => ({ dishCode, quantity }))
    this.write(lines, userId)
    this.write([])
    return lines
  },
  add(lines: CartLine[], dishCode: string, amount: number) {
    if (!Number.isInteger(amount) || amount < 1) {
      throw new Error('Số lượng phải là số nguyên dương.')
    }
    const current = new Map(lines.map((line) => [line.dishCode, line.quantity]))
    current.set(dishCode, (current.get(dishCode) ?? 0) + amount)
    return [...current].map(([code, quantity]) => ({ dishCode: code, quantity }))
  },
  setQuantity(lines: CartLine[], dishCode: string, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error('Số lượng phải là số nguyên dương.')
    }
    return lines.map((line) => line.dishCode === dishCode ? { ...line, quantity } : line)
  },
  remove(lines: CartLine[], dishCode: string) {
    return lines.filter((line) => line.dishCode !== dishCode)
  },
  total(lines: CartLine[], menu: MenuItem[]) {
    const prices = new Map(menu.map((item) => [item.code, item.price]))
    return lines.reduce((sum, line) => sum + (prices.get(line.dishCode) ?? 0) * line.quantity, 0)
  },
}
