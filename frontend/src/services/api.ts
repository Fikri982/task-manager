import axios from 'axios'

interface ApiErrorPayload {
  message?: string
  errors?: Record<string, string[]>
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Mengekstrak pesan error yang ramah pengguna dari response Axios / Laravel API
export function getApiErrorMessage(
  err: unknown,
  fallback = 'Terjadi kesalahan. Silakan coba lagi.',
): string {
  if (!axios.isAxiosError<ApiErrorPayload>(err)) {
    return fallback
  }

  if (!err.response) {
    return 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'
  }

  const { status, data } = err.response

  if (status === 422) {
    const firstFieldError = data?.errors ? Object.values(data.errors)[0]?.[0] : undefined
    return firstFieldError || data?.message || fallback
  }

  if (status === 429) {
    return 'Terlalu banyak percobaan. Silakan tunggu sebentar lalu coba lagi.'
  }

  if (status === 403) {
    return 'Anda tidak memiliki izin untuk melakukan aksi ini.'
  }

  if (status === 404) {
    return 'Data yang diminta tidak ditemukan.'
  }

  if (status >= 500) {
    return 'Terjadi kesalahan pada server. Coba lagi nanti.'
  }

  return data?.message || fallback
}

// Request Interceptor: Otomatis sisipkan token Bearer jika ada di localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Response Interceptor: Tangani error 401 (token tidak valid / kedaluwarsa) secara global
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const requestUrl: string = error.config?.url || ''
      const isAuthEndpoint = requestUrl.includes('/login') || requestUrl.includes('/register')

      localStorage.removeItem('token')

      if (
        !isAuthEndpoint &&
        typeof window !== 'undefined' &&
        window.location.pathname !== '/login'
      ) {
        window.location.assign('/login')
      }
    }
    return Promise.reject(error)
  },
)

export default api
