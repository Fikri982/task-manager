<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Task\StoreTaskRequest;
use App\Http\Requests\Task\UpdateTaskRequest;
use App\Http\Requests\Task\UpdateTaskStatusRequest;
use App\Models\Board;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Gate;

class TaskController extends Controller
{
    /**
     * Menampilkan semua task yang ada di dalam board tertentu.
     */
    public function index(Board $board): JsonResponse
    {
        Gate::authorize('view', $board);

        return response()->json([
            'tasks' => $board->tasks,
        ]);
    }

    /**
     * Membuat task baru di dalam board tertentu.
     */
    public function store(StoreTaskRequest $request, Board $board): JsonResponse
    {
        Gate::authorize('update', $board);

        $task = $board->tasks()->create($request->validated());

        return response()->json([
            'message' => 'Task berhasil dibuat.',
            'task' => $task,
        ], 201);
    }

    /**
     * Menampilkan detail satu task.
     */
    public function show(Task $task): JsonResponse
    {
        Gate::authorize('view', $task);

        return response()->json([
            'task' => $task,
        ]);
    }

    /**
     * Mengubah data judul dan deskripsi task.
     */
    public function update(UpdateTaskRequest $request, Task $task): JsonResponse
    {
        Gate::authorize('update', $task);

        $task->update($request->validated());

        return response()->json([
            'message' => 'Task berhasil diperbarui.',
            'task' => $task,
        ]);
    }

    /**
     * Mengubah status task (perpindahan kolom kanban: todo -> doing -> done).
     */
    public function updateStatus(UpdateTaskStatusRequest $request, Task $task): JsonResponse
    {
        Gate::authorize('update', $task);

        $task->update($request->validated());

        return response()->json([
            'message' => 'Status task berhasil diperbarui.',
            'task' => $task,
        ]);
    }

    /**
     * Menghapus task.
     */
    public function destroy(Task $task): JsonResponse
    {
        Gate::authorize('delete', $task);

        $task->delete();

        return response()->json([
            'message' => 'Task berhasil dihapus.',
        ]);
    }
}

