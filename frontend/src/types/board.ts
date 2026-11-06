export interface Board {
  id: number
  user_id: number
  title: string
  created_at: string
  updated_at?: string
}

export interface BoardPayload {
  title: string
}

export interface BoardResponse {
  message?: string
  board: Board
}

export interface BoardListResponse {
  boards: Board[]
}

