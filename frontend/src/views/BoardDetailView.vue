<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBoardStore } from '@/stores/board'
import AppButton from '@/components/ui/AppButton.vue'
import { ArrowLeft, Kanban } from '@lucide/vue'

const route = useRoute()
const router = useRouter()
const boardStore = useBoardStore()

const boardId = route.params.id as string
const notFound = ref(false)

onMounted(async () => {
  try {
    await boardStore.fetchBoard(boardId)
  } catch {
    notFound.value = true
  }
})
</script>

<template>
  <div class="min-h-screen bg-canvas text-text-primary">
    <header class="border-b border-border-subtle bg-surface sticky top-0 z-10">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <AppButton
            variant="outline"
            size="sm"
            @click="router.push('/boards')"
            class="gap-1.5"
          >
            <ArrowLeft class="w-4 h-4" /> Kembali
          </AppButton>
          <div class="h-5 w-px bg-border-subtle hidden sm:block"></div>
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg bg-coral-50 border border-coral-200 text-coral-600 flex items-center justify-center">
              <Kanban class="w-4 h-4" />
            </span>
            <h1 class="text-base font-bold text-text-primary">
              {{ boardStore.currentBoard?.title || 'Memuat Board...' }}
            </h1>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content Placeholder for Milestone 3 -->
    <main class="max-w-7xl mx-auto p-6 md:p-8">
      <div v-if="notFound" class="text-center py-16 space-y-3">
        <h2 class="text-xl font-bold text-text-primary">Board tidak ditemukan</h2>
        <p class="text-xs text-text-muted">Board ini mungkin sudah dihapus atau bukan milik Anda.</p>
        <AppButton variant="primary" size="sm" @click="router.push('/boards')">
          Kembali ke Daftar Board
        </AppButton>
      </div>

      <div v-else class="text-center py-20 bg-surface rounded-2xl border border-dashed border-border-subtle space-y-3">
        <div class="w-12 h-12 rounded-2xl bg-coral-50 border border-coral-200 text-coral-600 flex items-center justify-center mx-auto text-lg">
          📋
        </div>
        <h2 class="text-xl font-extrabold text-text-primary">
          Papan Kanban: {{ boardStore.currentBoard?.title }}
        </h2>
        <p class="text-xs text-text-muted max-w-md mx-auto">
          Halaman kolom kanban (Todo, Doing, Done) dan kartu task akan dibangun di <strong>Milestone 3</strong>!
        </p>
      </div>
    </main>
  </div>
</template>

