import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TaskCard from '@/components/task/TaskCard.vue'
import type { Task } from '@/types/task'

describe('TaskCard Component', () => {
  const mockTask: Task = {
    id: 'task-1',
    board_id: 'board-1',
    title: 'Desain Wireframe UI',
    description: 'Rancang tampilan desktop dan mobile di Figma.',
    status: 'todo',
    position: 0,
    created_at: '2026-11-10T10:00:00Z',
  }

  it('renders task title and description correctly', () => {
    const wrapper = mount(TaskCard, {
      props: { task: mockTask },
    })

    expect(wrapper.text()).toContain('Desain Wireframe UI')
    expect(wrapper.text()).toContain('Rancang tampilan desktop dan mobile di Figma.')
  })

  it('emits edit event when edit button is clicked', async () => {
    const wrapper = mount(TaskCard, {
      props: { task: mockTask },
    })

    const editBtn = wrapper.find('button[title="Edit Task"]')
    await editBtn.trigger('click')

    expect(wrapper.emitted('edit')).toBeTruthy()
    expect(wrapper.emitted('edit')?.[0]).toEqual([mockTask])
  })

  it('emits delete event when delete button is clicked', async () => {
    const wrapper = mount(TaskCard, {
      props: { task: mockTask },
    })

    const deleteBtn = wrapper.find('button[title="Hapus Task"]')
    await deleteBtn.trigger('click')

    expect(wrapper.emitted('delete')).toBeTruthy()
    expect(wrapper.emitted('delete')?.[0]).toEqual([mockTask])
  })

  it('emits move event to doing when "Mulai" button is clicked for todo task', async () => {
    const wrapper = mount(TaskCard, {
      props: { task: mockTask },
    })

    const startBtn = wrapper.find('button[title="Mulai kerjakan task ini"]')
    await startBtn.trigger('click')

    expect(wrapper.emitted('move')).toBeTruthy()
    expect(wrapper.emitted('move')?.[0]).toEqual([mockTask, 'doing'])
  })

  it('emits move event to done when task is doing and "Selesai" button is clicked', async () => {
    const doingTask: Task = { ...mockTask, status: 'doing' }
    const wrapper = mount(TaskCard, {
      props: { task: doingTask },
    })

    const doneBtn = wrapper.find('button[title="Tandai selesai"]')
    await doneBtn.trigger('click')

    expect(wrapper.emitted('move')).toBeTruthy()
    expect(wrapper.emitted('move')?.[0]).toEqual([doingTask, 'done'])
  })
})

