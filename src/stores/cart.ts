import { defineStore } from 'pinia'
import type { Product } from '../types'

type CartItem = {
  product: Product
  quantity: number
}

type CartState = {
  items: CartItem[]
}

const CART_KEY = 'vue-ecom-cart'

const loadCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    return JSON.parse(raw) as CartItem[]
  } catch {
    return []
  }
}

const persistCart = (items: CartItem[]) => {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export const useCartStore = defineStore('cart', {
  state: (): CartState => ({
    items: loadCart(),
  }),
  getters: {
    totalItems: (state) =>
      state.items.reduce((total, item) => total + item.quantity, 0),
    totalPrice: (state) =>
      state.items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      ),
  },
  actions: {
    addToCart(product: Product) {
      const existing = this.items.find((item) => item.product.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        this.items.push({ product, quantity: 1 })
      }
      persistCart(this.items)
    },
    increase(productId: number) {
      const item = this.items.find((entry) => entry.product.id === productId)
      if (!item) return
      item.quantity += 1
      persistCart(this.items)
    },
    decrease(productId: number) {
      const item = this.items.find((entry) => entry.product.id === productId)
      if (!item) return
      item.quantity -= 1
      if (item.quantity <= 0) {
        this.items = this.items.filter(
          (entry) => entry.product.id !== productId,
        )
      }
      persistCart(this.items)
    },
    remove(productId: number) {
      this.items = this.items.filter((entry) => entry.product.id !== productId)
      persistCart(this.items)
    },
    clear() {
      this.items = []
      persistCart(this.items)
    },
  },
})
