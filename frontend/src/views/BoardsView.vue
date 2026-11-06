<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useBoardStore } from '@/stores/board'
import { useToastStore } from '@/stores/toast'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppModal from '@/components/ui/AppModal.vue'
import BoardCard from '@/components/board/BoardCard.vue'
import { Plus, Kanban, AlertTriangle, LogOut } from '@lucide/vue'
import type { Board } from '@/types/board'
import type { AxiosError } from 'axios'

const router = useRouter()
const authStore = useAuthStore()
const boardStore = useBoardStore()
const toast = useToastStore()

// State Modal & Form
const isCreateModalOpen = ref(false)
const isEditModalOpen = ref(false)
const isDeleteModalOpen = ref(false)

const boardTitle = ref('')
const selectedBoard = ref<Board | null>(null)
const formError = ref('')
const isSubmitting = ref(false)

// Ambil data board saat komponen menempel di DOM
onMounted(async () => {
  try {
    await boardStore.fetchBoards()
  } catch {
    toast.error('Gagal memuat daftar board.')
  }
})

// Buka Modal Buat Board
function openCreateModal() {
  boardTitle.value = ''
  formError.value = ''
  isCreateModalOpen.value = true
}

// Submit Buat Board Baru
async function handleCreateBoard() {
  if (!boardTitle.value.trim()) {
    formError.value = 'Judul board tidak boleh kosong.'
    return
  }

  isSubmitting.value = true
  formError.value = ''

  try {
    await boardStore.createBoard({ title: boardTitle.value })
    isCreateModalOpen.value = false
    boardTitle.value = ''
    toast.success('Board baru berhasil dibuat!')
  } catch (err: unknown) {
    const error = err as AxiosError<{ message?: string; errors?: Record<string, string[]> }>
    formError.value = error.response?.data?.errors?.title?.[0] || 'Gagal membuat board.'
  } finally {
    isSubmitting.value = false
  }
}

// Buka Modal Edit Board (Dipanggil dari event @edit di BoardCard)
function openEditModal(board: Board) {
  selectedBoard.value = board
  boardTitle.value = board.title
  formError.value = ''
  isEditModalOpen.value = true
}

// Submit Edit Board
async function handleUpdateBoard() {
  if (!selectedBoard.value) return

  if (!boardTitle.value.trim()) {
    formError.value = 'Judul board tidak boleh kosong.'
    return
  }

  isSubmitting.value = true
  formError.value = ''

  try {
    await boardStore.updateBoard(selectedBoard.value.id, { title: boardTitle.value })
    isEditModalOpen.value = false
    selectedBoard.value = null
    toast.success('Judul board berhasil diperbarui!')
  } catch (err: unknown) {
    const error = err as AxiosError<{ message?: string; errors?: Record<string, string[]> }>
    formError.value = error.response?.data?.errors?.title?.[0] || 'Gagal mengubah board.'
  } finally {
    isSubmitting.value = false
  }
}

// Buka Modal Hapus Board (Dipanggil dari event @delete di BoardCard)
function openDeleteModal(board: Board) {
  selectedBoard.value = board
  isDeleteModalOpen.value = true
}

// Submit Konfirmasi Hapus Board
async function handleConfirmDelete() {
  if (!selectedBoard.value) return

  isSubmitting.value = true

  try {
    await boardStore.deleteBoard(selectedBoard.value.id)
    isDeleteModalOpen.value = false
    selectedBoard.value = null
    toast.success('Board berhasil dihapus!')
  } catch {
    toast.error('Gagal menghapus board. Silakan coba lagi.')
  } finally {
    isSubmitting.value = false
  }
}

