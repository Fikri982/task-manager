import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useBoardStore } from '@/stores/board'
import api from '@/services/api'
import type { Board } from '@/types/board'

vi.mock('@/services/api', () => ({
  default: {
    get: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
    post: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
    put: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
    delete: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
  },
}))

describe('Board Store (Pinia)', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('starts with empty boards array', () => {
    const boardStore = useBoardStore()
    expect(boardStore.boards).toEqual([])
    expect(boardStore.currentBoard).toBeNull()
  })

  it('fetches boards and populates state', async () => {
    const mockBoards: Board[] = [
      { id: '01jb8z7x6q9w0m4y3k2p1a8v71', user_id: 1, title: 'Board Satu', created_at: '2026-11-06T10:00:00Z' },
      { id: '01jb8z7x6q9w0m4y3k2p1a8v72', user_id: 1, title: 'Board Dua', created_at: '2026-11-06T11:00:00Z' },
    ]

    vi.mocked(api.get).mockResolvedValueOnce({ data: { boards: mockBoards } })

    const boardStore = useBoardStore()
    await boardStore.fetchBoards()

    expect(boardStore.boards).toEqual(mockBoards)
    expect(boardStore.boards.length).toBe(2)
  })

  it('creates board and prepends to the boards array', async () => {
    const initialBoard: Board = { id: '01jb8z7x6q9w0m4y3k2p1a8v71', user_id: 1, title: 'Board Awal', created_at: '2026-11-06T10:00:00Z' }
    const newBoard: Board = { id: '01jb8z7x6q9w0m4y3k2p1a8v72', user_id: 1, title: 'Board Baru', created_at: '2026-11-06T12:00:00Z' }

    vi.mocked(api.post).mockResolvedValueOnce({ data: { board: newBoard } })

    const boardStore = useBoardStore()
    boardStore.boards = [initialBoard]

    const result = await boardStore.createBoard({ title: 'Board Baru' })

    expect(result).toEqual(newBoard)
    expect(boardStore.boards[0]).toEqual(newBoard)
    expect(boardStore.boards.length).toBe(2)
  })

  it('updates board title in state', async () => {
    const board: Board = { id: '01jb8z7x6q9w0m4y3k2p1a8v71', user_id: 1, title: 'Judul Lama', created_at: '2026-11-06T10:00:00Z' }
    const updatedBoard: Board = { ...board, title: 'Judul Baru' }

    vi.mocked(api.put).mockResolvedValueOnce({ data: { board: updatedBoard } })

    const boardStore = useBoardStore()
    boardStore.boards = [board]

    await boardStore.updateBoard('01jb8z7x6q9w0m4y3k2p1a8v71', { title: 'Judul Baru' })

    expect(boardStore.boards[0]?.title).toBe('Judul Baru')
  })

  it('deletes board and removes it from state', async () => {
    const board1: Board = { id: '01jb8z7x6q9w0m4y3k2p1a8v71', user_id: 1, title: 'Board 1', created_at: '2026-11-06T10:00:00Z' }
    const board2: Board = { id: '01jb8z7x6q9w0m4y3k2p1a8v72', user_id: 1, title: 'Board 2', created_at: '2026-11-06T11:00:00Z' }

    vi.mocked(api.delete).mockResolvedValueOnce({ data: { message: 'Deleted' } })

    const boardStore = useBoardStore()
    boardStore.boards = [board1, board2]

    await boardStore.deleteBoard('01jb8z7x6q9w0m4y3k2p1a8v71')

    expect(boardStore.boards.length).toBe(1)
    expect(boardStore.boards.find((b) => b.id === '01jb8z7x6q9w0m4y3k2p1a8v71')).toBeUndefined()
  })
})

