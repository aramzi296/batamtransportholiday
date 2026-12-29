# Batam Transport Holiday - Next.js Platform

Layanan transportasi dan wisata terpercaya di Batam (Batam Transport Holiday), kini menggunakan platform Next.js.

## Fitur
- **Next.js 16** dengan App Router
- **Tailwind CSS v4** untuk styling premium
- **Framer Motion** untuk animasi modern
- **Lucide React** untuk ikonografi
- Lini Bisnis: Transportasi, Paket Wisata, Hotel, dan Kuliner.

## Cara Menjalankan
1. Pastikan Node.js terinstall.
2. Jalankan `npm install`.
3. Jalankan `npm run dev` untuk mode development.
4. Buka [http://localhost:3000](http://localhost:3000).

## Deployment Standalone di VPS
Build paket pada mesin Linux dengan arsitektur yang sama seperti server produksi. Folder hasil build mencakup server, dependensi runtime yang diperlukan, dan aset statis; server tidak perlu menjalankan `npm install`.

```bash
# Di mesin build
npm ci
npm run build
```

Pindahkan **isi** folder `.next/standalone` ke server (atau arsipkan folder tersebut lalu ekstrak di server). Pastikan server menggunakan Node.js 20.9 atau lebih baru. Jalankan:

```bash
cd /path/ke/folder-deploy
PORT=3001 node server.js
```

Di aaPanel, buat proyek Node.js dengan **Project Path** ke folder deploy dan **Run Command** `node server.js`. Atur port ke `3001` serta aktifkan boot otomatis. Atur `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, dan `SMTP_PASS` di konfigurasi environment proyek; `.env` dari mesin build tidak disertakan. File `src/data/settings.json` harus tetap ada dan dapat ditulis oleh proses Node.js agar API pengaturan dapat menyimpan perubahan.

Untuk memperbarui aplikasi, build ulang paket pada mesin build, pindahkan hasil `.next/standalone` terbaru ke server, lalu restart proses aplikasi.

## Struktur Folder

- `src/app`: Routing dan layout.
- `src/components`: Komponen UI modular.
- `public/images`: Aset gambar layanan.
