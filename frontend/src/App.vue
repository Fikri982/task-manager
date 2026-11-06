<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppToast from '@/components/ui/AppToast.vue'

const authStore = useAuthStore()

// Saat aplikasi pertama kali dibuka / direfresh,
// jika ada token tapi data user masih kosong, ambil profil dari backend
onMounted(async () => {
  if (authStore.token && !authStore.user) {
    await authStore.fetchUser()
  }
})
</script>

<template>
  <!-- RouterView adalah tempat komponen halaman aktif dirender bergantian -->
  <RouterView />

  <!-- AppToast melayang di atas seluruh aplikasi -->
  <AppToast />
</template>
