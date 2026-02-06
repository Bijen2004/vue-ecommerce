import { defineStore } from 'pinia'
import api from '../services/api'
import type { Product } from '../types'

type ProductsState = {
  items: Product[]
  loading: boolean
  error: string
}

export const useProductsStore = defineStore('products', {
  state: (): ProductsState => ({
    items: [],
    loading: false,
    error: '',
  }),
  actions: {
    async fetchProducts() {
      if (this.items.length) return
      this.loading = true
      this.error = ''
      try {
        const response = await api.get('/products')
        this.items = response.data ?? []
      } catch (error: any) {
        this.error =
          error?.response?.data?.message ??
          'Unable to load products. Please try again.'
      } finally {
        this.loading = false
      }
    },
  },
})
