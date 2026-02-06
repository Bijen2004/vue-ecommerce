<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import ProductCard from '../components/ProductCard.vue'

const productsStore = useProductsStore()
const cartStore = useCartStore()

const search = ref('')
const category = ref('all')
const visibleCount = ref(8)
const isLoadingMore = ref(false)
const sentinel = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null

onMounted(() => {
  productsStore.fetchProducts()
})

const categories = computed(() => {
  const set = new Set(productsStore.items.map((item) => item.category))
  return ['all', ...Array.from(set)]
})

const filteredProducts = computed(() => {
  const query = search.value.trim().toLowerCase()
  return productsStore.items.filter((product) => {
    const matchesCategory =
      category.value === 'all' || product.category === category.value
    const matchesSearch = product.title.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })
})

const visibleProducts = computed(() =>
  filteredProducts.value.slice(0, visibleCount.value),
)

const canLoadMore = computed(
  () => visibleCount.value < filteredProducts.value.length,
)

const loadMore = async () => {
  if (isLoadingMore.value || !canLoadMore.value) return
  isLoadingMore.value = true
  await new Promise((resolve) => setTimeout(resolve, 2000))
  visibleCount.value += 6
  isLoadingMore.value = false
}

watch([search, category], () => {
  visibleCount.value = 8
})

watch(
  filteredProducts,
  async () => {
    if (visibleCount.value > filteredProducts.value.length) {
      visibleCount.value = Math.max(8, filteredProducts.value.length)
    }
    await nextTick()
    setupObserver()
  },
  { flush: 'post' },
)

const setupObserver = () => {
  if (!sentinel.value) return
  if (observer) observer.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        loadMore()
      }
    },
    { rootMargin: '120px' },
  )
  observer.observe(sentinel.value)
}

watch(
  () => productsStore.loading,
  async (isLoading) => {
    if (!isLoading) {
      await nextTick()
      setupObserver()
    }
  },
)

watch(sentinel, () => {
  setupObserver()
})

onMounted(() => {
  if (!productsStore.loading) {
    setupObserver()
  }
})

onUnmounted(() => {
  if (observer) observer.disconnect()
  observer = null
})
</script>

<template>
  <section class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900">Products</h1>
        <p class="text-sm text-slate-500">Browse and add items to your cart.</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <input
          v-model="search"
          class="min-w-[200px] rounded-xl border border-slate-200 px-4 py-2 text-sm"
          type="search"
          placeholder="Search by title"
        />
        <select
          v-model="category"
          class="min-w-[200px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm"
        >
          <option v-for="item in categories" :key="item" :value="item">
            {{ item }}
          </option>
        </select>
      </div>
    </div>

    <div v-if="productsStore.loading" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <div
        v-for="n in 8"
        :key="`skeleton-${n}`"
        class="flex min-h-[20rem] flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4"
      >
        <div class="h-36 w-full animate-pulse rounded-xl bg-slate-100"></div>
        <div class="h-3 w-2/3 animate-pulse rounded bg-slate-100"></div>
        <div class="h-3 w-full animate-pulse rounded bg-slate-100"></div>
        <div class="h-3 w-1/2 animate-pulse rounded bg-slate-100"></div>
        <div class="mt-auto flex gap-2">
          <div class="h-9 w-20 animate-pulse rounded-full bg-slate-100"></div>
          <div class="h-9 w-24 animate-pulse rounded-full bg-slate-100"></div>
        </div>
      </div>
    </div>
    <div v-else-if="productsStore.error" class="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
      {{ productsStore.error }}
    </div>
    <div
      v-else-if="visibleProducts.length"
      class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <ProductCard
        v-for="product in visibleProducts"
        :key="product.id"
        :product="product"
        @add="cartStore.addToCart"
      />
      <div
        v-for="n in (isLoadingMore ? 4 : 0)"
        :key="`loading-${n}`"
        class="flex min-h-[20rem] flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4"
      >
        <div class="h-36 w-full animate-pulse rounded-xl bg-slate-100"></div>
        <div class="h-3 w-2/3 animate-pulse rounded bg-slate-100"></div>
        <div class="h-3 w-full animate-pulse rounded bg-slate-100"></div>
        <div class="h-3 w-1/2 animate-pulse rounded bg-slate-100"></div>
        <div class="mt-auto flex gap-2">
          <div class="h-9 w-20 animate-pulse rounded-full bg-slate-100"></div>
          <div class="h-9 w-24 animate-pulse rounded-full bg-slate-100"></div>
        </div>
      </div>
    </div>
    <div v-else class="rounded-xl border border-slate-200 bg-white p-5 text-slate-600">
      No products found. Try a different search or category.
    </div>
    <div v-if="!productsStore.loading" ref="sentinel" class="h-1 w-full"></div>
  </section>
</template>
