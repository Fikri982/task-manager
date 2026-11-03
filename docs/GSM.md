# Graphic Standard Manual (GSM) & Design System
**Project:** Kanban Task Manager  
**Theme:** Editorial Mono & Tangy Coral  
**Stack:** Vue 3, Vite, Tailwind CSS v4, Plus Jakarta Sans

---

## 1. Filosofi Desain

Tema **Editorial Mono & Tangy Coral** menggabungkan ketegasan estetika majalah/studio desain (*high-contrast monochrome*) dengan suntikan energi dari warna aksen *Tangy Coral*. 

* **Clean & Distraction-Free:** Kanvas bersih bernuansa lembut (`#FAFAFA`) agar konten kartu kanban menjadi fokus utama.
* **Sharp & Professional:** Tipografi modern geometris dengan sudut membulat proporsional (`rounded-xl`).
* **Instant Status Recognition:** Status Kanban (`Todo`, `Doing`, `Done`) memiliki kontras visual yang langsung terbaca dalam 1 detik.

---

## 2. Tipografi (Typography)

### Font Utama: `Plus Jakarta Sans`
Di-load di `index.html` dengan variasi bobot: `Regular (400)`, `Medium (500)`, `SemiBold (600)`, `Bold (700)`, dan `ExtraBold (800)`.

```html
<!-- index.html -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

### Skala Tipografi & Cara Pakainya

| Level | Tailwind Classes | Fungsi & Konteks Penggunaan |
| :--- | :--- | :--- |
| **Page Title (H1)** | `text-2xl font-extrabold tracking-tight text-text-primary` | Judul halaman (Dashboard Boards, Detail Kanban, Login) |
| **Section Title (H2)** | `text-lg font-bold text-text-primary` | Judul modal, judul grup board |
| **Column Title (H3)** | `text-xs font-bold uppercase tracking-wider text-text-muted` | Judul kolom kanban (TODO, DOING, DONE) |
| **Card Title** | `text-sm font-semibold text-text-primary leading-snug` | Judul task di dalam kanban card |
| **Body / Description** | `text-sm font-normal text-text-secondary leading-relaxed` | Deskripsi task, pesan instruksi, teks umum |
| **Form Label** | `text-xs font-semibold text-text-primary` | Label di atas input form |
| **Meta / Caption** | `text-xs font-medium text-text-muted` | Tanggal task, jumlah counter, status info |
| **Badge / Tag** | `text-[11px] font-semibold tracking-wide` | Pill status kanban, tag kecil |
| **Error Message** | `text-xs font-medium text-danger-600` | Pesan error validasi (422 Laravel) di bawah form |

---

## 3. Palet Warna & Desain Token

Semua token warna terdaftar di `src/assets/main.css` dan bisa langsung dipakai via class Tailwind (misal: `bg-canvas`, `text-coral-500`, `border-border-subtle`).

### A. Kanvas & Permukaan (Surfaces)

| Token / Class | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| `bg-canvas` | `#FAFAFA` | Background utama layar aplikasi |
| `bg-surface` | `#FFFFFF` | Background kartu task, modal, dropdown, popover |
| `bg-surface-hover` | `#F4F4F5` | State hover pada baris tabel / kartu |
| `bg-column` | `#F4F4F5` | Background kanvas kolom kanban |

### B. Garis Batas (Borders)

| Token / Class | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| `border-border-subtle` | `#E4E4E7` | Border kartu, border input, garis pemisah halus |
| `border-border-strong` | `#A1A1AA` | Border tombol outline saat hover |
| Focus Ring | `focus:ring-2 focus:ring-coral-500/20 focus:border-coral-500` | State aktif saat user mengetik di input |

### C. Hirarki Teks (Text Colors)

| Token / Class | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| `text-text-primary` | `#121214` | Judul, teks penting, nilai angka utama |
| `text-text-secondary` | `#52525B` | Deskripsi teks, paragraf pembacaan |
| `text-text-muted` | `#71717A` | Subjudul, label form, icon sekunder |
| `text-text-subtle` | `#A1A1AA` | Placeholder input, tanggal pudar, icon non-aktif |

### D. Brand Primary: Tangy Coral

