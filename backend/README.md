# Task Manager: Backend

REST API untuk aplikasi kanban, dibangun dengan **Laravel** dan **Sanctum**.

## Tech Stack

- Laravel
- Laravel Sanctum (autentikasi token)
- MySQL

## Prasyarat

- PHP 8.2+
- Composer
- MySQL

## Instalasi

```bash
composer install
cp .env.example .env
php artisan key:generate
```

Atur database di `.env`:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=task_manager
DB_USERNAME=root
DB_PASSWORD=
```

Buat database `task_manager`, lalu:

```bash
php artisan migrate
php artisan serve
```

API berjalan di `http://127.0.0.1:8000`.

## CORS

Izinkan origin frontend di `config/cors.php`:

```php
'allowed_origins' => ['http://localhost:5173'],
```

## Endpoint API

Semua endpoint selain register dan login membutuhkan header `Authorization: Bearer <token>`.

| Method | Endpoint                 | Keterangan              |
| ------ | ------------------------ | ----------------------- |
| POST   | `/api/register`          | Daftar akun             |
| POST   | `/api/login`             | Login, dapat token      |
| POST   | `/api/logout`            | Logout                  |
| GET    | `/api/user`              | Data user saat ini      |
| GET    | `/api/boards`            | Daftar board milik user |
| POST   | `/api/boards`            | Buat board              |
| PUT    | `/api/boards/{id}`       | Ubah board              |
| DELETE | `/api/boards/{id}`       | Hapus board             |
| GET    | `/api/boards/{id}/tasks` | Daftar task dalam board |
| POST   | `/api/boards/{id}/tasks` | Buat task               |
| PUT    | `/api/tasks/{id}`        | Ubah task               |
| PATCH  | `/api/tasks/{id}/status` | Ubah status task        |
| DELETE | `/api/tasks/{id}`        | Hapus task              |

> Daftar ini adalah rencana awal dan bisa berubah selama pengembangan.

## Model Data

- `users`: id, name, email, password
- `boards`: id, user_id, title
- `tasks`: id, board_id, title, description, status (`todo` / `doing` / `done`), position

Relasi: user has many boards, board has many tasks.

## Catatan

- Setiap board hanya bisa diakses pemiliknya (dijaga lewat Policy).
- Error validasi dikembalikan dengan status `422`.
- Jangan commit file `.env`.
