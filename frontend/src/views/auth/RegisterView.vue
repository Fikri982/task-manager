<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import type { AxiosError } from 'axios'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const errorMessage = ref('')
const fieldErrors = ref<Record<string, string[]>>({})

async function handleRegister() {
  errorMessage.value = ''
  fieldErrors.value = {}

  try {
    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value,
    })
    // Registrasi berhasil, otomatis masuk ke dashboard
    router.push('/boards')
  } catch (err: unknown) {
    const error = err as AxiosError<{ message?: string; errors?: Record<string, string[]> }>
    if (error.response?.status === 422) {
      errorMessage.value = error.response.data.message || 'Registrasi gagal.'
      fieldErrors.value = error.response.data.errors || {}
    } else {
      errorMessage.value = 'Terjadi kesalahan pada server. Coba lagi nanti.'
    }
  }
}
</script>

<template>
  <div class="min-h-screen bg-canvas flex flex-col items-center justify-center p-6">
    <div class="w-full max-w-md bg-surface rounded-2xl border border-border-subtle shadow-sm p-8 space-y-6">
      <div class="text-center space-y-1">
        <span class="text-xs font-bold uppercase tracking-widest text-coral-500">Task Manager</span>
        <h1 class="text-2xl font-extrabold tracking-tight text-text-primary">Buat Akun Baru</h1>
        <p class="text-xs text-text-muted">Mulai kelola produktivitas dengan papan kanban pribadi</p>
      </div>

      <div
        v-if="errorMessage"
        class="p-3.5 rounded-xl bg-danger-50 border border-danger-border text-danger-600 text-xs font-medium"
      >
        {{ errorMessage }}
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <AppInput
          v-model="name"
          label="Nama Lengkap"
          placeholder="Nama Anda"
          :error-message="fieldErrors.name?.[0]"
          :disabled="authStore.loading"
          required
        />

        <AppInput
          v-model="email"
          label="Email"
          type="email"
          placeholder="nama@email.com"
          :error-message="fieldErrors.email?.[0]"
          :disabled="authStore.loading"
          required
        />

        <AppInput
          v-model="password"
          label="Password (min. 8 karakter)"
          type="password"
          placeholder="••••••••"
          :error-message="fieldErrors.password?.[0]"
          :disabled="authStore.loading"
          required
        />

        <AppInput
          v-model="passwordConfirmation"
          label="Konfirmasi Password"
          type="password"
          placeholder="••••••••"
          :error-message="fieldErrors.password_confirmation?.[0]"
          :disabled="authStore.loading"
          required
        />

        <div class="pt-2">
          <AppButton
            type="submit"
            variant="primary"
            :loading="authStore.loading"
            class="w-full py-3"
          >
            Daftar Sekarang
          </AppButton>
        </div>
      </form>

      <div class="text-center pt-2 border-t border-border-subtle">
        <p class="text-xs text-text-muted">
          Sudah punya akun?
          <RouterLink to="/login" class="font-semibold text-coral-500 hover:text-coral-600 transition-colors">
            Masuk di sini
          </RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

