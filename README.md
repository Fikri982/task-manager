# Task Manager (Kanban)

Aplikasi kanban sederhana untuk belajar **Vue 3** dan **Laravel**. Arsitektur terpisah: Laravel sebagai REST API, Vue sebagai SPA.

## Fitur

- Register, login, logout (Laravel Sanctum)
- CRUD board
- CRUD task dengan status `todo`, `doing`, `done`
- Pindah status task (tombol, lalu drag and drop)

## Tech Stack

| Bagian   | Teknologi                                  |
| -------- | ------------------------------------------ |
| Frontend | Vue 3, TypeScript, Vite, Vue Router, Pinia |
| Backend  | Laravel, Sanctum, MySQL                    |

## Struktur Folder

```
task-manager/
├── frontend/   # Vue SPA
├── backend/    # Laravel API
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

Detail lengkap ada di README masing-masing: [frontend](./frontend/README.md) dan [backend](./backend/README.md).

## Dokumentasi

- PRD dan roadmap pengerjaan ada di tab dokumen terpisah (opsional: simpan di folder `docs/`).

## Status

Dalam pengembangan (project belajar).
