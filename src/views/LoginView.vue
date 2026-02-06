<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const toast = useToast()

const username = ref('johnd')
const password = ref('m38rmF$')

const canSubmit = computed(
  () => username.value.trim().length > 0 && password.value.trim().length > 0,
)

const handleLogin = async () => {
  if (!canSubmit.value || auth.loading) return
  await auth.login(username.value.trim(), password.value.trim())
  if (auth.isAuthenticated) {
    toast.success('Welcome back!')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/products'
    router.replace(redirect)
  } else if (auth.error) {
    toast.error(auth.error)
  }
}
</script>

<template>
  <section class="grid min-h-[70vh] place-items-center">
    <div class="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-7">
      <div class="space-y-2">
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
          Secure Sign In
        </p>
        <h1 class="text-2xl font-semibold text-slate-900">Welcome back</h1>
        <p class="text-sm text-slate-500">
          Sign in to access products, your cart, and order updates.
        </p>
      </div>
      <form class="flex flex-col gap-4" @submit.prevent="handleLogin">
        <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Username or Email
          <input
            v-model="username"
            class="rounded-xl border border-slate-200 px-4 py-2 text-sm"
            type="text"
            autocomplete="username"
            placeholder="mor_2314"
          />
        </label>
        <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Password
          <input
            v-model="password"
            class="rounded-xl border border-slate-200 px-4 py-2 text-sm"
            type="password"
            autocomplete="current-password"
            placeholder="83r5^_"
          />
        </label>
        <button
          class="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          :disabled="!canSubmit || auth.loading"
        >
          {{ auth.loading ? 'Signing in...' : 'Login' }}
        </button>
      </form>
    </div>
  </section>
</template>
