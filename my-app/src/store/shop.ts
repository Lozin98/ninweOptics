import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { findProduct } from '../data/products'

export type CartItem = { productId: string; color: string; quantity: number }
type CartStore = {
  items: CartItem[]
  storageAvailable: boolean
  addItem: (productId: string, color: string) => void
  changeQuantity: (productId: string, color: string, delta: number) => void
  removeItem: (productId: string, color: string) => void
}
const sameItem = (item: CartItem, id: string, color: string) =>
  item.productId === id && item.color === color
function validItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return []
  const result: CartItem[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const product = findProduct(item.productId)
    if (
      !product ||
      !product.colors.some((color) => color.name === item.color) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    )
      continue
    if (result.some((entry) => sameItem(entry, item.productId, item.color))) continue
    result.push({
      productId: item.productId,
      color: item.color,
      quantity: Math.min(item.quantity, 99),
    })
  }
  return result
}
const localStorageSafe = {
  getItem: (name: string) => {
    try {
      const value = localStorage.getItem(name)
      if (value) JSON.parse(value)
      return value
    } catch {
      return null
    }
  },
  setItem: (name: string, value: string) => {
    try {
      localStorage.setItem(name, value)
    } catch {
      if (useCart.getState().storageAvailable) useCart.setState({ storageAvailable: false })
    }
  },
  removeItem: (name: string) => {
    try {
      localStorage.removeItem(name)
    } catch {
      /* Storage may be unavailable in private contexts. */
    }
  },
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      storageAvailable: true,
      addItem: (productId, color) =>
        set((state) => {
          const product = findProduct(productId)
          if (!product?.colors.some((entry) => entry.name === color)) return state
          const existing = state.items.some((item) => sameItem(item, productId, color))
          return {
            items: existing
              ? state.items.map((item) =>
                  sameItem(item, productId, color)
                    ? { ...item, quantity: Math.min(99, item.quantity + 1) }
                    : item,
                )
              : [...state.items, { productId, color, quantity: 1 }],
          }
        }),
      changeQuantity: (productId, color, delta) =>
        set((state) => ({
          items: state.items.map((item) =>
            sameItem(item, productId, color)
              ? { ...item, quantity: Math.min(99, Math.max(1, item.quantity + delta)) }
              : item,
          ),
        })),
      removeItem: (productId, color) =>
        set((state) => ({
          items: state.items.filter((item) => !sameItem(item, productId, color)),
        })),
    }),
    {
      name: 'optics-cart-v1',
      version: 1,
      storage: createJSONStorage(() => localStorageSafe),
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => ({
        ...current,
        items: validItems((persisted as { items?: unknown } | undefined)?.items),
      }),
    },
  ),
)

export type Overlay =
  | null
  | { type: 'cart' | 'search' | 'menu' | 'film' }
  | { type: 'product'; productId: string; color: string }
  | { type: 'info'; title: string; body: string }
type UIStore = {
  overlay: Overlay
  toast: string | null
  cartPulse: number
  open: (overlay: Overlay) => void
  notify: (message: string) => void
  clearToast: () => void
  added: (name: string, color: string) => void
}
export const useUI = create<UIStore>((set) => ({
  overlay: null,
  toast: null,
  cartPulse: 0,
  open: (overlay) => set({ overlay }),
  notify: (toast) => set({ toast }),
  clearToast: () => set({ toast: null }),
  added: (name, color) =>
    set((state) => ({
      toast: `${name} in ${color} added to your bag`,
      cartPulse: state.cartPulse + 1,
    })),
}))