// Logout
async function handleLogout() {
  await authStore.logout()
  toast.info('Sampai jumpa kembali!')
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-text-primary">
    <header class="border-b border-border-subtle bg-surface sticky top-0 z-10">
      <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-lg bg-coral-500 text-white font-extrabold flex items-center justify-center text-sm shadow-xs">
            TM
          </span>
          <div>
            <h1 class="font-extrabold text-sm tracking-tight text-text-primary leading-none">Task Manager</h1>
            <span class="text-[10px] text-text-muted font-medium">Kanban Workspace</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="text-right hidden sm:block">
            <p class="text-xs font-semibold text-text-primary">{{ authStore.user?.name || 'Pengguna' }}</p>
            <p class="text-[11px] text-text-muted">{{ authStore.user?.email }}</p>
          </div>
          <AppButton variant="outline" size="sm" @click="handleLogout" class="gap-1.5">
            <LogOut class="w-3.5 h-3.5" />
            <span class="hidden sm:inline">Logout</span>
          </AppButton>
        </div>
      </div>
    </header>

    <main class="max-w-6xl mx-auto p-6 md:p-8 space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-coral-500">Workspace</span>
          <h2 class="text-2xl font-extrabold tracking-tight text-text-primary mt-0.5">
            Papan Kanban Saya
          </h2>
          <p class="text-xs text-text-muted mt-1">
            Kelola seluruh papan proyek dan status tugas Anda di satu tempat.
          </p>
        </div>

        <AppButton variant="primary" @click="openCreateModal" class="gap-2 shadow-xs">
          <Plus class="w-4 h-4" />
          Buat Board Baru
        </AppButton>
      </div>

      <div v-if="boardStore.loading && boardStore.boards.length === 0" class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          v-for="n in 3"
          :key="n"
          class="p-5 rounded-2xl border border-border-subtle bg-surface animate-pulse h-40 flex flex-col justify-between"
        >
          <div class="w-8 h-8 rounded-lg bg-zinc-200"></div>
          <div class="space-y-2">
            <div class="h-4 bg-zinc-200 rounded w-3/4"></div>
            <div class="h-3 bg-zinc-100 rounded w-1/2"></div>
          </div>
          <div class="h-3 bg-zinc-100 rounded w-1/3"></div>
        </div>
      </div>

      <div
        v-else-if="boardStore.boards.length === 0"
        class="text-center py-16 bg-surface rounded-2xl border border-dashed border-border-subtle p-8 space-y-4"
      >
        <div class="w-14 h-14 rounded-2xl bg-coral-50 border border-coral-200 text-coral-600 flex items-center justify-center mx-auto">
          <Kanban class="w-7 h-7" />
        </div>
        <div class="space-y-1">
          <h3 class="text-base font-bold text-text-primary">Belum Ada Papan Kanban</h3>
          <p class="text-xs text-text-muted max-w-sm mx-auto">
            Mulai kelola alur kerja tugas Anda dengan membuat papan kanban pertama sekarang.
          </p>
        </div>
        <AppButton variant="primary" size="md" @click="openCreateModal" class="gap-2">
          <Plus class="w-4 h-4" />
          Buat Board Pertama Anda
        </AppButton>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <BoardCard
          v-for="board in boardStore.boards"
          :key="board.id"
          :board="board"
          @edit="openEditModal"
          @delete="openDeleteModal"
        />
      </div>
    </main>

    <AppModal v-model="isCreateModalOpen" title="Buat Board Baru">
      <form @submit.prevent="handleCreateBoard" class="space-y-4">
        <AppInput
          v-model="boardTitle"
          label="Judul Board"
          placeholder="Misal: Redesign Website Perusahaan"
          :error-message="formError"
          :disabled="isSubmitting"
          required
        />

        <div class="flex items-center justify-end gap-3 pt-4 border-t border-border-subtle">
          <AppButton
            type="button"
            variant="outline"
            @click="isCreateModalOpen = false"
            :disabled="isSubmitting"
          >
            Batal
          </AppButton>
          <AppButton
            type="submit"
            variant="primary"
            :loading="isSubmitting"
          >
            Simpan Board
          </AppButton>
        </div>
      </form>
    </AppModal>

    <AppModal v-model="isEditModalOpen" title="Edit Judul Board">
      <form @submit.prevent="handleUpdateBoard" class="space-y-4">
        <AppInput
          v-model="boardTitle"
          label="Judul Board"
          placeholder="Nama board baru"
          :error-message="formError"
          :disabled="isSubmitting"
          required
        />

        <div class="flex items-center justify-end gap-3 pt-4 border-t border-border-subtle">
          <AppButton
            type="button"
            variant="outline"
            @click="isEditModalOpen = false"
            :disabled="isSubmitting"
          >
            Batal
          </AppButton>
          <AppButton
            type="submit"
            variant="primary"
            :loading="isSubmitting"
          >
            Perbarui
          </AppButton>
        </div>
      </form>
    </AppModal>

    <AppModal v-model="isDeleteModalOpen" title="Hapus Board">
      <div class="space-y-4">
        <div class="flex items-start gap-3 p-3.5 rounded-xl bg-danger-50 border border-danger-border text-danger-600">
          <AlertTriangle class="w-5 h-5 shrink-0 mt-0.5" />
          <div class="text-xs space-y-1">
            <p class="font-bold">Aksi ini tidak dapat dibatalkan!</p>
            <p>
              Apakah Anda yakin ingin menghapus board
              <strong>"{{ selectedBoard?.title }}"</strong>?
              Semua task dan progres di dalamnya akan ikut terhapus.
            </p>
          </div>
        </div>

        <div class="flex items-center justify-end gap-3 pt-4 border-t border-border-subtle">
          <AppButton
            type="button"
            variant="outline"
            @click="isDeleteModalOpen = false"
            :disabled="isSubmitting"
          >
            Batal
          </AppButton>
          <AppButton
            type="button"
            variant="danger"
            :loading="isSubmitting"
            @click="handleConfirmDelete"
          >
            Hapus Board
          </AppButton>
        </div>
      </div>
    </AppModal>
  </div>
</template>
