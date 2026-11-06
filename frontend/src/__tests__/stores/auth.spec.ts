import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

// Mock api service
vi.mock('@/services/api', () => ({
  default: {
    post: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
    get: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
  },
}))

describe('Auth Store (Pinia)', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('starts with unauthenticated state', () => {
    const authStore = useAuthStore()
    expect(authStore.user).toBeNull()
    expect(authStore.token).toBeNull()
    expect(authStore.isAuthenticated).toBe(false)
  })

  it('successfully logs in and stores token & user', async () => {
    const mockUser = { id: 1, name: 'Budi', email: 'budi@example.com' }
    const mockResponse = {
      data: {
        message: 'Login berhasil.',
        user: mockUser,
        token: 'mock-sanctum-token-123',
      },
    }

    vi.mocked(api.post).mockResolvedValueOnce(mockResponse)

    const authStore = useAuthStore()
    await authStore.login({ email: 'budi@example.com', password: 'password123' })

    expect(authStore.user).toEqual(mockUser)
    expect(authStore.token).toBe('mock-sanctum-token-123')
    expect(authStore.isAuthenticated).toBe(true)
    expect(localStorage.getItem('token')).toBe('mock-sanctum-token-123')
  })

  it('successfully logs out and clears token from state & localStorage', async () => {
    localStorage.setItem('token', 'existing-token')
    vi.mocked(api.post).mockResolvedValueOnce({ data: { message: 'Logout berhasil.' } })

    const authStore = useAuthStore()
    authStore.token = 'existing-token'
    authStore.user = { id: 1, name: 'Budi', email: 'budi@example.com' }

    await authStore.logout()

    expect(authStore.user).toBeNull()
    expect(authStore.token).toBeNull()
    expect(authStore.isAuthenticated).toBe(false)
    expect(localStorage.getItem('token')).toBeNull()
  })
})

