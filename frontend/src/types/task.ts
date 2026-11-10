export type TaskStatus = 'todo' | 'doing' | 'done'

export interface Task {
  id: string
  board_id: string
  title: string
  description: string | null
  status: TaskStatus
  position: number
  created_at: string
  updated_at?: string
}

export interface CreateTaskPayload {
  title: string
  description?: string | null
  status?: TaskStatus
  position?: number
}

export interface UpdateTaskPayload {
  title: string
  description?: string | null
}

export interface UpdateTaskStatusPayload {
  status: TaskStatus
  position?: number
}

export interface TaskResponse {
  message?: string
  task: Task
}

export interface TaskListResponse {
  tasks: Task[]
}

