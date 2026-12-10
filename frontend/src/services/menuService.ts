import { seedCategories, seedMenu } from '../data/menu'
import type { Category, MenuItem } from '../types'
import { readStorage, removeStorage, writeStorage } from './storage'

const MENU_KEY = 'huong-xua-demo-menu-v1'
const CATEGORY_KEY = 'huong-xua-demo-categories-v1'

export const menuService = {
  list(): MenuItem[] {
    return readStorage(MENU_KEY, seedMenu)
  },
  categories(): Category[] {
    return readStorage(CATEGORY_KEY, seedCategories)
  },
  save(items: MenuItem[]) {
    writeStorage(MENU_KEY, items)
  },
  saveCategories(categories: Category[]) {
    writeStorage(CATEGORY_KEY, categories)
  },
  reset() {
    removeStorage(MENU_KEY)
    removeStorage(CATEGORY_KEY)
  },
}
