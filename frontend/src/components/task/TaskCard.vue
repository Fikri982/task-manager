<script setup lang="ts">
import { computed } from 'vue'
import { Pencil, Trash2, ArrowRight, ArrowLeft, CheckCircle2 } from '@lucide/vue'
import type { Task, TaskStatus } from '@/types/task'

interface Props {
  task: Task
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'edit', task: Task): void
  (e: 'delete', task: Task): void
  (e: 'move', task: Task, newStatus: TaskStatus): void
}>()

const formattedDate = computed(() => {
  if (!props.task.created_at) return ''
  const date = new Date(props.task.created_at)
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
  }).format(date)
})
</script>

<template>
  <div
    class="bg-surface rounded-xl border border-border-subtle p-4 shadow-xs hover:shadow-sm hover:border-zinc-300 transition-all duration-150 flex flex-col justify-between gap-3 group relative cursor-grab active:cursor-grabbing select-none"
  >
    <div class="flex items-start justify-between gap-2">
      <h4 class="text-sm font-bold text-text-primary group-hover:text-coral-600 transition-colors line-clamp-2 leading-snug">
        {{ task.title }}
      </h4>

      <div class="flex items-center gap-0.5 opacity-80 group-hover:opacity-100 transition-opacity shrink-0">
        <button
          type="button"
          @click="emit('edit', task)"
          title="Edit Task"
          class="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-canvas transition-colors cursor-pointer"
        >
          <Pencil class="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          @click="emit('delete', task)"
          title="Hapus Task"
          class="p-1.5 rounded-lg text-text-muted hover:text-danger-600 hover:bg-danger-50 transition-colors cursor-pointer"
        >
          <Trash2 class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>

    <p v-if="task.description" class="text-xs text-text-muted leading-relaxed line-clamp-3">
      {{ task.description }}
    </p>
    <div class="pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2 text-[11px] text-text-subtle">
      <span class="text-[10px] text-text-muted">
        {{ formattedDate }}
      </span>

      <div class="flex items-center gap-1.5">
        <button
          v-if="task.status === 'todo'"
          type="button"
          @click="emit('move', task, 'doing')"
          title="Mulai kerjakan task ini"
          class="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-coral-50 text-coral-600 hover:bg-coral-100 hover:text-coral-700 font-semibold transition-colors cursor-pointer border border-coral-200/80"
        >
          <span>Mulai</span>
          <ArrowRight class="w-3 h-3" />
        </button>

        <template v-else-if="task.status === 'doing'">
          <button
            type="button"
            @click="emit('move', task, 'todo')"
            title="Kembalikan ke Todo"
            class="inline-flex items-center gap-0.5 px-1.5 py-1 rounded-md text-text-muted hover:text-text-primary hover:bg-zinc-100 font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft class="w-3 h-3" />
            <span>Todo</span>
          </button>

          <button
            type="button"
            @click="emit('move', task, 'done')"
            title="Tandai selesai"
            class="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 font-semibold transition-colors cursor-pointer border border-emerald-200/80"
          >
            <CheckCircle2 class="w-3 h-3" />
            <span>Selesai</span>
          </button>
        </template>

        <template v-else-if="task.status === 'done'">
          <button
            type="button"
            @click="emit('move', task, 'doing')"
            title="Kerjakan ulang"
            class="inline-flex items-center gap-1 px-2 py-1 rounded-md text-text-muted hover:text-coral-600 hover:bg-coral-50 font-medium transition-colors cursor-pointer border border-zinc-200"
          >
            <ArrowLeft class="w-3 h-3" />
            <span>Revisi</span>
          </button>
        </template>
      </div>
    </div>
  </div>
</template>
