<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'
import type { Product } from '../types'
import { useCartStore } from '../stores/cart'
import { formatCurrency } from '../utils/format'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = ref<Product | null>(null)
const loading = ref(false)
const error = ref('')

const productId = computed(() => Number(route.params.id))

const loadProduct = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await api.get(`/products/${productId.value}`)
    product.value = response.data
  } catch (err: any) {
    error.value =
      err?.response?.data?.message ?? 'Unable to load product details.'
  } finally {
    loading.value = false
  }
}

onMounted(loadProduct)
</script>

<template>
  <section class="flex flex-col gap-6">
    <button class="text-left text-sm font-semibold text-slate-600 hover:text-slate-900" type="button" @click="router.back">
      ← Back to list
    </button>

    <div v-if="loading" class="rounded-xl border border-slate-200 bg-white p-5">
      Loading product...
    </div>
    <div v-else-if="error" class="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
      {{ error }}
    </div>

    <div
      v-else-if="product"
      class="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
    >
      <div class="flex items-center justify-center">
        <img class="max-h-80 object-contain" :src="product.image" :alt="product.title" />
      </div>
      <div class="flex flex-col gap-3">
        <p class="text-xs uppercase tracking-[0.2em] text-slate-400">
          {{ product.category }}
        </p>
        <h1 class="text-2xl font-semibold text-slate-900">{{ product.title }}</h1>
        <p class="text-xl font-bold text-slate-900">{{ formatCurrency(product.price) }}</p>
        <p class="text-sm text-slate-600">{{ product.description }}</p>
        <button
          class="mt-2 w-fit rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          type="button"
          @click="cartStore.addToCart(product)"
        >
          Add to cart
        </button>
      </div>
    </div>
  </section>
</template>
