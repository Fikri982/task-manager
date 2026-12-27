import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'
import type {
  Task,
  TaskStatus,
  CreateTaskPayload,
  UpdateTaskPayload,
  UpdateTaskStatusPayload,
  TaskResponse,
  TaskListResponse,
} from '@/types/task'

function sortByPosition(items: Task[]): Task[] {
  return [...items].sort((a, b) => {
    if (a.position !== b.position) {
      return a.position - b.position
    }
    return a.created_at.localeCompare(b.created_at)
  })
}

export const useTaskStore = defineStore('task', () => {
  // STATE (Daftar task pada board yang sedang dibuka)
  const tasks = ref<Task[]>([])
  const loading = ref(false)

  // GETTERS (Filter task berdasarkan kolom status, terurut berdasarkan position)
  const todoTasks = computed(() => sortByPosition(tasks.value.filter((t) => t.status === 'todo')))
  const doingTasks = computed(() => sortByPosition(tasks.value.filter((t) => t.status === 'doing')))
  const doneTasks = computed(() => sortByPosition(tasks.value.filter((t) => t.status === 'done')))

  // ACTIONS
  // Mengambil seluruh task di board aktif dari Laravel API
  async function fetchTasks(boardId: string): Promise<void> {
    loading.value = true
    try {
      const response = await api.get<TaskListResponse>(`/boards/${boardId}/tasks`)
      tasks.value = response.data.tasks
    } finally {
      loading.value = false
    }
  }

  // Membuat task baru di board
  async function createTask(boardId: string, payload: CreateTaskPayload): Promise<Task> {
    loading.value = true
    try {
      const response = await api.post<TaskResponse>(`/boards/${boardId}/tasks`, payload)
      const createdTask = response.data.task
      tasks.value.push(createdTask)
      return createdTask
    } finally {
      loading.value = false
    }
  }

  // Mengubah judul dan deskripsi task
  async function updateTask(taskId: string, payload: UpdateTaskPayload): Promise<Task> {
    loading.value = true
    try {
      const response = await api.put<TaskResponse>(`/tasks/${taskId}`, payload)
      const updated = response.data.task

      const index = tasks.value.findIndex((t) => t.id === taskId)
      if (index !== -1) {
        tasks.value[index] = updated
      }

      return updated
    } finally {
      loading.value = false
    }
  }

  // Mengubah status task (perpindahan kolom kanban: todo -> doing -> done)
  // Dilengkapi pola Optimistic UI (state langsung update seketika di layar, lalu sinkron ke server)
  async function updateTaskStatus(taskId: string, payload: UpdateTaskStatusPayload): Promise<Task> {
    const task = tasks.value.find((t) => t.id === taskId)
    const previousStatus = task?.status
    const previousPosition = task?.position

    // Optimistic Update: Langsung ubah di state lokal
    if (task) {
      task.status = payload.status
      if (payload.position !== undefined) {
        task.position = payload.position
      }
    }

    try {
      const response = await api.patch<TaskResponse>(`/tasks/${taskId}/status`, payload)
      const updated = response.data.task

      const index = tasks.value.findIndex((t) => t.id === taskId)
      if (index !== -1) {
        tasks.value[index] = updated
      }

      return updated
    } catch (error) {
      // Rollback status ke semula jika request jaringan gagal
      if (task && previousStatus !== undefined) {
        task.status = previousStatus
        if (previousPosition !== undefined) {
          task.position = previousPosition
        }
      }
      throw error
    }
  }

  // Menyimpan urutan & status baru hasil drag and drop pada satu kolom
  // Hanya mengirim PATCH untuk task yang status atau position-nya benar-benar berubah
  async function reorderTasksInColumn(status: TaskStatus, orderedTasks: Task[]): Promise<void> {
    const previousSnapshot = tasks.value.map((t) => ({
      id: t.id,
      status: t.status,
      position: t.position,
    }))

    const changes: Array<{ id: string; status: TaskStatus; position: number }> = []

    orderedTasks.forEach((item, index) => {
      const target = tasks.value.find((t) => t.id === item.id)
      if (!target) return

      if (target.status !== status || target.position !== index) {
        target.status = status
        target.position = index
        changes.push({ id: target.id, status, position: index })
      }
    })

    if (changes.length === 0) return

    try {
      await Promise.all(
        changes.map((change) =>
          api.patch<TaskResponse>(`/tasks/${change.id}/status`, {
            status: change.status,
            position: change.position,
          }),
        ),
      )
    } catch (error) {
      // Rollback semua perubahan posisi/status jika sinkronisasi ke server gagal
      previousSnapshot.forEach((snap) => {
        const target = tasks.value.find((t) => t.id === snap.id)
        if (target) {
          target.status = snap.status
          target.position = snap.position
        }
      })
      throw error
    }
  }

  // Menghapus task
  async function deleteTask(taskId: string): Promise<void> {
    loading.value = true
    try {
      await api.delete(`/tasks/${taskId}`)
      tasks.value = tasks.value.filter((t) => t.id !== taskId)
    } finally {
      loading.value = false
    }
  }

  return {
    tasks,
    loading,
    todoTasks,
    doingTasks,
    doneTasks,
    fetchTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    reorderTasksInColumn,
    deleteTask,
  }
})

