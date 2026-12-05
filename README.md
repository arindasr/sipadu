# SIPADU

**Sistem Informasi Pengaduan Desa** untuk **Desa Kopo, Kecamatan Cisarua, Kabupaten Bogor, Provinsi Jawa Barat**.

SIPADU adalah aplikasi pengaduan masyarakat berbasis frontend yang dapat digunakan tanpa membuat akun. Warga dapat mengirim pengaduan secara terbuka atau anonim, menerima nomor tiket unik, lalu melacak status pengaduan menggunakan nomor tersebut.

## Fitur

- Landing page dengan identitas wilayah Desa Kopo.
- Form pengaduan tanpa login/registrasi.
- Pilihan identitas terbuka atau anonim.
- Upload maksimal 3 bukti foto (JPG, JPEG, PNG, WEBP).
- Nomor tiket unik dengan tombol salin.
- Halaman konfirmasi pengaduan berhasil.
- Pelacakan dan detail pengaduan berdasarkan nomor tiket.
- Penyimpanan simulasi menggunakan `localStorage`.

## Teknologi

- React + TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

## Menjalankan Aplikasi

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Catatan

Seluruh data pengaduan disimpan di browser melalui `localStorage`. Tidak ada backend, database, halaman admin, maupun halaman kepala desa. Nomor tiket contoh yang tersedia di data awal dapat digunakan untuk mencoba fitur pelacakan.
