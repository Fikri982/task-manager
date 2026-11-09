import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import BoardCard from '@/components/board/BoardCard.vue'
import type { Board } from '@/types/board'

// Mock vue-router
const pushMock = vi.fn<(to: string) => void>()
vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}))

describe('BoardCard Component', () => {
  const mockBoard: Board = {
    id: '01jb8z7x6q9w0m4y3k2p1a8v71',
    user_id: 1,
    title: 'Project Website Redesign',
    created_at: '2026-11-06T10:00:00Z',
  }

  it('renders board title and formatted date', () => {
    const wrapper = mount(BoardCard, {
      props: {
        board: mockBoard,
      },
    })

    expect(wrapper.text()).toContain('Project Website Redesign')
    expect(wrapper.text()).toContain('2026')
  })

  it('navigates to board detail when card is clicked', async () => {
    pushMock.mockClear()
    const wrapper = mount(BoardCard, {
      props: {
        board: mockBoard,
      },
    })

    await wrapper.trigger('click')

    expect(pushMock).toHaveBeenCalledWith('/boards/01jb8z7x6q9w0m4y3k2p1a8v71')
  })

  it('emits edit event and stops event propagation when edit button is clicked', async () => {
    pushMock.mockClear()
    const wrapper = mount(BoardCard, {
      props: {
        board: mockBoard,
      },
    })

    const editBtn = wrapper.find('button[title="Edit Judul Board"]')
    await editBtn.trigger('click')

    // Harus menembakkan emit edit
    expect(wrapper.emitted('edit')).toBeTruthy()
    expect(wrapper.emitted('edit')?.[0]).toEqual([mockBoard])

    // Navigasi kartu TIDAK BOLEH terpanggil karena ada .stop
    expect(pushMock).not.toHaveBeenCalled()
  })

  it('emits delete event and stops event propagation when delete button is clicked', async () => {
    pushMock.mockClear()
    const wrapper = mount(BoardCard, {
      props: {
        board: mockBoard,
      },
    })

    const deleteBtn = wrapper.find('button[title="Hapus Board"]')
    await deleteBtn.trigger('click')

    expect(wrapper.emitted('delete')).toBeTruthy()
    expect(wrapper.emitted('delete')?.[0]).toEqual([mockBoard])

    // Navigasi kartu TIDAK BOLEH terpanggil karena ada .stop
    expect(pushMock).not.toHaveBeenCalled()
  })
})

