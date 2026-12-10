import type { AuthUser, Role } from '../types'
import { readStorage, removeStorage, writeStorage } from './storage'

const USER_KEY = 'huong-xua-demo-user-v1'

export const authService = {
  current(): AuthUser | null {
    return readStorage<AuthUser | null>(USER_KEY, null)
  },
  login(email: string, role: Role): AuthUser {
    const name = email.trim().split('@')[0]?.replace(/[._-]/g, ' ') || 'Khách demo'
    const user: AuthUser = {
      id: `${role.toLowerCase()}-${email.trim().toLowerCase() || 'demo'}`,
      name: `${name.replace(/\b\w/g, (letter) => letter.toUpperCase())} (demo)`,
      email: email.trim() || `${role.toLowerCase()}@example.test`,
      role,
    }
    writeStorage(USER_KEY, user)
    return user
  },
  register(name: string, email: string): AuthUser {
    const user: AuthUser = {
      id: `customer-${email.trim().toLowerCase()}`,
      name: `${name.trim()} (demo)`,
      email: email.trim(),
      role: 'CUSTOMER',
    }
    writeStorage(USER_KEY, user)
    return user
  },
  logout() {
    removeStorage(USER_KEY)
  },
}
