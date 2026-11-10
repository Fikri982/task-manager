<?php

namespace App\Policies;

use App\Models\Board;
use App\Models\Task;
use App\Models\User;

class TaskPolicy
{
    /**
     * Menentukan apakah user boleh melihat daftar task di board ini.
     */
    public function viewAny(User $user, Board $board): bool
    {
        return $user->id === $board->user_id;
    }

    /**
     * Menentukan apakah user boleh melihat detail task ini.
     */
    public function view(User $user, Task $task): bool
    {
        return $user->id === $task->board->user_id;
    }

    /**
     * Menentukan apakah user boleh membuat task baru di board ini.
     */
    public function create(User $user, Board $board): bool
    {
        return $user->id === $board->user_id;
    }

    /**
     * Menentukan apakah user boleh mengupdate task ini (judul, deskripsi, atau status).
     */
    public function update(User $user, Task $task): bool
    {
        return $user->id === $task->board->user_id;
    }

    /**
     * Menentukan apakah user boleh menghapus task ini.
     */
    public function delete(User $user, Task $task): bool
    {
        return $user->id === $task->board->user_id;
    }
}

