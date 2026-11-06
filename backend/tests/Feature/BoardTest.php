<?php

namespace Tests\Feature;

use App\Models\Board;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BoardTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test user hanya dapat melihat daftar board miliknya sendiri.
     */
    public function test_user_can_list_only_their_own_boards(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();

        // User 1 punya 2 board, User 2 punya 1 board
        Board::factory()->count(2)->create(['user_id' => $user1->id]);
        Board::factory()->create(['user_id' => $user2->id, 'title' => 'Board Milik User 2']);

        $response = $this->actingAs($user1)
            ->getJson('/api/boards');

        $response->assertStatus(200)
            ->assertJsonCount(2, 'boards');

        // Pastikan board milik user 2 tidak masuk ke daftar
        $response->assertJsonMissing(['title' => 'Board Milik User 2']);
    }

    /**
     * Test user dapat membuat board baru.
     */
    public function test_user_can_create_a_board(): void
    {
        $user = User::factory()->create();

        $payload = [
            'title' => 'Kanban Project Alpha',
        ];

        $response = $this->actingAs($user)
            ->postJson('/api/boards', $payload);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'message',
                'board' => ['id', 'user_id', 'title', 'created_at'],
            ])
            ->assertJson([
                'board' => [
                    'title' => 'Kanban Project Alpha',
                    'user_id' => $user->id,
                ],
            ]);

        $this->assertDatabaseHas('boards', [
            'title' => 'Kanban Project Alpha',
            'user_id' => $user->id,
        ]);
    }

    /**
     * Test validasi gagal jika judul board kosong.
     */
    public function test_user_cannot_create_board_without_title(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->postJson('/api/boards', ['title' => '']);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    /**
     * Test user dapat melihat detail board miliknya.
     */
    public function test_user_can_view_their_own_board(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)
            ->getJson("/api/boards/{$board->id}");

        $response->assertStatus(200)
            ->assertJson([
                'board' => [
                    'id' => $board->id,
                    'title' => $board->title,
                ],
            ]);
    }

    /**
     * Test user TIDAK BISA melihat board milik user lain (Policy 403).
     */
    public function test_user_cannot_view_another_users_board(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $boardUser2 = Board::factory()->create(['user_id' => $user2->id]);

        $response = $this->actingAs($user1)
            ->getJson("/api/boards/{$boardUser2->id}");

        $response->assertStatus(403);
    }

    /**
     * Test user dapat mengupdate judul board miliknya.
     */
    public function test_user_can_update_their_own_board(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id, 'title' => 'Judul Lama']);

        $response = $this->actingAs($user)
            ->putJson("/api/boards/{$board->id}", [
                'title' => 'Judul Baru Diperbarui',
            ]);

        $response->assertStatus(200)
            ->assertJson([
                'message' => 'Board berhasil diperbarui.',
                'board' => [
                    'title' => 'Judul Baru Diperbarui',
                ],
            ]);

        $this->assertDatabaseHas('boards', [
            'id' => $board->id,
            'title' => 'Judul Baru Diperbarui',
        ]);
    }

    /**
     * Test user TIDAK BISA mengupdate board milik user lain (Policy 403).
     */
    public function test_user_cannot_update_another_users_board(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $boardUser2 = Board::factory()->create(['user_id' => $user2->id, 'title' => 'Judul Asli']);

        $response = $this->actingAs($user1)
            ->putJson("/api/boards/{$boardUser2->id}", [
                'title' => 'Coba Ubah Ilegal',
            ]);

        $response->assertStatus(403);

        $this->assertDatabaseHas('boards', [
            'id' => $boardUser2->id,
            'title' => 'Judul Asli',
        ]);
    }

    /**
     * Test user dapat menghapus board miliknya.
     */
    public function test_user_can_delete_their_own_board(): void
    {
        $user = User::factory()->create();
        $board = Board::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)
            ->deleteJson("/api/boards/{$board->id}");

        $response->assertStatus(200)
            ->assertJson([
                'message' => 'Board berhasil dihapus.',
            ]);

        $this->assertDatabaseMissing('boards', [
            'id' => $board->id,
        ]);
    }

    /**
     * Test user TIDAK BISA menghapus board milik user lain (Policy 403).
     */
    public function test_user_cannot_delete_another_users_board(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $boardUser2 = Board::factory()->create(['user_id' => $user2->id]);

        $response = $this->actingAs($user1)
            ->deleteJson("/api/boards/{$boardUser2->id}");

        $response->assertStatus(403);

        $this->assertDatabaseHas('boards', [
            'id' => $boardUser2->id,
        ]);
    }

    /**
     * Test request tanpa login ditolak dengan 401 Unauthorized.
     */
    public function test_unauthenticated_user_cannot_access_boards(): void
    {
        $response = $this->getJson('/api/boards');

        $response->assertStatus(401);
    }
}

