import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'
import type {
  Task,
  CreateTaskPayload,
  UpdateTaskPayload,
  UpdateTaskStatusPayload,
  TaskResponse,
  TaskListResponse,
} from '@/types/task'

export const useTaskStore = defineStore('task', () => {
  // STATE (Daftar task pada board yang sedang dibuka)
  const tasks = ref<Task[]>([])
  const loading = ref(false)

  // GETTERS (Filter task berdasarkan kolom status)
  const todoTasks = computed(() => tasks.value.filter((t) => t.status === 'todo'))
  const doingTasks = computed(() => tasks.value.filter((t) => t.status === 'doing'))
  const doneTasks = computed(() => tasks.value.filter((t) => t.status === 'done'))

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
    deleteTask,
  }
})

