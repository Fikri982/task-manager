import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/auth/LoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'
import BoardsView from '@/views/BoardsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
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
    {
      path: '/boards/:id',
      name: 'board-detail',
      component: () => import('@/views/BoardDetailView.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

// Navigation Guard (Route Guard)
// Menggunakan return value modern tanpa argumen next() yang deprecated
router.beforeEach((to) => {
  const token = localStorage.getItem('token')

  // Jika halaman butuh login tapi user belum punya token maka lempar ke login
  if (to.meta.requiresAuth && !token) {
    return { name: 'login' }
  }

  // Jika halaman hanya untuk tamu (login/register) tapi user SUDAH login maka lempar ke boards
  if (to.meta.guestOnly && token) {
    return { name: 'boards' }
  }
})

export default router
