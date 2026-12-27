<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBoardStore } from '@/stores/board'
import { useTaskStore } from '@/stores/task'
import { useToastStore } from '@/stores/toast'
import TaskColumn from '@/components/task/TaskColumn.vue'
import TaskModal from '@/components/task/TaskModal.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { ArrowLeft, Kanban, Plus, AlertTriangle } from '@lucide/vue'
import { getApiErrorMessage } from '@/services/api'
import type { Task, TaskStatus } from '@/types/task'

const route = useRoute()
const router = useRouter()
const boardStore = useBoardStore()
const taskStore = useTaskStore()
const toast = useToastStore()

const boardId = route.params.id as string
const notFound = ref(false)
const pageLoading = ref(true)

// Modal State
const isTaskModalOpen = ref(false)
const isDeleteModalOpen = ref(false)
const selectedTask = ref<Task | null>(null)
const targetInitialStatus = ref<TaskStatus>('todo')
const formError = ref('')
const isSubmitting = ref(false)

// Ambil data board dan task saat halaman dibuka
onMounted(async () => {
  pageLoading.value = true
  try {
    await Promise.all([
      boardStore.fetchBoard(boardId),
      taskStore.fetchTasks(boardId),
    ])
  } catch {
    notFound.value = true
  } finally {
    pageLoading.value = false
  }
})

// Buka Modal Tambah Task Baru
function openCreateTaskModal(status: TaskStatus = 'todo') {
  selectedTask.value = null
  targetInitialStatus.value = status
  formError.value = ''
  isTaskModalOpen.value = true
}

// Buka Modal Edit Task
function openEditTaskModal(task: Task) {
  selectedTask.value = task
  targetInitialStatus.value = task.status
  formError.value = ''
  isTaskModalOpen.value = true
}

// Buka Modal Konfirmasi Hapus Task
function openDeleteTaskModal(task: Task) {
  selectedTask.value = task
  isDeleteModalOpen.value = true
}

// Submit Simpan Task (Create / Edit)
async function handleSaveTask(payload: { title: string; description: string; status: TaskStatus }) {
  isSubmitting.value = true
  formError.value = ''

  try {
    if (selectedTask.value) {
      // Mode Edit: Update judul & deskripsi
      await taskStore.updateTask(selectedTask.value.id, {
        title: payload.title,
        description: payload.description,
      })

      // Jika statusnya juga diubah di modal form, perbarui statusnya
      if (payload.status !== selectedTask.value.status) {
        await taskStore.updateTaskStatus(selectedTask.value.id, {
          status: payload.status,
        })
      }

      toast.success('Task berhasil diperbarui!')
    } else {
      // Mode Create: Buat task baru
      await taskStore.createTask(boardId, payload)
      toast.success('Task baru berhasil dibuat!')
    }

    isTaskModalOpen.value = false
    selectedTask.value = null
  } catch (err: unknown) {
    formError.value = getApiErrorMessage(err, 'Gagal menyimpan task. Silakan periksa kembali form.')
  } finally {
    isSubmitting.value = false
  }
}

const statusLabels: Record<TaskStatus, string> = {
  todo: 'To Do',
  doing: 'In Progress',
  done: 'Done',
}

// Aksi Cepat Pindah Status Kolom (Optimistic UI)
async function handleMoveTask(task: Task, newStatus: TaskStatus) {
  try {
    await taskStore.updateTaskStatus(task.id, { status: newStatus })
    toast.success(`Task dipindahkan ke ${statusLabels[newStatus]}`)
  } catch (err: unknown) {
    toast.error(getApiErrorMessage(err, 'Gagal memindahkan task. Perubahan dibatalkan.'))
  }
}

// Sinkronisasi hasil drag and drop (antar kolom & reorder posisi)
async function handleReorderTasks(status: TaskStatus, orderedTasks: Task[]) {
  const movedFromAnotherColumn = orderedTasks.some((t) => t.status !== status)

  try {
    await taskStore.reorderTasksInColumn(status, orderedTasks)
    if (movedFromAnotherColumn) {
      toast.success(`Task dipindahkan ke ${statusLabels[status]}`)
    }
  } catch (err: unknown) {
    toast.error(getApiErrorMessage(err, 'Gagal menyimpan urutan task. Perubahan dibatalkan.'))
  }
}

