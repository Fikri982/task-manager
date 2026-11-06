<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Kanban, Pencil, Trash2, ArrowRight } from '@lucide/vue'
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
</script>

<template>
  <div
    @click="handleCardClick"
    class="group p-5 bg-surface rounded-2xl border border-border-subtle shadow-xs hover:shadow-sm hover:border-zinc-300 transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-40 relative"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="w-7 h-7 rounded-lg bg-coral-50 border border-coral-200 text-coral-600 flex items-center justify-center">
          <Kanban class="w-4 h-4" />
        </span>
        <span class="text-[11px] font-bold uppercase tracking-wider text-text-muted">Kanban</span>
      </div>

      <div class="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          @click.stop="emit('edit', board)"
          title="Edit Judul Board"
          class="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors cursor-pointer"
        >
          <Pencil class="w-4 h-4" />
        </button>

        <button
          type="button"
          @click.stop="emit('delete', board)"
          title="Hapus Board"
          class="p-1.5 rounded-lg text-text-muted hover:text-danger-600 hover:bg-danger-50 transition-colors cursor-pointer"
        >
          <Trash2 class="w-4 h-4" />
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
        Buka Board <ArrowRight class="w-3.5 h-3.5" />
      </span>
    </div>
  </div>
</template>
