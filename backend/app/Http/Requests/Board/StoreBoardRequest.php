<?php

namespace App\Http\Requests\Board;

use Illuminate\Foundation\Http\FormRequest;

class StoreBoardRequest extends FormRequest
{
    // Tentukan apakah pengguna diizinkan membuat request ini.
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Aturan validasi saat membuat board baru.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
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
            'title.required' => 'Judul board wajib diisi.',
            'title.string' => 'Judul board harus berupa teks.',
            'title.max' => 'Judul board maksimal 255 karakter.',
        ];
    }
}

