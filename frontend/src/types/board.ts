export interface Board {
  id: string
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

