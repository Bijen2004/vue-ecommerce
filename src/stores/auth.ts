import { defineStore } from 'pinia'
import api from '../services/api'

type AuthState = {
  token: string
  username: string
  loading: boolean
  error: string
}

const AUTH_KEY = 'vue-ecom-auth'

const loadAuth = (): Pick<AuthState, 'token' | 'username'> => {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) return { token: '', username: '' }
    const parsed = JSON.parse(raw) as { token?: string; username?: string }
    return {
      token: parsed.token ?? '',
      username: parsed.username ?? '',
    }
  } catch {
    return { token: '', username: '' }
  }
}

const persistAuth = (token: string, username: string) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify({ token, username }))
}

const clearAuth = () => {
  localStorage.removeItem(AUTH_KEY)
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => {
    const initial = loadAuth()
    return {
      token: initial.token,
      username: initial.username,
      loading: false,
      error: '',
    }
  },
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },
  actions: {
    async login(username: string, password: string) {
      this.loading = true
      this.error = ''
      try {
        const response = await api.post('/auth/login', { username, password })
        this.token = response.data?.token ?? ''
        this.username = username
        persistAuth(this.token, this.username)
      } catch (error: any) {
        this.error =
          error?.response?.data?.message ??
          'Login failed. Please check your credentials.'
        this.token = ''
        this.username = ''
        clearAuth()
      } finally {
        this.loading = false
      }
    },
    logout() {
      this.token = ''
      this.username = ''
      this.error = ''
      clearAuth()
    },
  },
})
