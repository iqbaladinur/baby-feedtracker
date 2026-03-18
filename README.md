# FeedTracker - Pencatat Menyusui

Aplikasi PWA untuk mencatat jadwal dan durasi menyusui bayi. Tanpa login, langsung pakai. Bisa di-install ke homescreen seperti aplikasi native.

## Fitur

- **Pengingat Otomatis** — Atur interval pengingat (1–4 jam), aplikasi akan menghitung mundur dan mengirim notifikasi saat waktunya menyusui
- **Pencatatan Durasi** — Catat durasi setiap sesi menyusui dengan stopwatch, lengkap dengan pilihan sisi (kiri/kanan/keduanya) dan catatan
- **Plan Mode** — Pilih rencana menyusui sesuai kondisi bayi:
  - Bayi Normal (2.5 jam, 8 sesi/hari)
  - BB Kurang / BBLR (1.5 jam, 12 sesi/hari)
  - Masa Percepatan Tumbuh (1.5 jam, 10 sesi/hari)
  - Bayi 3–6 Bulan (3 jam, 6 sesi/hari)
- **Riwayat Sesi** — Lihat riwayat menyusui per hari, lengkap dengan ringkasan jumlah sesi dan total durasi
- **Statistik Harian** — Pantau jumlah sesi, total menit, dan rata-rata durasi hari ini
- **Deteksi Pengingat Terlewat** — Jika aplikasi ditutup saat pengingat aktif, banner peringatan akan muncul saat dibuka kembali
- **Offline-Ready** — Bisa dipakai tanpa koneksi internet setelah pertama kali dibuka
- **Ekspor Data** — Unduh seluruh data sesi dalam format JSON

## Cara Pakai

### 1. Mulai Menyusui
Tekan tombol play di halaman utama. Stopwatch akan berjalan untuk menghitung durasi sesi.

### 2. Pilih Sisi & Selesai
Pilih sisi payudara (kiri/kanan/keduanya), tambahkan catatan jika perlu, lalu tekan tombol selesai. Sesi tersimpan dan countdown ke sesi berikutnya otomatis dimulai.

### 3. Atur Pengingat
Buka halaman **Pengaturan** untuk mengatur interval pengingat. Aktifkan notifikasi agar mendapat pemberitahuan saat waktunya menyusui.

### 4. Aktifkan Plan Mode
Pilih salah satu plan di halaman **Pengaturan** sesuai kebutuhan bayi. Interval dan target harian akan otomatis menyesuaikan.

### 5. Install ke Homescreen
Buka aplikasi di browser, lalu gunakan opsi "Add to Home Screen" / "Install App" untuk memasang aplikasi seperti native app.

## Tech Stack

- Vue 3 + TypeScript + Composition API
- Tailwind CSS v4
- Pinia (state management)
- IndexedDB (penyimpanan sesi)
- Vite + vite-plugin-pwa (PWA & offline support)

## Development

```bash
# Install dependencies
npm install

# Jalankan dev server (port 6401)
npm run dev

# Build untuk production
npm run build

# Preview hasil build
npm run preview
```

## Penyimpanan Data

Semua data tersimpan di browser (IndexedDB & localStorage). Tidak ada data yang dikirim ke server. Jika ingin memindahkan data, gunakan fitur **Ekspor Data** di halaman Pengaturan.
