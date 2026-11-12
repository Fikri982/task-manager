import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TaskColumn from '@/components/task/TaskColumn.vue'
import type { Task } from '@/types/task'

describe('TaskColumn Component', () => {
  const mockTasks: Task[] = [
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
      status: 'todo',
      position: 1,
      created_at: '2026-11-10T11:00:00Z',
    },
  ]

  it('renders column title and tasks count correctly', () => {
    const wrapper = mount(TaskColumn, {
      props: {
        title: 'To Do',
        status: 'todo',
        tasks: mockTasks,
      },
    })

    expect(wrapper.text()).toContain('To Do')
    expect(wrapper.text()).toContain('2')
    expect(wrapper.text()).toContain('Task 1')
    expect(wrapper.text()).toContain('Task 2')
  })

  it('renders empty state when tasks list is empty', () => {
    const wrapper = mount(TaskColumn, {
      props: {
        title: 'In Progress',
        status: 'doing',
        tasks: [],
      },
    })

    expect(wrapper.text()).toContain('Belum ada task')
  })

  it('emits addTask event when add task button in header is clicked', async () => {
    const wrapper = mount(TaskColumn, {
      props: {
        title: 'To Do',
        status: 'todo',
        tasks: mockTasks,
      },
    })

    const addBtn = wrapper.find('button[title="Tambah task ke kolom ini"]')
    await addBtn.trigger('click')

    expect(wrapper.emitted('addTask')).toBeTruthy()
    expect(wrapper.emitted('addTask')?.[0]).toEqual(['todo'])
  })
})

