# bfc

Website **Bali Fantastic Cycling** dibangun menggunakan Next.js (App Router) dan Tailwind CSS, lengkap dengan panel admin tersembunyi untuk mengelola logo, favicon, gambar Hero, Tour Highlights, Photo Gallery, banner halaman, nomor WhatsApp, dan tautan sosial media.

## Menjalankan Lokal

```bash
npm install
cp .env.example .env.local
# Sesuaikan ADMIN_USERNAME, ADMIN_PASSWORD, dan SESSION_SECRET di .env.local
npm run dev
```

## Akses Admin Panel

- Login: `/login`
- Dashboard Admin: `/admin` (tombol login disembunyikan dari navbar)
