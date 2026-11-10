<?php

namespace App\Http\Requests\Task;

use Illuminate\Foundation\Http\FormRequest;

class StoreTaskRequest extends FormRequest
{
    /**
     * Otorisasi ditangani terpisah oleh TaskPolicy di Controller.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Aturan validasi pembuatan task baru.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'status' => ['nullable', 'string', 'in:todo,doing,done'],
            'position' => ['nullable', 'integer', 'min:0'],
        ];
    }

    /**
     * Pesan error kustom dalam bahasa Indonesia.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'title.required' => 'Judul task wajib diisi.',
            'title.string' => 'Judul task harus berupa teks.',
            'title.max' => 'Judul task maksimal 255 karakter.',
            'description.string' => 'Deskripsi harus berupa teks.',
            'status.in' => 'Status task harus salah satu dari: todo, doing, atau done.',
            'position.integer' => 'Posisi task harus berupa angka.',
        ];
    }
}

