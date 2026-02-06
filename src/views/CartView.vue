<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'
import { formatCurrency } from '../utils/format'

const cart = useCartStore()

const hasItems = computed(() => cart.items.length > 0)
</script>

<template>
  <section class="flex flex-col gap-6">
    <div>
      <h1 class="text-2xl font-semibold text-slate-900">Your Cart</h1>
      <p class="text-sm text-slate-500">Review and update your items.</p>
    </div>

    <div v-if="!hasItems" class="rounded-xl border border-slate-200 bg-white p-5">
      Your cart is empty.
    </div>

    <div v-else class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div class="flex flex-col gap-4">
        <article
          v-for="item in cart.items"
          :key="item.product.id"
          class="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[110px_1fr]"
        >
          <img class="max-h-24 object-contain" :src="item.product.image" :alt="item.product.title" />
          <div class="flex flex-col gap-2">
            <h3 class="font-semibold text-slate-900">{{ item.product.title }}</h3>
            <p class="text-sm text-slate-500">{{ formatCurrency(item.product.price) }}</p>
            <div class="flex flex-wrap items-center gap-3">
              <button
                class="rounded-full border border-slate-200 px-3 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                type="button"
                @click="cart.decrease(item.product.id)"
              >
                -
              </button>
              <span class="text-sm font-semibold text-slate-700">{{ item.quantity }}</span>
              <button
                class="rounded-full border border-slate-200 px-3 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                type="button"
                @click="cart.increase(item.product.id)"
              >
                +
              </button>
              <button
                class="text-sm font-semibold text-red-600 hover:text-red-700"
                type="button"
                @click="cart.remove(item.product.id)"
              >
                Remove
              </button>
            </div>
          </div>
        </article>
      </div>
      <aside class="flex h-fit flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 class="text-lg font-semibold text-slate-900">Summary</h2>
        <p class="text-sm text-slate-600">Total items: {{ cart.totalItems }}</p>
        <p class="text-lg font-bold text-slate-900">
          Total: {{ formatCurrency(cart.totalPrice) }}
        </p>
        <button
          class="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-200"
          type="button"
          @click="cart.clear"
        >
          Clear cart
        </button>
      </aside>
    </div>
  </section>
</template>
