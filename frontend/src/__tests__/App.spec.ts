import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppButton from '@/components/ui/AppButton.vue'

describe('AppButton', () => {
  it('renders slot text properly', () => {
    const wrapper = mount(AppButton, {
      slots: {
        default: 'Klik Saya',
      },
    })
    expect(wrapper.text()).toContain('Klik Saya')
  })
})
