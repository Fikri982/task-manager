import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'
import type { User, LoginPayload, RegisterPayload, AuthResponse } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  // STATE (Data Global)
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  const loading = ref(false)

  // GETTERS (Nilai Ter-cache / Computed)
  const isAuthenticated = computed(() => !!token.value)

  // ACTIONS (Fungsi untuk Mengubah State / Panggil API)

  // Login pengguna dan simpan token ke state & localStorage
  async function login(payload: LoginPayload): Promise<void> {
    loading.value = true
    try {
      const response = await api.post<AuthResponse>('/login', payload)
      token.value = response.data.token
      user.value = response.data.user
      localStorage.setItem('token', response.data.token)
    } finally {
      loading.value = false
    }
  }

  //  Registrasi pengguna baru dan otomatis simpan token
  async function register(payload: RegisterPayload): Promise<void> {
    loading.value = true
    try {
      const response = await api.post<AuthResponse>('/register', payload)
      token.value = response.data.token
      user.value = response.data.user
      localStorage.setItem('token', response.data.token)
    } finally {
      loading.value = false
    }
  }

  // Mengambil data profil user saat aplikasi di-refresh
  async function fetchUser(): Promise<void> {
    if (!token.value) return

    try {
      const response = await api.get<{ user: User }>('/user')
      user.value = response.data.user
    } catch {
      // Jika token tidak valid di server, logout otomatis
      logout()
    }
  }

  // Logout dan hapus token
  async function logout(): Promise<void> {
    try {
      if (token.value) {
        await api.post('/logout')
      }
    } catch {
      // Abaikan error jaringan saat logout
    } finally {
      user.value = null
      token.value = null
      localStorage.removeItem('token')
    }
  }

  return {
    user,
    token,
    loading,
    isAuthenticated,
    login,
    register,
    fetchUser,
    logout,
  }
})

