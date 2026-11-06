<script setup lang="ts">
import { computed } from 'vue'
import { Loader2 } from '@lucide/vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  loading: false,
  disabled: false,
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'secondary':
      return 'bg-ink hover:bg-ink-800 text-white shadow-xs'
    case 'outline':
      return 'bg-surface border border-border-subtle hover:bg-surface-hover text-text-secondary'
    case 'danger':
      return 'bg-danger-50 text-danger-600 hover:bg-rose-100 border border-danger-border'
    case 'primary':
    default:
      return 'bg-coral-500 hover:bg-coral-600 active:bg-coral-700 text-white shadow-xs'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-1.5 text-xs'
    case 'lg':
      return 'px-5 py-3 text-base'
    case 'md':
    default:
      return 'px-4 py-2.5 text-sm'
  }
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-150 cursor-pointer select-none',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      variantClasses,
      sizeClasses,
    ]"
  >
    <Loader2
      v-if="loading"
      class="animate-spin -ml-0.5 h-4 w-4"
    />

    <!-- Slot untuk teks / icon tombol (sama seperti children di React) -->
    <slot />
  </button>
</template>
