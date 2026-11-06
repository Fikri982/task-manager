import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useToastStore } from '@/stores/toast'

describe('Toast Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.useFakeTimers()
  })

  it('adds toast to state with success helper', () => {
    const toast = useToastStore()
    expect(toast.toasts).toHaveLength(0)

    toast.success('Berhasil menyimpan data')
    expect(toast.toasts).toHaveLength(1)
    expect(toast.toasts[0]?.message).toBe('Berhasil menyimpan data')
    expect(toast.toasts[0]?.type).toBe('success')
  })

  it('dismisses toast by id', () => {
    const toast = useToastStore()
    const id = toast.info('Info notifikasi')
    expect(toast.toasts).toHaveLength(1)

    toast.dismiss(id)
    expect(toast.toasts).toHaveLength(0)
  })

  it('auto-dismisses toast after duration', () => {
    const toast = useToastStore()
    toast.error('Terjadi kesalahan', 2000)
    expect(toast.toasts).toHaveLength(1)

    // Advance timer by 2 seconds
    vi.advanceTimersByTime(2000)
    expect(toast.toasts).toHaveLength(0)
  })
})
