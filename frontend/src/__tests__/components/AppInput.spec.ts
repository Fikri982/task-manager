import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppInput from '@/components/ui/AppInput.vue'

describe('AppInput Component', () => {
  it('renders label correctly', () => {
    const wrapper = mount(AppInput, {
      props: {
        label: 'Email Pengguna',
      },
    })
    expect(wrapper.find('label').text()).toContain('Email Pengguna')
  })

  it('updates v-model value when user types', async () => {
    const wrapper = mount(AppInput, {
      props: {
        modelValue: '',
        'onUpdate:modelValue': (e: string) => wrapper.setProps({ modelValue: e }),
      },
    })

    const input = wrapper.find('input')
    await input.setValue('test@example.com')

    expect(wrapper.props('modelValue')).toBe('test@example.com')
  })

  it('displays error message and applies red border when errorMessage is passed', () => {
    const wrapper = mount(AppInput, {
      props: {
        errorMessage: 'Email wajib diisi.',
      },
    })

    expect(wrapper.text()).toContain('Email wajib diisi.')
    expect(wrapper.find('input').classes()).toContain('border-danger-500')
  })

  it('does not display error message when errorMessage is omitted', () => {
    const wrapper = mount(AppInput)
    expect(wrapper.find('p').exists()).toBe(false)
    expect(wrapper.find('input').classes()).toContain('border-border-subtle')
  })
})

