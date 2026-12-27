import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useTaskStore } from '@/stores/task'
import api from '@/services/api'
import type { Task } from '@/types/task'

vi.mock('@/services/api', () => ({
  default: {
    get: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
    post: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
    put: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
    patch: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
    delete: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
  },
}))

describe('Task Store (Pinia)', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('starts with empty tasks array and empty getters', () => {
    const taskStore = useTaskStore()
    expect(taskStore.tasks).toEqual([])
    expect(taskStore.todoTasks).toEqual([])
    expect(taskStore.doingTasks).toEqual([])
    expect(taskStore.doneTasks).toEqual([])
  })

  it('filters tasks correctly via getters (todoTasks, doingTasks, doneTasks)', () => {
    const taskStore = useTaskStore()
    taskStore.tasks = [
      {
        id: 'task-1',
        board_id: 'board-1',
        title: 'Task 1',
        description: null,
        status: 'todo',
        position: 0,
        created_at: '2026-11-10T10:00:00Z',
      },
      {
        id: 'task-2',
        board_id: 'board-1',
        title: 'Task 2',
        description: null,
        status: 'doing',
        position: 1,
        created_at: '2026-11-10T10:00:00Z',
      },
      {
        id: 'task-3',
        board_id: 'board-1',
        title: 'Task 3',
        description: null,
        status: 'done',
        position: 2,
        created_at: '2026-11-10T10:00:00Z',
      },
    ]

    expect(taskStore.todoTasks.map((t) => t.id)).toEqual(['task-1'])
    expect(taskStore.doingTasks.map((t) => t.id)).toEqual(['task-2'])
    expect(taskStore.doneTasks.map((t) => t.id)).toEqual(['task-3'])
  })

  it('fetches tasks and updates state', async () => {
    const mockTasks: Task[] = [
      {
        id: 'task-1',
        board_id: 'board-1',
        title: 'Task A',
        description: 'Detail A',
        status: 'todo',
        position: 0,
        created_at: '2026-11-10T10:00:00Z',
      },
    ]

    vi.mocked(api.get).mockResolvedValueOnce({ data: { tasks: mockTasks } })

    const taskStore = useTaskStore()
    await taskStore.fetchTasks('board-1')

    expect(api.get).toHaveBeenCalledWith('/boards/board-1/tasks')
    expect(taskStore.tasks).toEqual(mockTasks)
  })

  it('creates task and appends to tasks array', async () => {
    const newTask: Task = {
      id: 'task-new',
      board_id: 'board-1',
      title: 'Task Baru',
      description: null,
      status: 'todo',
      position: 0,
      created_at: '2026-11-10T11:00:00Z',
    }

    vi.mocked(api.post).mockResolvedValueOnce({ data: { task: newTask } })

    const taskStore = useTaskStore()
    const result = await taskStore.createTask('board-1', { title: 'Task Baru' })

    expect(api.post).toHaveBeenCalledWith('/boards/board-1/tasks', { title: 'Task Baru' })
    expect(result).toEqual(newTask)
    expect(taskStore.tasks).toContainEqual(newTask)
  })

  it('updates task title and description in state', async () => {
    const existingTask: Task = {
      id: 'task-1',
      board_id: 'board-1',
      title: 'Judul Lama',
      description: 'Deskripsi Lama',
      status: 'todo',
      position: 0,
      created_at: '2026-11-10T10:00:00Z',
    }

    const updatedTask: Task = {
      ...existingTask,
      title: 'Judul Baru',
      description: 'Deskripsi Baru',
    }

    vi.mocked(api.put).mockResolvedValueOnce({ data: { task: updatedTask } })

    const taskStore = useTaskStore()
    taskStore.tasks = [existingTask]

    await taskStore.updateTask('task-1', { title: 'Judul Baru', description: 'Deskripsi Baru' })

    expect(api.put).toHaveBeenCalledWith('/tasks/task-1', {
      title: 'Judul Baru',
      description: 'Deskripsi Baru',
    })
    expect(taskStore.tasks[0]?.title).toBe('Judul Baru')
    expect(taskStore.tasks[0]?.description).toBe('Deskripsi Baru')
  })

  it('updates task status optimistically and syncs with API', async () => {
    const existingTask: Task = {
      id: 'task-1',
      board_id: 'board-1',
      title: 'Task Alpha',
      description: null,
      status: 'todo',
      position: 0,
      created_at: '2026-11-10T10:00:00Z',
    }

    const updatedTask: Task = {
      ...existingTask,
      status: 'doing',
      position: 2,
    }

    vi.mocked(api.patch).mockResolvedValueOnce({ data: { task: updatedTask } })

    const taskStore = useTaskStore()
    taskStore.tasks = [existingTask]

    await taskStore.updateTaskStatus('task-1', { status: 'doing', position: 2 })

    expect(api.patch).toHaveBeenCalledWith('/tasks/task-1/status', {
      status: 'doing',
      position: 2,
    })
    expect(taskStore.tasks[0]?.status).toBe('doing')
    expect(taskStore.tasks[0]?.position).toBe(2)
  })

  it('rollbacks status if updating task status fails', async () => {
    const existingTask: Task = {
      id: 'task-1',
      board_id: 'board-1',
      title: 'Task Alpha',
      description: null,
      status: 'todo',
      position: 0,
      created_at: '2026-11-10T10:00:00Z',
    }

    vi.mocked(api.patch).mockRejectedValueOnce(new Error('Network error'))

    const taskStore = useTaskStore()
    taskStore.tasks = [existingTask]

    await expect(
      taskStore.updateTaskStatus('task-1', { status: 'done' })
    ).rejects.toThrow('Network error')

    // Harus kembali ke 'todo' karena rollback
    expect(taskStore.tasks[0]?.status).toBe('todo')
  })

  it('sorts getter tasks by position ascending', () => {
    const taskStore = useTaskStore()
    taskStore.tasks = [
      {
        id: 'task-2',
        board_id: 'board-1',
        title: 'Kedua',
        description: null,
        status: 'todo',
        position: 2,
        created_at: '2026-11-10T10:00:00Z',
      },
      {
        id: 'task-0',
        board_id: 'board-1',
        title: 'Pertama',
        description: null,
        status: 'todo',
        position: 0,
        created_at: '2026-11-10T11:00:00Z',
      },
      {
        id: 'task-1',
        board_id: 'board-1',
        title: 'Tengah',
        description: null,
        status: 'todo',
        position: 1,
        created_at: '2026-11-10T10:30:00Z',
      },
    ]

    expect(taskStore.todoTasks.map((t) => t.id)).toEqual(['task-0', 'task-1', 'task-2'])
  })

  it('reorders tasks in column and patches only changed tasks', async () => {
    const task1: Task = {
      id: 'task-1',
      board_id: 'board-1',
      title: 'Task 1',
      description: null,
      status: 'todo',
      position: 0,
      created_at: '2026-11-10T10:00:00Z',
    }
    const task2: Task = {
      id: 'task-2',
      board_id: 'board-1',
      title: 'Task 2',
      description: null,
      status: 'doing',
      position: 0,
      created_at: '2026-11-10T11:00:00Z',
    }

    vi.mocked(api.patch).mockResolvedValue({ data: { task: task1 } })

    const taskStore = useTaskStore()
    taskStore.tasks = [task1, task2]

    // task-1 dipindahkan dari todo ke atas kolom doing (sebelum task-2)
    await taskStore.reorderTasksInColumn('doing', [task1, task2])

    expect(api.patch).toHaveBeenCalledTimes(2)
    expect(api.patch).toHaveBeenCalledWith('/tasks/task-1/status', {
      status: 'doing',
      position: 0,
    })
    expect(api.patch).toHaveBeenCalledWith('/tasks/task-2/status', {
      status: 'doing',
      position: 1,
    })
    expect(taskStore.doingTasks.map((t) => t.id)).toEqual(['task-1', 'task-2'])
  })

  it('rollbacks reorderTasksInColumn when API fails', async () => {
    const task1: Task = {
      id: 'task-1',
      board_id: 'board-1',
      title: 'Task 1',
      description: null,
      status: 'todo',
      position: 0,
      created_at: '2026-11-10T10:00:00Z',
    }
    const task2: Task = {
      id: 'task-2',
      board_id: 'board-1',
      title: 'Task 2',
      description: null,
      status: 'doing',
      position: 0,
      created_at: '2026-11-10T11:00:00Z',
    }

    vi.mocked(api.patch).mockRejectedValueOnce(new Error('Network error'))

    const taskStore = useTaskStore()
    taskStore.tasks = [task1, task2]

    await expect(taskStore.reorderTasksInColumn('doing', [task1, task2])).rejects.toThrow(
      'Network error',
    )

    expect(taskStore.tasks.find((t) => t.id === 'task-1')?.status).toBe('todo')
    expect(taskStore.tasks.find((t) => t.id === 'task-1')?.position).toBe(0)
    expect(taskStore.tasks.find((t) => t.id === 'task-2')?.status).toBe('doing')
    expect(taskStore.tasks.find((t) => t.id === 'task-2')?.position).toBe(0)
  })

  it('deletes task from state', async () => {
    const task1: Task = {
      id: 'task-1',
      board_id: 'board-1',
      title: 'Task 1',
      description: null,
      status: 'todo',
      position: 0,
      created_at: '2026-11-10T10:00:00Z',
    }
    const task2: Task = {
      id: 'task-2',
      board_id: 'board-1',
      title: 'Task 2',
      description: null,
      status: 'doing',
      position: 1,
      created_at: '2026-11-10T10:00:00Z',
    }

    vi.mocked(api.delete).mockResolvedValueOnce({ data: { message: 'Deleted' } })

    const taskStore = useTaskStore()
    taskStore.tasks = [task1, task2]

    await taskStore.deleteTask('task-1')

    expect(api.delete).toHaveBeenCalledWith('/tasks/task-1')
    expect(taskStore.tasks.length).toBe(1)
    expect(taskStore.tasks.find((t) => t.id === 'task-1')).toBeUndefined()
  })
})

