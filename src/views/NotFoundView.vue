<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <section class="flex min-h-[70vh] items-center justify-center">
    <div class="flex w-full max-w-2xl flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-white p-8">
      <p class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
        404
      </p>
      <h1 class="text-3xl font-semibold text-slate-900">
        Page not found
      </h1>
      <p class="text-sm text-slate-600">
        The page you’re looking for doesn’t exist or has been moved. Let’s get you back on track.
      </p>
      <div class="flex flex-wrap gap-3">
        <button
          class="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          type="button"
          @click="router.push('/products')"
        >
          Go to products
        </button>
        <button
          class="rounded-full border border-slate-200 bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-200"
          type="button"
          @click="router.back()"
        >
          Go back
        </button>
      </div>
    </div>
  </section>
</template>
