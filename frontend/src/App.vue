<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const hasError = ref(false)

function toggleError() {
  hasError.value = !hasError.value
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-text-primary p-6 md:p-12 flex flex-col items-center justify-center">
    <div class="w-full max-w-3xl bg-surface rounded-2xl border border-border-subtle shadow-sm p-6 md:p-8 space-y-8">
      <!-- Header Preview -->
      <div class="border-b border-border-subtle pb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-coral-500">GSM & Design System</span>
          <h1 class="text-2xl font-extrabold tracking-tight text-text-primary mt-1">Editorial Mono & Tangy Coral</h1>
          <p class="text-xs text-text-muted mt-1">Panduan lengkap tersimpan di <code class="px-1.5 py-0.5 rounded bg-zinc-100 font-mono text-zinc-800">docs/GSM.md</code></p>
        </div>
        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-coral-50 text-coral-600 border border-coral-200">
          ● Ready to Build
        </span>
      </div>

      <!-- Action Buttons Preview -->
      <div class="space-y-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-text-muted">1. Tombol Aksi (Buttons)</h2>
        <div class="flex flex-wrap gap-3">
          <!-- Primary Coral -->
          <button class="px-4 py-2.5 bg-coral-500 hover:bg-coral-600 active:bg-coral-700 text-white font-semibold text-sm rounded-xl shadow-xs transition-colors flex items-center gap-2">
            + Tambah Task Baru
          </button>
          <!-- Editorial Ink -->
          <button class="px-4 py-2.5 bg-ink hover:bg-ink-800 text-white font-semibold text-sm rounded-xl transition-colors">
            Masuk ke Board
          </button>
          <!-- Secondary Outline -->
          <button class="px-4 py-2.5 bg-surface border border-border-subtle hover:bg-surface-hover text-text-secondary font-semibold text-sm rounded-xl transition-colors">
            Filter & Sort
          </button>
          <!-- Danger Button -->
          <button class="px-4 py-2.5 bg-danger-50 text-danger-600 hover:bg-rose-100 font-semibold text-sm rounded-xl transition-colors">
            Hapus Board
          </button>
        </div>
      </div>

      <!-- Form Inputs & Validation Error Preview -->
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-xs font-bold uppercase tracking-wider text-text-muted">2. Form Input & Validasi Error</h2>
          <button @click="toggleError" class="text-xs font-semibold text-coral-500 hover:underline">
            {{ hasError ? 'Sembunyikan Error' : 'Simulasi Error 422' }}
          </button>
        </div>
        <div class="max-w-md space-y-1.5">
          <label class="text-xs font-semibold text-text-primary">Email Pengguna</label>
          <input
            v-model="email"
            type="email"
            placeholder="nama@email.com"
            :class="[
              'w-full px-3.5 py-2.5 rounded-xl border bg-surface text-sm text-text-primary placeholder:text-text-subtle focus:outline-none transition-all',
              hasError
                ? 'border-danger-500 focus:ring-2 focus:ring-danger-500/20'
                : 'border-border-subtle focus:ring-2 focus:ring-coral-500/20 focus:border-coral-500'
            ]"
          />
          <p v-if="hasError" class="text-xs font-medium text-danger-600">
            Email sudah terdaftar di sistem. Silakan login.
          </p>
        </div>
      </div>

      <!-- Kanban Status Badges Preview -->
      <div class="space-y-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-text-muted">3. Status Kanban Badges</h2>
        <div class="flex flex-wrap items-center gap-3">
          <!-- Todo -->
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-status-todo-bg text-status-todo-text border border-status-todo-border">
            <span class="w-1.5 h-1.5 rounded-full bg-status-todo-dot"></span> Todo
          </span>
          <!-- Doing -->
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-status-doing-bg text-status-doing-text border border-status-doing-border">
            <span class="w-1.5 h-1.5 rounded-full bg-status-doing-dot"></span> Doing
          </span>
          <!-- Done -->
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-status-done-bg text-status-done-text border border-status-done-border">
            <span class="w-1.5 h-1.5 rounded-full bg-status-done-dot"></span> Done
          </span>
        </div>
      </div>

      <!-- Kanban Card Sample Preview -->
      <div class="space-y-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-text-muted">4. Contoh Kartu Task Kanban</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Card 1 -->
          <div class="p-4 rounded-xl border border-border-subtle bg-surface shadow-xs hover:border-zinc-300 hover:shadow-sm transition-all cursor-pointer group">
            <div class="flex items-center justify-between text-xs text-text-muted mb-2">
              <span class="font-mono text-[11px]">#TASK-01</span>
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-status-doing-bg text-status-doing-text border border-status-doing-border">
                <span class="w-1.5 h-1.5 rounded-full bg-status-doing-dot"></span> Doing
              </span>
            </div>
            <h3 class="text-sm font-semibold text-text-primary group-hover:text-coral-600 transition-colors">
              Setup Controller Register & Login di Laravel
            </h3>
            <p class="text-xs text-text-secondary mt-1 line-clamp-2">
              Validasi input email, password hash, dan kembalikan token Sanctum.
            </p>
          </div>

          <!-- Card 2 -->
          <div class="p-4 rounded-xl border border-border-subtle bg-surface shadow-xs hover:border-zinc-300 hover:shadow-sm transition-all cursor-pointer group">
            <div class="flex items-center justify-between text-xs text-text-muted mb-2">
              <span class="font-mono text-[11px]">#TASK-02</span>
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-status-done-bg text-status-done-text border border-status-done-border">
                <span class="w-1.5 h-1.5 rounded-full bg-status-done-dot"></span> Done
              </span>
            </div>
            <h3 class="text-sm font-semibold text-text-primary group-hover:text-coral-600 transition-colors">
              Definisi Token GSM & Typography
            </h3>
            <p class="text-xs text-text-secondary mt-1 line-clamp-2">
              Konfigurasi tema Plus Jakarta Sans dan token Editorial Mono di main.css.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
