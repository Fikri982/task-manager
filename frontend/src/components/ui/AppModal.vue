<script setup lang="ts">
import { computed, watch, onUnmounted } from 'vue'

interface Props {
  title?: string
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  maxWidth: 'md',
})

// Two-way binding untuk buka/tutup modal via v-model
const isOpen = defineModel<boolean>({ default: false })

function closeModal() {
  isOpen.value = false
}

// Tutup modal jika user menekan tombol Escape di keyboard
function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) {
    closeModal()
  }
}

watch(isOpen, (open) => {
  if (open) {
    window.addEventListener('keydown', handleKeydown)
    // Cegah scroll pada body saat modal terbuka
    document.body.style.overflow = 'hidden'
  } else {
    window.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})

const maxWidthClasses = computed(() => {
  switch (props.maxWidth) {
    case 'sm':
      return 'max-w-sm'
    case 'lg':
      return 'max-w-lg'
    case 'xl':
      return 'max-w-xl'
    case 'md':
    default:
      return 'max-w-md'
  }
})
</script>

<template>
  <!-- Teleport: Memindahkan modal ke dalam tag <body> agar tidak terpengaruh CSS parent -->
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-xs transition-opacity"
      @click.self="closeModal"
    >
      <div
        :class="[
          'w-full bg-surface rounded-2xl border border-border-subtle shadow-xl overflow-hidden transition-all duration-200 animate-in fade-in zoom-in-95',
          maxWidthClasses,
        ]"
      >
        <div class="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
          <slot name="header">
            <h3 class="text-base font-bold text-text-primary">
              {{ title }}
            </h3>
          </slot>

          <button
            type="button"
            @click="closeModal"
            class="text-text-muted hover:text-text-primary p-1.5 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
            aria-label="Tutup modal"
          >
            <svg
              class="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="p-6">
          <slot />
        </div>

        <div
          v-if="$slots.footer"
          class="px-6 py-4 bg-zinc-50/70 border-t border-border-subtle flex items-center justify-end gap-3"
        >
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

