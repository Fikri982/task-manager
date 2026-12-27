<script setup lang="ts">
import { computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { Plus } from '@lucide/vue'
import TaskCard from '@/components/task/TaskCard.vue'
import type { Task, TaskStatus } from '@/types/task'

interface Props {
  title: string
  status: TaskStatus
  tasks: Task[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'addTask', status: TaskStatus): void
  (e: 'editTask', task: Task): void
  (e: 'deleteTask', task: Task): void
  (e: 'moveTask', task: Task, newStatus: TaskStatus): void
  (e: 'reorderTasks', status: TaskStatus, orderedTasks: Task[]): void
}>()

// Writable computed agar VueDraggable bisa bekerja dengan v-model
// tanpa memutasi props secara langsung (tetap mengikuti pola Props Down, Events Up)
const draggableTasks = computed<Task[]>({
  get: () => props.tasks,
  set: (newList) => {
    emit('reorderTasks', props.status, newList)
  },
})

const badgeColor = computed(() => {
  switch (props.status) {
    case 'todo':
      return {
        pill: 'bg-zinc-100 text-zinc-700 border-zinc-200',
        dot: 'bg-zinc-400',
      }
    case 'doing':
      return {
        pill: 'bg-coral-50 text-coral-600 border-coral-200',
        dot: 'bg-coral-500',
      }
    case 'done':
      return {
        pill: 'bg-emerald-50 text-emerald-600 border-emerald-200',
        dot: 'bg-emerald-500',
      }
    default:
      return {
        pill: 'bg-zinc-100 text-zinc-700 border-zinc-200',
        dot: 'bg-zinc-400',
      }
  }
})
</script>

<template>
  <div class="flex flex-col bg-zinc-50/70 rounded-2xl border border-border-subtle p-3.5 min-h-125">
    <div class="flex items-center justify-between pb-3 mb-3 border-b border-zinc-200/60">
      <div class="flex items-center gap-2">
        <span :class="['w-2 h-2 rounded-full', badgeColor.dot]"></span>
        <h3 class="font-extrabold text-sm tracking-tight text-text-primary">
          {{ title }}
        </h3>
        <span
          :class="[
            'px-2 py-0.5 rounded-full text-[11px] font-bold border',
            badgeColor.pill,
          ]"
        >
          {{ tasks.length }}
        </span>
      </div>

      <button
        type="button"
        @click="emit('addTask', status)"
        title="Tambah task ke kolom ini"
        class="p-1 rounded-lg text-text-muted hover:text-coral-600 hover:bg-surface transition-colors cursor-pointer"
      >
        <Plus class="w-4 h-4" />
      </button>
    </div>

    <div class="flex-1 flex flex-col relative">
      <VueDraggable
        v-model="draggableTasks"
        group="kanban-tasks"
        :animation="150"
        ghost-class="opacity-40"
        drag-class="shadow-lg"
        class="flex-1 flex flex-col gap-3 min-h-36"
      >
        <TaskCard
          v-for="task in draggableTasks"
          :key="task.id"
          :task="task"
          @edit="emit('editTask', $event)"
          @delete="emit('deleteTask', $event)"
          @move="(taskItem, newStatus) => emit('moveTask', taskItem, newStatus)"
        />
      </VueDraggable>

      <div
        v-if="tasks.length === 0"
        class="pointer-events-none absolute inset-0 border-2 border-dashed border-zinc-200 rounded-xl flex flex-col items-center justify-center p-6 text-center text-text-muted select-none min-h-36"
      >
        <p class="text-xs font-medium">Belum ada task</p>
        <button
          type="button"
          @click="emit('addTask', status)"
          class="pointer-events-auto mt-2 text-xs font-semibold text-coral-500 hover:text-coral-600 inline-flex items-center gap-1 cursor-pointer"
        >
          <Plus class="w-3.5 h-3.5" /> Tambah Task
        </button>
      </div>
    </div>
  </div>
</template>
