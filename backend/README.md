# CRUD Siswa — Backend

Backend sederhana untuk aplikasi CRUD siswa menggunakan Node.js, Express, dan MySQL.

**Ringkasan**
- API menyediakan endpoint untuk membuat, membaca, memperbarui, dan menghapus data siswa.
- Basis kode minimal: `server.js`, `db.js`, `routes/siswaRoutes.js`.

**Prerequisites**
- Node.js (v16+)
- MySQL running locally
- npm

**Instalasi & Jalankan**
1. Pasang dependensi:

```bash
npm install
```

2. Atur variabel environment (contoh PowerShell):

```powershell
$env:DB_HOST = 'localhost'
$env:DB_USER = 'root'
$env:DB_PASSWORD = 'your_db_password'
$env:DB_NAME = 'siswa'
```

3. Jalankan server:

```bash
node server.js
# atau untuk dev dengan nodemon
npm run dev
```

Server mendengarkan pada port 3000 secara default.

**Konfigurasi Database**
- File koneksi: `db.js` — menggunakan `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` dari environment.
- Contoh SQL untuk membuat database dan user (jalankan di MySQL):

```sql
CREATE DATABASE siswa;
CREATE USER 'sekolah'@'localhost' IDENTIFIED BY 'your_db_password';
GRANT ALL PRIVILEGES ON siswa.* TO 'sekolah'@'localhost';
FLUSH PRIVILEGES;
```

Jika Anda melihat error `ER_ACCESS_DENIED_ERROR`, periksa bahwa `DB_USER` dan `DB_PASSWORD` sudah benar dan user MySQL sudah dibuat.

**Endpoint API**
Base path: `/siswa`
- POST `/siswa/` — buat siswa
  - Body JSON: `{ "nama": "...", "kelas": "...", "alamat": "..." }`
- GET `/siswa/` — daftar semua siswa
- GET `/siswa/:id` — ambil siswa berdasarkan `id`
- PUT `/siswa/:id` — perbarui siswa
  - Body JSON: `{ "nama": "...", "kelas": "...", "alamat": "..." }`
- DELETE `/siswa/:id` — hapus siswa

Contoh pemanggilan (curl):

```bash
curl -X POST http://localhost:3000/siswa/ -H "Content-Type: application/json" -d '{"nama":"Andi","kelas":"10A","alamat":"Jakarta"}'
```

**File penting**
- `server.js` — entry point, mount routes, middleware CORS & JSON
- `db.js` — koneksi MySQL (gunakan env vars)
- `routes/siswaRoutes.js` — definisi endpoint CRUD
- `package.json` — script `dev` untuk `nodemon`

**Troubleshooting singkat**
- Error akses DB: set `DB_PASSWORD` atau periksa user MySQL.
- Server tidak jalan: pastikan port 3000 belum dipakai.

Jika mau, saya bisa menambahkan `.env` + contoh `.env.example` atau petunjuk setup database otomatis.
