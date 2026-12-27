# Task Manager (Kanban)

Aplikasi kanban sederhana untuk belajar **Vue 3** dan **Laravel**. Arsitektur terpisah: Laravel sebagai REST API, Vue sebagai SPA.

## Fitur

- Register, login, logout (Laravel Sanctum + rate limiting & token expiration)
- Route guard (redirect otomatis antara halaman tamu dan halaman terproteksi)
- CRUD board dengan ID **ULID** dan otorisasi per-user (`BoardPolicy`)
- CRUD task dalam board 3 kolom (**To Do**, **In Progress**, **Done**) dengan `TaskPolicy`
- Pindah status & urutkan posisi task via **tombol aksi cepat** maupun **Drag & Drop** (`vue-draggable-plus` + optimistic UI & rollback)
- Sistem notifikasi toast custom (`<TransitionGroup>`) & error handling terpusat (401/403/404/422/429/500/offline)

## Tech Stack

| Bagian   | Teknologi                                                                 |
| -------- | ------------------------------------------------------------------------- |
| Frontend | Vue 3, TypeScript, Vite, Vue Router, Pinia, Tailwind CSS v4, `@lucide/vue`, `vue-draggable-plus`, Vitest |
| Backend  | Laravel, Sanctum, MySQL (Laragon), PHPUnit                                |

## Struktur Folder

```
task-manager/
├── frontend/   # Vue SPA
├── backend/    # Laravel API
├── bruno/      # Koleksi request API (Auth, Boards, Tasks)
├── docs/       # PRD & Design Guide
└── README.md
```

## Menjalankan Project

Jalankan backend dan frontend di dua terminal berbeda.

**1. Backend**

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
# atur DB_* di .env, lalu:
php artisan migrate
php artisan serve
```

API berjalan di `http://127.0.0.1:8000`.

**2. Frontend**

```bash
cd frontend
pnpm install
cp .env.example .env
pnpm dev
```

Aplikasi berjalan di `http://localhost:5173`.

## Menjalankan Pengujian & Build

```bash
# Backend (PHPUnit)
cd backend
php artisan test

# Frontend (Type-check, Lint, Unit Tests, Production Build)
pnpm -C frontend run type-check
pnpm -C frontend run lint
pnpm -C frontend test:unit --run
pnpm -C frontend run build
```

Detail tambahan ada di README masing-masing: [frontend](./frontend/README.md) dan [backend](./backend/README.md).

## Status

MVP selesai (Milestone 0–4 tuntas).
