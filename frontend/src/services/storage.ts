export function readStorage<T>(key: string, fallback: T): T {
  const raw = window.localStorage.getItem(key)
  if (!raw) return fallback

  try {
    return JSON.parse(raw) as T
  } catch (error) {
    console.error(`Dữ liệu demo trong localStorage không hợp lệ: ${key}`, error)
    window.localStorage.removeItem(key)
    throw new Error('Dữ liệu demo bị lỗi định dạng. Hãy đặt lại dữ liệu demo và thử lại.')
  }
}

export function writeStorage<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value))
}

export function removeStorage(key: string) {
  window.localStorage.removeItem(key)
}
