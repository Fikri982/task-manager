# Task Manager: Frontend

SPA kanban dibangun dengan **Vue 3 + TypeScript + Vite**.

## Tech Stack

- Vue 3 (Composition API, `<script setup lang="ts">`)
- Vite
- Vue Router
- Pinia
- ESLint + Prettier

## Prasyarat

- Node.js 20+
- pnpm

## Instalasi

```bash
pnpm install
cp .env.example .env
```

Isi `.env`:

```
VITE_API_URL=http://127.0.0.1:8000/api
```

## Script

| Perintah         | Fungsi                          |
|------------------|---------------------------------|
| `pnpm dev`       | Jalankan dev server (port 5173) |
| `pnpm build`     | Build untuk production          |
| `pnpm preview`   | Preview hasil build             |
| `pnpm lint`      | Cek kode dengan ESLint          |
| `pnpm format`    | Format kode dengan Prettier     |

## Struktur Folder

```
src/
├── components/   # Komponen reusable (TaskCard, KanbanColumn, dll)
├── views/        # Halaman (Login, Register, Boards, BoardDetail)
├── stores/       # Store Pinia (auth, boards, tasks)
├── services/     # Axios instance dan fungsi pemanggil API
├── router/       # Konfigurasi route dan guard
└── types/        # Tipe TypeScript (User, Board, Task)
```

## Catatan

- Backend harus berjalan lebih dulu agar login dan data board berfungsi.
- Route board dilindungi route guard: user harus login.
- Jangan commit file `.env`.