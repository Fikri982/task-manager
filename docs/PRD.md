# PRD: Kanban Task Manager

Project latihan belajar Vue 3 dan Laravel. Arsitektur terpisah: Laravel sebagai REST API, Vue sebagai SPA.

## 1. Tujuan

- Belajar Vue 3 (Composition API, Pinia, Vue Router) dan Laravel (Sanctum, Eloquent, validasi, policy) lewat satu project utuh.
- Menghasilkan aplikasi kanban sederhana yang berjalan penuh di lokal.

## 2. Target Pengguna

Satu peran: user terdaftar yang mengelola board dan task pribadinya.

## 3. Ruang Lingkup

**In scope (MVP)**

- Register, login, logout
- CRUD board
- CRUD task dengan status Todo, Doing, Done
- Pindah status task (tombol dulu, drag and drop kemudian)

**Out of scope (fase berikutnya)**

- Label, due date, filter dan search
- Assign task ke user lain, kolaborasi
- Notifikasi, upload file, deploy production

## 4. Kebutuhan Fungsional

| ID  | Kebutuhan                                                | Prioritas |
| --- | -------------------------------------------------------- | --------- |
| F1  | User dapat mendaftar dan login (token Sanctum)           | Must      |
| F2  | User hanya dapat melihat dan mengubah board miliknya     | Must      |
| F3  | User dapat membuat, mengubah, menghapus board            | Must      |
| F4  | User dapat membuat, mengubah, menghapus task dalam board | Must      |
| F5  | User dapat memindahkan task antar status                 | Must      |
| F6  | Tampilan board 3 kolom (Todo, Doing, Done)               | Must      |
| F7  | Drag and drop antar kolom                                | Should    |
| F8  | Pesan error validasi tampil di form                      | Should    |

## 5. Kebutuhan Non-Fungsional

- Response API berformat JSON konsisten (API Resource), list memakai pagination.
- Validasi input di backend, error 422 ditampilkan di frontend.
- Konfigurasi lewat `.env` (`VITE_API_URL` di Vue, CORS di Laravel).
- Dua folder terpisah: `backend/` dan `frontend/`.

## 6. Tech Stack

- **Backend:** Laravel, Sanctum, MySQL (lewat Laragon)
- **Frontend:** Vue 3, TypeScript, Vite, Vue Router, Pinia, ESLint, Prettier, pnpm
- **Tools:** Git (satu repo `task-manager` berisi `frontend/` dan `backend/`), Postman atau Thunder Client

## 7. Model Data

- `users`: id, name, email, password
- `boards`: id, user_id, title
- `tasks`: id, board_id, title, description, status (todo/doing/done), position

Relasi: user has many boards, board has many tasks.

## 8. Endpoint API (draft)

- `POST /api/register`, `POST /api/login`, `POST /api/logout`
- `GET|POST /api/boards`, `GET|PUT|DELETE /api/boards/{id}`
- `GET|POST /api/boards/{id}/tasks`
- `PUT|DELETE /api/tasks/{id}`
- `PATCH /api/tasks/{id}/status`

## 9. Halaman Frontend

- Login dan Register
- Daftar board
- Detail board (kolom kanban)
- Modal form task

## 10. Milestone

1. **Minggu 0 (selesai):** Setup monorepo dan GitHub, frontend Vue + TypeScript, install Laravel, koneksi MySQL, Sanctum, README
2. **Minggu 1:** CORS, auth (register, login, logout), route guard
3. **Minggu 2:** CRUD board
4. **Minggu 3:** CRUD task dan ubah status
5. **Minggu 4:** Drag and drop, polish error handling, rapikan kode

## 11. Kriteria Selesai

- Semua fitur Must berjalan di lokal tanpa error.
- User tidak bisa mengakses data user lain (diuji lewat Postman).
- Kode terorganisir dan ada README cara menjalankan.
