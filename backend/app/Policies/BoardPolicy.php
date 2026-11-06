<?php

namespace App\Policies;

use App\Models\Board;
use App\Models\User;

class BoardPolicy
{
    // Menentukan apakah user boleh melihat detail board ini.
    public function view(User $user, Board $board): bool
    {
        return $user->id === $board->user_id;
    }

    // Menentukan apakah user boleh mengupdate board ini.
    public function update(User $user, Board $board): bool
    {
        return $user->id === $board->user_id;
    }

    // Menentukan apakah user boleh menghapus board ini.
    public function delete(User $user, Board $board): bool
    {
        return $user->id === $board->user_id;
    }
}