// Eksekusi Hapus Task
async function handleConfirmDelete() {
  if (!selectedTask.value) return

  isSubmitting.value = true

  try {
    await taskStore.deleteTask(selectedTask.value.id)
    isDeleteModalOpen.value = false
    selectedTask.value = null
    toast.success('Task berhasil dihapus!')
  } catch (err: unknown) {
    toast.error(getApiErrorMessage(err, 'Gagal menghapus task. Silakan coba lagi.'))
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-text-primary flex flex-col">
    <header class="border-b border-border-subtle bg-surface sticky top-0 z-20 shadow-2xs">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3.5 min-w-0">
          <AppButton
            variant="outline"
            size="sm"
            @click="router.push('/boards')"
            class="gap-1.5 shrink-0"
          >
            <ArrowLeft class="w-4 h-4" /> Kembali
          </AppButton>

          <div class="h-5 w-px bg-border-subtle hidden sm:block shrink-0"></div>

          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-7 h-7 rounded-lg bg-coral-50 border border-coral-200 text-coral-600 flex items-center justify-center shrink-0">
              <Kanban class="w-4 h-4" />
            </span>
            <div class="min-w-0">
              <h1 class="text-sm sm:text-base font-extrabold text-text-primary truncate">
                {{ boardStore.currentBoard?.title || 'Memuat Board...' }}
              </h1>
            </div>
          </div>
        </div>

        <div v-if="!notFound" class="flex items-center gap-3 shrink-0">
          <span class="text-xs text-text-muted hidden md:inline-block font-medium">
            Total: <strong class="text-text-primary">{{ taskStore.tasks.length }}</strong> task
          </span>

          <AppButton
            variant="primary"
            size="sm"
            @click="openCreateTaskModal('todo')"
            :disabled="pageLoading"
            class="gap-1.5 shadow-xs"
          >
            <Plus class="w-4 h-4" />
            <span class="hidden sm:inline">Tambah Task</span>
          </AppButton>
        </div>
      </div>
    </header>

    <main class="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8">
      <div v-if="notFound" class="text-center py-20 bg-surface rounded-2xl border border-border-subtle p-8 max-w-lg mx-auto space-y-4 shadow-xs">
        <div class="w-12 h-12 rounded-2xl bg-danger-50 border border-danger-200 text-danger-600 flex items-center justify-center mx-auto">
          <AlertTriangle class="w-6 h-6" />
        </div>
        <div class="space-y-1">
          <h2 class="text-lg font-extrabold text-text-primary">Board Tidak Ditemukan</h2>
          <p class="text-xs text-text-muted leading-relaxed">
            Board ini mungkin telah dihapus atau Anda tidak memiliki akses ke board ini.
          </p>
        </div>
        <AppButton variant="primary" size="sm" @click="router.push('/boards')">
          Kembali ke Daftar Board
        </AppButton>
      </div>

      <div v-else-if="pageLoading" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="i in 3"
          :key="i"
          class="bg-zinc-50/70 rounded-2xl border border-border-subtle p-4 min-h-125 flex flex-col gap-3.5 animate-pulse"
        >
          <div class="flex items-center justify-between pb-3 border-b border-zinc-200">
            <div class="h-4 bg-zinc-200 rounded w-24"></div>
            <div class="h-4 bg-zinc-200 rounded w-6"></div>
          </div>
          <div class="h-28 bg-surface border border-zinc-200 rounded-xl"></div>
          <div class="h-24 bg-surface border border-zinc-200 rounded-xl"></div>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <TaskColumn
          title="To Do"
          status="todo"
          :tasks="taskStore.todoTasks"
          @add-task="openCreateTaskModal('todo')"
          @edit-task="openEditTaskModal"
          @delete-task="openDeleteTaskModal"
          @move-task="handleMoveTask"
          @reorder-tasks="handleReorderTasks"
        />

        <TaskColumn
          title="In Progress"
          status="doing"
          :tasks="taskStore.doingTasks"
          @add-task="openCreateTaskModal('doing')"
          @edit-task="openEditTaskModal"
          @delete-task="openDeleteTaskModal"
          @move-task="handleMoveTask"
          @reorder-tasks="handleReorderTasks"
        />

        <TaskColumn
          title="Done"
          status="done"
          :tasks="taskStore.doneTasks"
          @add-task="openCreateTaskModal('done')"
          @edit-task="openEditTaskModal"
          @delete-task="openDeleteTaskModal"
          @move-task="handleMoveTask"
          @reorder-tasks="handleReorderTasks"
        />
      </div>
    </main>

    <TaskModal
      v-model="isTaskModalOpen"
      :task="selectedTask"
      :initial-status="targetInitialStatus"
      :is-submitting="isSubmitting"
      :error-message="formError"
      @submit="handleSaveTask"
    />

    <AppModal v-model="isDeleteModalOpen" title="Hapus Task">
      <div class="space-y-4">
        <div class="flex items-start gap-3 p-3.5 rounded-xl bg-danger-50 border border-danger-200 text-danger-700 text-xs">
          <AlertTriangle class="w-5 h-5 text-danger-600 shrink-0 mt-0.5" />
          <div class="space-y-1">
            <p class="font-bold">Apakah Anda yakin ingin menghapus task ini?</p>
            <p class="text-danger-600 font-normal">
              Task <strong>"{{ selectedTask?.title }}"</strong> akan dihapus permanen.
            </p>
          </div>
        </div>

        <div class="flex items-center justify-end gap-3 pt-3 border-t border-border-subtle">
          <AppButton
            type="button"
            variant="outline"
            @click="isDeleteModalOpen = false"
            :disabled="isSubmitting"
          >
            Batal
          </AppButton>
          <AppButton
            type="button"
            variant="danger"
            :loading="isSubmitting"
            @click="handleConfirmDelete"
          >
            Ya, Hapus Task
          </AppButton>
        </div>
      </div>
    </AppModal>
  </div>
</template>
