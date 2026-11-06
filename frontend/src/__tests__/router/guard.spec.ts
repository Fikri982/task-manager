import { describe, it, expect, beforeEach } from 'vitest'
import { createRouter, createMemoryHistory } from 'vue-router'
import LoginView from '@/views/auth/LoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'
import BoardsView from '@/views/BoardsView.vue'

function createTestRouter() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/',
        redirect: '/boards',
      },
      {
        path: '/login',
        name: 'login',
        component: LoginView,
        meta: { guestOnly: true },
      },
      {
        path: '/register',
        name: 'register',
        component: RegisterView,
        meta: { guestOnly: true },
      },
      {
        path: '/boards',
        name: 'boards',
        component: BoardsView,
        meta: { requiresAuth: true },
      },
    ],
  })

  router.beforeEach((to) => {
    const token = localStorage.getItem('token')

    if (to.meta.requiresAuth && !token) {
      return { name: 'login' }
    }

    if (to.meta.guestOnly && token) {
      return { name: 'boards' }
    }
  })

  return router
}

describe('Router Navigation Guard', () => {
  let router: ReturnType<typeof createTestRouter>

  beforeEach(() => {
    localStorage.clear()
    router = createTestRouter()
  })

  it('redirects unauthenticated user from /boards to /login', async () => {
    localStorage.removeItem('token')

    await router.push('/boards')
    await router.isReady()

    expect(router.currentRoute.value.name).toBe('login')
  })

  it('redirects authenticated user from /login to /boards', async () => {
    localStorage.setItem('token', 'valid-sanctum-token')

    await router.push('/login')
    await router.isReady()

    expect(router.currentRoute.value.name).toBe('boards')
  })

  it('allows authenticated user to visit /boards', async () => {
    localStorage.setItem('token', 'valid-sanctum-token')

    await router.push('/boards')
    await router.isReady()

    expect(router.currentRoute.value.name).toBe('boards')
  })
})
