<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import type { Task, TaskStatus } from '@/types/task'

interface Props {
  task?: Task | null
  initialStatus?: TaskStatus
  isSubmitting?: boolean
  errorMessage?: string
}

const props = withDefaults(defineProps<Props>(), {
  task: null,
  initialStatus: 'todo',
  isSubmitting: false,
  errorMessage: '',
})

const emit = defineEmits<{
  (e: 'submit', payload: { title: string; description: string; status: TaskStatus }): void
}>()

const isOpen = defineModel<boolean>({ default: false })

const title = ref('')
const description = ref('')
const status = ref<TaskStatus>('todo')
const localError = ref('')

const isEditMode = computed(() => !!props.task)
const modalTitle = computed(() => (isEditMode.value ? 'Edit Task' : 'Tambah Task Baru'))

watch(
  () => [isOpen.value, props.task, props.initialStatus],
  ([open]) => {
    if (open) {
      localError.value = ''
      if (props.task) {
        title.value = props.task.title
        description.value = props.task.description || ''
        status.value = props.task.status
      } else {
        title.value = ''
        description.value = ''
        status.value = props.initialStatus || 'todo'
      }
    }
  },
  { immediate: true }
)

function handleSubmit() {
  if (!title.value.trim()) {
    localError.value = 'Judul task tidak boleh kosong.'
    return
  }

  localError.value = ''
  emit('submit', {
    title: title.value.trim(),
    description: description.value.trim(),
    status: status.value,
  })
}
</script>

<template>
  <AppModal v-model="isOpen" :title="modalTitle">
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div
        v-if="errorMessage || localError"
        class="p-3 rounded-xl bg-danger-50 border border-danger-200 text-danger-600 text-xs font-medium"
      >
        {{ localError || errorMessage }}
      </div>

      <AppInput
        v-model="title"
        label="Judul Task"
        placeholder="Misal: Buat dokumentasi API"
        :disabled="isSubmitting"
        required
      />

      <div class="space-y-1.5">
        <label for="task-description" class="block text-xs font-semibold text-text-primary">
          Deskripsi (Opsional)
        </label>
        <textarea
          id="task-description"
          v-model="description"
          rows="3"
          placeholder="Jelaskan detail pekerjaan task ini..."
          :disabled="isSubmitting"
          class="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-surface text-sm text-text-primary placeholder:text-text-subtle transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-coral-500/20 focus:border-coral-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-50 resize-none"
        ></textarea>
      </div>

      <div class="space-y-1.5">
        <label class="block text-xs font-semibold text-text-primary">
          Kolom Status
        </label>
        <div class="grid grid-cols-3 gap-2">
          <button
            type="button"
            @click="status = 'todo'"
            :disabled="isSubmitting"
            :class="[
              'py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center',
              status === 'todo'
                ? 'bg-zinc-100 text-zinc-800 border-zinc-400 ring-1 ring-zinc-400'
                : 'bg-surface text-text-muted border-border-subtle hover:border-zinc-300',
            ]"
          >
            To Do
          </button>

          <button
            type="button"
            @click="status = 'doing'"
            :disabled="isSubmitting"
            :class="[
              'py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center',
              status === 'doing'
                ? 'bg-coral-50 text-coral-600 border-coral-500 ring-1 ring-coral-500'
                : 'bg-surface text-text-muted border-border-subtle hover:border-zinc-300',
            ]"
          >
            Doing
          </button>

          <button
            type="button"
            @click="status = 'done'"
            :disabled="isSubmitting"
            :class="[
              'py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center',
              status === 'done'
                ? 'bg-emerald-50 text-emerald-600 border-emerald-500 ring-1 ring-emerald-500'
                : 'bg-surface text-text-muted border-border-subtle hover:border-zinc-300',
            ]"
          >
            Done
          </button>
        </div>
      </div>

      <div class="flex items-center justify-end gap-3 pt-4 border-t border-border-subtle">
        <AppButton
          type="button"
          variant="outline"
          @click="isOpen = false"
          :disabled="isSubmitting"
        >
          Batal
        </AppButton>
        <AppButton
          type="submit"
          variant="primary"
          :loading="isSubmitting"
        >
          {{ isEditMode ? 'Simpan Perubahan' : 'Buat Task' }}
        </AppButton>
      </div>
    </form>
  </AppModal>
</template>

