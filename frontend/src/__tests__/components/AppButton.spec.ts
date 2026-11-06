import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppButton from '@/components/ui/AppButton.vue'

describe('AppButton Component', () => {
  it('renders slot text properly', () => {
    const wrapper = mount(AppButton, {
      slots: {
        default: 'Masuk Akun',
      },
    })
    expect(wrapper.text()).toContain('Masuk Akun')
  })

  it('applies primary variant classes by default', () => {
    const wrapper = mount(AppButton)
    expect(wrapper.classes()).toContain('bg-coral-500')
  })

  it('applies secondary variant classes when variant="secondary"', () => {
    const wrapper = mount(AppButton, {
      props: {
        variant: 'secondary',
      },
    })
    expect(wrapper.classes()).toContain('bg-ink')
  })

  it('shows loading spinner and disables button when loading=true', () => {
    const wrapper = mount(AppButton, {
      props: {
        loading: true,
      },
    })
    // SVG spinner should be present
    expect(wrapper.find('svg').exists()).toBe(true)
    // Button element should be disabled
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('is disabled when disabled=true', () => {
    const wrapper = mount(AppButton, {
      props: {
        disabled: true,
      },
    })
    expect(wrapper.attributes('disabled')).toBeDefined()
  })
})

