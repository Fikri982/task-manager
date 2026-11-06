import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'
import type { Board, BoardPayload, BoardResponse, BoardListResponse } from '@/types/board'

export const useBoardStore = defineStore('board', () => {
  // STATE (Data Global Board)
  const boards = ref<Board[]>([])
  const currentBoard = ref<Board | null>(null)
  const loading = ref(false)

  // ACTIONS
  // Mengambil semua board milik user yang sedang login dari Laravel API
  async function fetchBoards(): Promise<void> {
    loading.value = true
    try {
      const response = await api.get<BoardListResponse>('/boards')
      boards.value = response.data.boards
    } finally {
      loading.value = false
    }
  }

  // Mengambil detail satu board berdasarkan ID
  async function fetchBoard(id: number | string): Promise<Board> {
    loading.value = true
    try {
      const response = await api.get<BoardResponse>(`/boards/${id}`)
      currentBoard.value = response.data.board
      return response.data.board
    } finally {
      loading.value = false
    }
  }

  // Membuat board baru dan menambahkannya ke urutan teratas state
  async function createBoard(payload: BoardPayload): Promise<Board> {
    loading.value = true
    try {
      const response = await api.post<BoardResponse>('/boards', payload)
      // Tambahkan ke array state lokal agar UI langsung update seketika
      boards.value.unshift(response.data.board)
      return response.data.board
    } finally {
      loading.value = false
    }
  }

  // Mengupdate judul board di server dan di state lokal
  async function updateBoard(id: number, payload: BoardPayload): Promise<Board> {
    loading.value = true
    try {
      const response = await api.put<BoardResponse>(`/boards/${id}`, payload)
      const updated = response.data.board

      // Perbarui objek di array boards lokal
      const index = boards.value.findIndex((b) => b.id === id)
      if (index !== -1) {
        boards.value[index] = updated
      }

      if (currentBoard.value?.id === id) {
        currentBoard.value = updated
      }

      return updated
    } finally {
      loading.value = false
    }
  }

  // Menghapus board di server dan mencopotnya dari state lokal
  async function deleteBoard(id: number): Promise<void> {
    loading.value = true
    try {
      await api.delete(`/boards/${id}`)
      // Hapus dari array state lokal
      boards.value = boards.value.filter((b) => b.id !== id)
      if (currentBoard.value?.id === id) {
        currentBoard.value = null
      }
    } finally {
      loading.value = false
    }
  }

  return {
    boards,
    currentBoard,
    loading,
    fetchBoards,
    fetchBoard,
    createBoard,
    updateBoard,
    deleteBoard,
  }
})

