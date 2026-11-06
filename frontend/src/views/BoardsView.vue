<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppButton from '@/components/ui/AppButton.vue'

const router = useRouter()
const authStore = useAuthStore()

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-text-primary">
    <header class="border-b border-border-subtle bg-surface sticky top-0 z-10">
      <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-lg bg-coral-500 text-white font-extrabold flex items-center justify-center text-sm shadow-xs">
            TM
          </span>
          <div>
            <h1 class="font-extrabold text-sm tracking-tight text-text-primary leading-none">Task Manager</h1>
            <span class="text-[10px] text-text-muted font-medium">Kanban Workspace</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="text-right hidden sm:block">
            <p class="text-xs font-semibold text-text-primary">{{ authStore.user?.name || 'Pengguna' }}</p>
            <p class="text-[11px] text-text-muted">{{ authStore.user?.email }}</p>
          </div>
          <AppButton variant="outline" size="sm" @click="handleLogout">
            Logout
          </AppButton>
        </div>
      </div>
    </header>

    <main class="max-w-6xl mx-auto p-6 md:p-8 space-y-8">
      <div class="bg-surface rounded-2xl border border-border-subtle p-6 md:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-2">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Milestone 1 Sukses: Auth Aktif
          </span>
          <h2 class="text-2xl font-extrabold tracking-tight text-text-primary">
            Halo, {{ authStore.user?.name }}! 👋
          </h2>
          <p class="text-sm text-text-secondary max-w-xl">
            Sistem autentikasi token Laravel Sanctum dan Pinia Store sudah terhubung dengan sempurna. Di Milestone berikutnya, kita akan membangun fitur CRUD papan kanban di sini.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <AppButton variant="primary">
            + Buat Board Baru (Milestone 2)
          </AppButton>
        </div>
      </div>

      <div class="space-y-4">
        <h3 class="text-xs font-bold uppercase tracking-wider text-text-muted">Daftar Board Anda</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div class="p-6 rounded-2xl border border-dashed border-border-subtle bg-surface/50 text-center space-y-2 flex flex-col items-center justify-center min-h-40">
            <p class="text-sm font-semibold text-text-primary">Belum ada board</p>
            <p class="text-xs text-text-muted">Siap dikembangkan di Milestone 2 (CRUD Board)</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

