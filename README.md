# ZasainAja Partner

Frontend mobile-first untuk mitra ZasainAja.id menggunakan Vue 3 (JavaScript), Vue Router, Tailwind CSS, dan Vite. Tidak menggunakan TypeScript, Ionic, atau framework backend.

## Kebutuhan
- Node.js 20+
- npm

## Menjalankan
```bash
npm install
cp .env.example .env
npm run dev
```

## Build untuk Android WebView
```bash
npm run build
```
Hasil build berada di folder `dist/`. Salin seluruh isi folder `dist` ke assets/source web Android WebView. Konfigurasi Vite memakai `base: './'` agar asset memakai path relatif.

## Mode demo dan API
Secara default `VITE_DEMO_MODE=true`, sehingga aplikasi berjalan dengan data contoh dan tidak membutuhkan backend. Untuk menghubungkan API:
1. Ubah `VITE_DEMO_MODE=false`.
2. Atur `VITE_API_BASE_URL` di `.env`.
3. Sesuaikan endpoint/payload pada `src/services/api.js` dengan kontrak backend yang sebenarnya.

Header autentikasi menggunakan `Authorization: Bearer <token>`. Token demo disimpan di `localStorage`; untuk produksi pada Android WebView, pertimbangkan penyimpanan token melalui Android bridge/secure storage dan jangan menyimpan secret di frontend.

## Catatan integrasi backend
- `POST /login` diasumsikan mengembalikan `{ data: { access_token, user, partner } }` atau `{ access_token, user, partner }`.
- Dashboard memakai `GET /partner/dashboard`.
- CRUD layanan memakai `/services`, kategori `/categories`.
- Portofolio memakai `/portfolios` dengan `multipart/form-data`.
- Percakapan memakai `/conversations` dan `/conversations/{id}`.
- Penawaran pekerjaan dibuat melalui `POST /tasks`.
- Aksi pekerjaan memakai endpoint `/tasks/{id}/start`, `/completion-request`, dan endpoint customer-side tidak tersedia di aplikasi mitra.
- Ulasan `/reviews`, notifikasi `/notifications`, profil `/partner/profile`.

Pastikan backend memvalidasi status approval mitra, kepemilikan resource, role, dan transisi status. UI bukan pengganti validasi backend.

## Modul
M-01 Splash/Onboarding, M-02 Login, M-03 Dashboard, M-04–07 layanan, M-08–10 portofolio, M-11–12 chat, M-13 penawaran pekerjaan, M-14–15 pekerjaan, M-16 ulasan, M-17–19 profil/ubah password, M-20 notifikasi, M-21 logout.

## Batasan MVP frontend
Aplikasi ini adalah starter frontend yang dapat dibuild. Integrasi realtime chat, push notification native, upload native camera/gallery, refresh-token flow, dan keputusan kontrak API final memerlukan dukungan backend serta Android WebView/bridge.
