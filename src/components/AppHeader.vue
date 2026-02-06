<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'

const auth = useAuthStore()
const cart = useCartStore()
const router = useRouter()

const showNav = computed(() => auth.isAuthenticated)

const handleLogout = () => {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <header class="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-700 text-emerald-50">
    <div class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
      <RouterLink class="text-lg font-semibold tracking-wide" to="/products">
        Bijen Store
      </RouterLink>
      <nav
        v-if="showNav"
        class="flex flex-wrap items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium"
      >
        <RouterLink class="px-2 py-1 hover:text-white" to="/products">Products</RouterLink>
        <RouterLink class="px-2 py-1 hover:text-white" to="/cart">
          Cart ({{ cart.totalItems }})
        </RouterLink>
        <button
          class="rounded-full border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider hover:border-white hover:text-white"
          type="button"
          @click="handleLogout"
        >
          Logout
        </button>
      </nav>
    </div>
  </header>
</template>
