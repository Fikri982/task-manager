<?php

namespace App\Http\Requests\Task;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTaskStatusRequest extends FormRequest
{
    /**
     * Otorisasi ditangani terpisah oleh TaskPolicy di Controller.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Aturan validasi pembaruan status task (perpindahan kolom).
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', 'string', 'in:todo,doing,done'],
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
            'status.required' => 'Status task wajib dipilih.',
            'status.in' => 'Status task harus salah satu dari: todo, doing, atau done.',
            'position.integer' => 'Posisi task harus berupa angka.',
        ];
    }
}

