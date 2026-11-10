<?php

namespace Tests\Feature;

use App\Models\Board;
use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test user dapat melihat daftar task di board miliknya sendiri.
     */
    public function test_user_can_list_tasks_in_their_own_board(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);

        Task::factory()->count(3)->create(['board_id' => $board->id]);

        $response = $this->actingAs($user)
            ->getJson("/api/boards/{$board->id}/tasks");

        $response->assertStatus(200)
            ->assertJsonCount(3, 'tasks');
    }

    /**
     * Test user TIDAK BISA melihat task di board milik user lain (403 Forbidden).
     */
    public function test_user_cannot_list_tasks_of_another_users_board(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $boardUser2 = Board::factory()->create(['user_id' => $user2->id]);

        Task::factory()->count(2)->create(['board_id' => $boardUser2->id]);

        $response = $this->actingAs($user1)
            ->getJson("/api/boards/{$boardUser2->id}/tasks");

        $response->assertStatus(403);
    }

    /**
     * Test user dapat membuat task baru dengan status default 'todo'.
     */
    public function test_user_can_create_a_task_with_default_todo_status(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);

        $payload = [
            'title' => 'Buat Wireframe UI',
            'description' => 'Desain mock kanban board di Figma.',
        ];

        $response = $this->actingAs($user)
            ->postJson("/api/boards/{$board->id}/tasks", $payload);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'message',
                'task' => ['id', 'board_id', 'title', 'description', 'status', 'position', 'created_at'],
            ])
            ->assertJson([
                'task' => [
                    'board_id' => $board->id,
                    'title' => 'Buat Wireframe UI',
                    'description' => 'Desain mock kanban board di Figma.',
                    'status' => 'todo',
                ],
            ]);

        $this->assertDatabaseHas('tasks', [
            'board_id' => $board->id,
            'title' => 'Buat Wireframe UI',
            'status' => 'todo',
        ]);
    }

    /**
     * Test user TIDAK BISA membuat task di board milik user lain (403 Forbidden).
     */
    public function test_user_cannot_create_task_in_another_users_board(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $boardUser2 = Board::factory()->create(['user_id' => $user2->id]);

        $response = $this->actingAs($user1)
            ->postJson("/api/boards/{$boardUser2->id}/tasks", [
                'title' => 'Task Ilegal',
            ]);

        $response->assertStatus(403);
    }

    /**
     * Test validasi gagal jika judul task kosong (422 Unprocessable Content).
     */
    public function test_user_cannot_create_task_without_title(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)
            ->postJson("/api/boards/{$board->id}/tasks", [
                'title' => '',
            ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    /**
     * Test user dapat melihat detail task.
     */
    public function test_user_can_view_task_detail(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);
        $task = Task::factory()->create(['board_id' => $board->id]);

        $response = $this->actingAs($user)
            ->getJson("/api/tasks/{$task->id}");

        $response->assertStatus(200)
            ->assertJson([
                'task' => [
                    'id' => $task->id,
                    'board_id' => $board->id,
                    'title' => $task->title,
                ],
            ]);
    }

    /**
     * Test user TIDAK BISA melihat detail task milik user lain (403 Forbidden).
     */
    public function test_user_cannot_view_another_users_task(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $boardUser2 = Board::factory()->create(['user_id' => $user2->id]);
        $taskUser2 = Task::factory()->create(['board_id' => $boardUser2->id]);

        $response = $this->actingAs($user1)
            ->getJson("/api/tasks/{$taskUser2->id}");

        $response->assertStatus(403);
    }

    /**
     * Test user dapat mengupdate judul dan deskripsi task miliknya.
     */
    public function test_user_can_update_task(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);
        $task = Task::factory()->create([
            'board_id' => $board->id,
            'title' => 'Judul Sebelum',
            'description' => 'Deskripsi Sebelum',
        ]);

        $response = $this->actingAs($user)
            ->putJson("/api/tasks/{$task->id}", [
                'title' => 'Judul Sesudah',
                'description' => 'Deskripsi Sesudah',
            ]);

        $response->assertStatus(200)
            ->assertJson([
                'message' => 'Task berhasil diperbarui.',
                'task' => [
                    'title' => 'Judul Sesudah',
                    'description' => 'Deskripsi Sesudah',
                ],
            ]);

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'title' => 'Judul Sesudah',
            'description' => 'Deskripsi Sesudah',
        ]);
    }

    /**
     * Test user TIDAK BISA mengupdate task milik user lain (403 Forbidden).
     */
    public function test_user_cannot_update_another_users_task(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $boardUser2 = Board::factory()->create(['user_id' => $user2->id]);
        $taskUser2 = Task::factory()->create(['board_id' => $boardUser2->id, 'title' => 'Asli']);

        $response = $this->actingAs($user1)
            ->putJson("/api/tasks/{$taskUser2->id}", [
                'title' => 'Ilegal Hack',
            ]);

        $response->assertStatus(403);

        $this->assertDatabaseHas('tasks', [
            'id' => $taskUser2->id,
            'title' => 'Asli',
        ]);
    }

    /**
     * Test user dapat mengupdate status task (perpindahan kolom: todo -> doing -> done).
     */
    public function test_user_can_update_task_status(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);
        $task = Task::factory()->todo()->create(['board_id' => $board->id]);

        $response = $this->actingAs($user)
            ->patchJson("/api/tasks/{$task->id}/status", [
                'status' => 'doing',
                'position' => 2,
            ]);

        $response->assertStatus(200)
            ->assertJson([
                'message' => 'Status task berhasil diperbarui.',
                'task' => [
                    'id' => $task->id,
                    'status' => 'doing',
                    'position' => 2,
                ],
            ]);

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'status' => 'doing',
            'position' => 2,
        ]);
    }

    /**
     * Test update status gagal jika status tidak valid (422 Unprocessable Content).
     */
    public function test_update_status_fails_with_invalid_status_value(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);
        $task = Task::factory()->todo()->create(['board_id' => $board->id]);

        $response = $this->actingAs($user)
            ->patchJson("/api/tasks/{$task->id}/status", [
                'status' => 'invalid-status',
            ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['status']);
    }

    /**
     * Test user dapat menghapus task miliknya.
     */
    public function test_user_can_delete_their_own_task(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);
        $task = Task::factory()->create(['board_id' => $board->id]);

        $response = $this->actingAs($user)
            ->deleteJson("/api/tasks/{$task->id}");

        $response->assertStatus(200)
            ->assertJson([
                'message' => 'Task berhasil dihapus.',
            ]);

        $this->assertDatabaseMissing('tasks', [
            'id' => $task->id,
        ]);
    }

    /**
     * Test user TIDAK BISA menghapus task milik user lain (403 Forbidden).
     */
    public function test_user_cannot_delete_another_users_task(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $boardUser2 = Board::factory()->create(['user_id' => $user2->id]);
        $taskUser2 = Task::factory()->create(['board_id' => $boardUser2->id]);

        $response = $this->actingAs($user1)
            ->deleteJson("/api/tasks/{$taskUser2->id}");

        $response->assertStatus(403);

        $this->assertDatabaseHas('tasks', [
            'id' => $taskUser2->id,
        ]);
    }

    /**
     * Test akses tanpa login ditolak dengan 401 Unauthorized.
     */
    public function test_unauthenticated_user_cannot_access_tasks(): void
    {
        $response = $this->getJson('/api/tasks/fake-id');

        $response->assertStatus(401);
    }
}

