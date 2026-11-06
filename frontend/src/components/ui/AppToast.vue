<script setup lang="ts">
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
} from '@lucide/vue'
import { useToastStore } from '@/stores/toast'
import type { ToastType } from '@/types/toast'

const toastStore = useToastStore()

function getIcon(type: ToastType) {
  switch (type) {
    case 'success':
      return CheckCircle2
    case 'error':
      return AlertCircle
    case 'warning':
      return AlertTriangle
    case 'info':
    default:
      return Info
  }
}

function getStyle(type: ToastType) {
  switch (type) {
    case 'success':
      return {
        badge: 'text-emerald-600 bg-emerald-50 border-emerald-200',
        icon: 'text-emerald-600',
      }
    case 'error':
      return {
        badge: 'text-danger-600 bg-danger-50 border-danger-200',
        icon: 'text-danger-600',
      }
    case 'warning':
      return {
        badge: 'text-amber-600 bg-amber-50 border-amber-200',
        icon: 'text-amber-600',
      }
    case 'info':
    default:
      return {
        badge: 'text-coral-600 bg-coral-50 border-coral-200',
        icon: 'text-coral-600',
      }
  }
}
</script>

<template>
  <!-- Teleport to body memastikan toast selalu melayang di atas semua layer UI -->
  <Teleport to="body">
    <div
      aria-live="polite"
      class="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      <!-- TransitionGroup bawaan Vue yang menangani animasi enter, leave, dan re-ordering (move) secara otomatis -->
      <TransitionGroup
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-x-6 scale-95"
        move-class="transition-all duration-300 ease-in-out"
      >
        <div
          v-for="toast in toastStore.toasts"
          :key="toast.id"
          class="pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border bg-surface shadow-lg text-xs font-medium text-text-primary transition-all duration-200 border-border-subtle hover:border-border-strong"
          role="status"
        >
          <div
            :class="[
              'p-1.5 rounded-lg border shrink-0',
              getStyle(toast.type).badge,
            ]"
          >
            <component
              :is="getIcon(toast.type)"
              :class="['w-4 h-4', getStyle(toast.type).icon]"
            />
          </div>

          <div class="flex-1 pt-0.5 leading-relaxed text-text-primary">
            {{ toast.message }}
          </div>

          <button
            type="button"
            @click="toastStore.dismiss(toast.id)"
            class="shrink-0 p-1 rounded-lg text-text-subtle hover:text-text-primary hover:bg-canvas transition-colors"
            aria-label="Tutup notifikasi"
          >
            <X class="w-3.5 h-3.5" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>
