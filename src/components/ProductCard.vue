<script setup lang="ts">
import type { Product } from '../types'
import { formatCurrency } from '../utils/format'

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  (event: 'add', product: Product): void
}>()
</script>

<template>
  <article class="flex min-h-[20rem] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
    <RouterLink
      class="flex h-48 items-center justify-center bg-slate-100"
      :to="`/products/${props.product.id}`"
    >
      <img class="max-h-40 object-contain" :src="props.product.image" :alt="props.product.title" />
    </RouterLink>
    <div class="flex flex-1 flex-col gap-2 p-4">
      <p class="text-xs uppercase tracking-[0.2em] text-slate-400">
        {{ props.product.category }}
      </p>
      <h3 class="text-base font-semibold leading-snug text-slate-900">
        {{ props.product.title }}
      </h3>
      <p class="text-sm font-bold text-slate-900">
        {{ formatCurrency(props.product.price) }}
      </p>
      <div class="mt-auto flex flex-wrap gap-2">
        <RouterLink
          class="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-200"
          :to="`/products/${props.product.id}`"
        >
          Details
        </RouterLink>
        <button
          class="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          type="button"
          @click="emit('add', props.product)"
        >
          Add to cart
        </button>
      </div>
    </div>
  </article>
</template>
