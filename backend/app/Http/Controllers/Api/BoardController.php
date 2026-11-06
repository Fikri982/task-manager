<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Board\StoreBoardRequest;
use App\Http\Requests\Board\UpdateBoardRequest;
use App\Models\Board;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class BoardController extends Controller
{
    // Menampilkan semua board milik pengguna yang sedang login.
    public function index(Request $request): JsonResponse
    {
        $boards = $request->user()->boards()->latest()->get();

        return response()->json([
            'boards' => $boards,
        ]);
    }

    // Membuat board baru yang otomatis terhubung ke user saat ini.
    public function store(StoreBoardRequest $request): JsonResponse
    {
        $board = $request->user()->boards()->create($request->validated());

        return response()->json([
            'message' => 'Board berhasil dibuat.',
            'board' => $board,
        ], 201);
    }

    // Menampilkan detail satu board.
    public function show(Board $board): JsonResponse
    {
        Gate::authorize('view', $board);

        return response()->json([
            'board' => $board,
        ]);
    }

    // Memperbarui judul board.
    public function update(UpdateBoardRequest $request, Board $board): JsonResponse
    {
        Gate::authorize('update', $board);

        $board->update($request->validated());

        return response()->json([
            'message' => 'Board berhasil diperbarui.',
            'board' => $board,
        ]);
    }

    // Menghapus board.
    public function destroy(Board $board): JsonResponse
    {
        Gate::authorize('delete', $board);

        $board->delete();

        return response()->json([
            'message' => 'Board berhasil dihapus.',
        ]);
    }
}

