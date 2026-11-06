<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Board } from '@/types/board'

interface Props {
  board: Board
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'edit', board: Board): void
  (e: 'delete', board: Board): void
}>()

const router = useRouter()

const formattedDate = computed(() => {
  if (!props.board.created_at) return ''
  const date = new Date(props.board.created_at)
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
})

function handleCardClick() {
  router.push(`/boards/${props.board.id}`)
}

function handleEdit(event: Event) {
  event.stopPropagation() // Mencegah klik tembus ke kartu (navigasi)
  emit('edit', props.board)
}

function handleDelete(event: Event) {
  event.stopPropagation() // Mencegah klik tembus ke kartu (navigasi)
  emit('delete', props.board)
}
</script>

<template>
  <div
    @click="handleCardClick"
    class="group p-5 bg-surface rounded-2xl border border-border-subtle shadow-xs hover:shadow-sm hover:border-zinc-300 transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-40 relative"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="w-7 h-7 rounded-lg bg-coral-50 border border-coral-200 text-coral-600 flex items-center justify-center text-xs">
          📋
        </span>
        <span class="text-[11px] font-bold uppercase tracking-wider text-text-muted">Kanban</span>
      </div>

      <div class="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          @click="handleEdit"
          title="Edit Judul Board"
          class="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors cursor-pointer"
        >
          <svg
            class="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>

        <button
          type="button"
          @click="handleDelete"
          title="Hapus Board"
          class="p-1.5 rounded-lg text-text-muted hover:text-danger-600 hover:bg-danger-50 transition-colors cursor-pointer"
        >
          <svg
            class="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>

    <div class="my-3">
      <h3 class="text-base font-bold text-text-primary group-hover:text-coral-600 transition-colors line-clamp-2">
        {{ board.title }}
      </h3>
    </div>

    <div class="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-text-subtle">
      <span>Dibuat: {{ formattedDate }}</span>
      <span class="group-hover:translate-x-0.5 transition-transform text-coral-500 font-semibold text-[11px] flex items-center gap-1">
        Buka Board →
      </span>
    </div>
  </div>
</template>

