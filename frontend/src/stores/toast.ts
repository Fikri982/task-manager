import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ToastItem, ToastType } from '@/types/toast'

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<ToastItem[]>([])

  // Hapus toast berdasarkan ID
  function dismiss(id: string) {
    toasts.value = toasts.value.filter((item) => item.id !== id)
  }

  // Tambah toast baru ke antrean
  function show(options: { message: string; type?: ToastType; duration?: number }) {
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
    const duration = options.duration ?? 3500
    const type = options.type ?? 'info'

    const toastItem: ToastItem = {
      id,
      type,
      message: options.message,
      duration,
    }

    toasts.value.push(toastItem)

    // Auto-dismiss jika duration > 0
    if (duration > 0) {
      setTimeout(() => {
        dismiss(id)
      }, duration)
    }

    return id
  }

  // Shorthand helpers
  function success(message: string, duration?: number) {
    return show({ message, type: 'success', duration })
  }

  function error(message: string, duration?: number) {
    return show({ message, type: 'error', duration })
  }

  function info(message: string, duration?: number) {
    return show({ message, type: 'info', duration })
  }

  function warning(message: string, duration?: number) {
    return show({ message, type: 'warning', duration })
  }

  return {
    toasts,
    show,
    dismiss,
    success,
    error,
    info,
    warning,
  }
})