| Token | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| `coral-50` | `#FFF5F2` | Tint lembut untuk background badge / highlight |
| `coral-100` | `#FFE8E3` | Hover background badge |
| `coral-200` | `#FFD3C9` | Border halus aksen coral |
| **`coral-500`** | **`#FF5733`** | **Warna Aksi Utama (Tombol Create, Link Aktif, Toggle)** |
| **`coral-600`** | **`#E64522`** | **State Hover Tombol Utama** |
| `coral-700` | `#C23315` | State Pressed / Active Tombol Utama |

### E. Editorial Ink (High-Contrast Black)

| Token | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| **`bg-ink`** | **`#121214`** | Tombol sekunder berdampak tinggi (misal: "Buka Board", "Sign In") |
| `bg-ink-800` | `#27272A` | Hover tombol ink |

### F. Status Kanban (Semantic Badges)

| Status | Background | Text Color | Dot / Indicator | Border |
| :--- | :--- | :--- | :--- | :--- |
| **Todo** | `bg-status-todo-bg` (`#F4F4F5`) | `text-status-todo-text` (`#3F3F46`) | `bg-status-todo-dot` (`#A1A1AA`) | `border-status-todo-border` |
| **Doing** | `bg-status-doing-bg` (`#FFF5F2`) | `text-status-doing-text` (`#9A3412`) | `bg-status-doing-dot` (`#FF5733`) | `border-status-doing-border` |
| **Done** | `bg-status-done-bg` (`#ECFDF5`) | `text-status-done-text` (`#065F46`) | `bg-status-done-dot` (`#059669`) | `border-status-done-border` |

### G. Danger / Error

| Token | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| `text-danger-600` | `#E11D48` | Teks error validasi form Laravel |
| `bg-danger-50` | `#FFF1F2` | Background banner alert error |
| `bg-danger-500` | `#F43F5E` | Tombol hapus (delete board / task) |

---

## 4. Standar Bentuk & Dimensi (Geometry)

* **Border Radius:**
  * Tombol & Input: `rounded-xl` (12px)
  * Kartu Task & Kolom Kanban: `rounded-2xl` (16px)
  * Status Badge / Tag: `rounded-md` (6px) atau `rounded-full`
* **Bayangan (Shadows):**
  * Kartu Task: `shadow-xs hover:shadow-sm`
  * Modal Pop-up: `shadow-xl border border-border-subtle`
* **Transisi Interaksi:**
  * Selalu gunakan `transition-colors duration-150` atau `transition-all duration-150` untuk tombol, input, dan kartu.

---

## 5. Blueprint Komponen (Template Siap Pakai)

### A. Tombol Utama (Primary Coral Button)
```html
<button class="px-4 py-2.5 bg-coral-500 hover:bg-coral-600 active:bg-coral-700 text-white font-semibold text-sm rounded-xl shadow-xs transition-colors flex items-center gap-2">
  + Tambah Task
</button>
```

### B. Tombol Hitam Editorial (Ink Button)
```html
<button class="px-4 py-2.5 bg-ink hover:bg-ink-800 text-white font-semibold text-sm rounded-xl transition-colors">
  Masuk ke Akun
</button>
```

### C. Input Field dengan Label & Validasi Error
```html
<div class="space-y-1.5">
  <label class="text-xs font-semibold text-text-primary">Judul Task</label>
  <input
    type="text"
    placeholder="Misal: Buat API Autentikasi"
    class="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-white text-sm text-text-primary placeholder:text-text-subtle focus:outline-none focus:ring-2 focus:ring-coral-500/20 focus:border-coral-500 transition-all"
  />
  <!-- Tampil jika ada error validasi dari Laravel -->
  <p class="text-xs font-medium text-danger-600">Judul task wajib diisi.</p>
</div>
```

### D. Kanban Card (Kartu Tugas)
```html
<div class="p-4 rounded-xl border border-border-subtle bg-surface shadow-xs hover:border-zinc-300 transition-all cursor-pointer group">
  <div class="flex items-center justify-between text-xs text-text-muted mb-2">
    <span class="font-mono text-[11px]">#TASK-01</span>
    <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-status-doing-bg text-status-doing-text border border-status-doing-border">
      <span class="w-1.5 h-1.5 rounded-full bg-status-doing-dot"></span> Doing
    </span>
  </div>
  <h4 class="text-sm font-semibold text-text-primary group-hover:text-coral-600 transition-colors">
    Implementasi Sanctum Token
  </h4>
  <p class="text-xs text-text-secondary mt-1 line-clamp-2">
    Koneksikan form login dengan REST API Laravel.
  </p>
</div>
```

