<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  label?: string
  id?: string
  type?: string
  placeholder?: string
  errorMessage?: string
  required?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  required: false,
  disabled: false,
})

// Two-way binding modern Vue 3.4+
// Mirip value + onChange di React, tapi otomatis sinkron dengan v-model!
const model = defineModel<string>({ default: '' })

// Generate ID unik jika id tidak dipassing
const inputId = computed(() => props.id || (props.label ? props.label.toLowerCase().replace(/\s+/g, '-') : undefined))
</script>

<template>
  <div class="w-full space-y-1.5">
    <label
      v-if="label"
      :for="inputId"
      class="block text-xs font-semibold text-text-primary"
    >
      {{ label }}
      <span v-if="required" class="text-danger-600">*</span>
    </label>

    <input
      :id="inputId"
      v-model="model"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :class="[
        'w-full px-3.5 py-2.5 rounded-xl border bg-surface text-sm text-text-primary placeholder:text-text-subtle transition-all duration-150',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-50',
        errorMessage
          ? 'border-danger-500 focus:outline-none focus:ring-2 focus:ring-danger-500/20'
          : 'border-border-subtle focus:outline-none focus:ring-2 focus:ring-coral-500/20 focus:border-coral-500'
      ]"
    />

    <p v-if="errorMessage" class="text-xs font-medium text-danger-600">
      {{ errorMessage }}
    </p>
  </div>
</template>

