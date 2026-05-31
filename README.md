<-----> 📚 CRUD Siswa - Aplikasi Manajemen Data Siswa

Aplikasi web full-stack untuk mengelola data siswa dengan fitur Create, Read, Update, dan Delete (CRUD). Dibangun dengan React di frontend dan Express.js di backend.

---

<-----> 🎯 Fitur Utama

✅ **Tambah Siswa** - Menambahkan data siswa baru ke database  
✅ **Lihat Daftar Siswa** - Menampilkan semua data siswa dalam tabel  
✅ **Edit Siswa** - Mengubah informasi siswa yang sudah ada  
✅ **Hapus Siswa** - Menghapus data siswa dari database  
✅ **Responsive Design** - Tampilan yang baik di berbagai ukuran layar  
✅ **Alert Notifications** - Notifikasi untuk setiap aksi yang dilakukan  

---

<-----> 🏗️ Arsitektur Proyek

```
crud-siswa/
├── backend/                 # Server Express.js
│   ├── routes/
│   │   └── siswaRoutes.js  # API endpoints untuk siswa
│   ├── db.js               # Konfigurasi database MySQL
│   ├── server.js           # Entry point server
│   └── package.json        # Dependencies backend
│
└── frontend/               # Aplikasi React + Vite
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx           # Halaman utama - daftar siswa
    │   │   ├── TambahSiswa.jsx    # Form tambah siswa
    │   │   ├── EditSiswa.jsx      # Form edit siswa
    │   │   └── HapusSiswa.jsx     # Halaman konfirmasi hapus
    │   ├── App.jsx         # Routing utama
    │   ├── main.jsx        # Entry point React
    │   └── index.css       # Styling global
    └── package.json        # Dependencies frontend
```

---

<-----> 🛠️ Tech Stack

<-----> Backend
- **Express.js** - Web framework untuk Node.js
- **MySQL** - Database relasional
- **CORS** - Cross-Origin Resource Sharing
- **Nodemon** - Auto-reload development server

<-----> Frontend
- **React 19** - UI library
- **Vite** - Build tool dan dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client untuk API calls
- **SweetAlert** - Beautiful alert notifications

---

<-----> 📋 Persyaratan Sistem

- **Node.js** v14 atau lebih tinggi
- **npm** atau **yarn**
- **MySQL** server berjalan
- **Git** (opsional)

---

<-----> 🚀 Instalasi & Setup

<-----> 1. Clone Repository
```bash
git clone <repository-url>
cd crud-siswa
```

<-----> 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Konfigurasi database di db.js
# Sesuaikan host, user, password, dan database name

# Jalankan server
npm run dev
```

Server akan berjalan di `http://localhost:3000`

<-----> 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

---

<-----> 📡 API Endpoints

### Base URL: `http://localhost:3000/siswa`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/` | Ambil semua data siswa |
| GET | `/:id` | Ambil data siswa berdasarkan ID |
| POST | `/` | Tambah siswa baru |
| PUT | `/:id` | Update data siswa |
| DELETE | `/:id` | Hapus data siswa |

<-----> Contoh Request

**Tambah Siswa (POST)**
```json
{
  "nama": "John Doe",
  "email": "john@example.com",
  "kelas": "XII A",
  "no_telepon": "081234567890"
}
```

**Update Siswa (PUT)**
```json
{
  "nama": "Jane Doe",
  "email": "jane@example.com",
  "kelas": "XII B",
  "no_telepon": "081234567891"
}
```

---

<-----> 🎨 Tampilan Aplikasi

<-----> Halaman Utama (Home)
Menampilkan daftar semua siswa dalam format tabel dengan tombol Edit dan Hapus.

```
┌─────────────────────────────────────────────────────┐
│  DAFTAR SISWA                                       │
├─────────────────────────────────────────────────────┤
│ No │ Nama      │ Email          │ Kelas  │ Aksi    │
├─────────────────────────────────────────────────────┤
│ 1  │ John Doe  │ john@email.com │ XII A  │ ✏️ 🗑️  │
│ 2  │ Jane Doe  │ jane@email.com │ XII B  │ ✏️ 🗑️  │
└─────────────────────────────────────────────────────┘
```

<-----> Halaman Tambah Siswa
Form untuk memasukkan data siswa baru dengan validasi input.

<-----> Halaman Edit Siswa
Form untuk mengubah data siswa yang sudah ada.

<-----> Halaman Hapus Siswa
Konfirmasi sebelum menghapus data siswa.

---

<-----> 📝 Struktur Database

<-----> Tabel: `siswa`

```sql
CREATE TABLE siswa (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  kelas VARCHAR(50) NOT NULL,
  no_telepon VARCHAR(15),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

<-----> 🔧 Konfigurasi Database

Edit file `backend/db.js`:

```javascript
const mysql = require('mysql');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'crud_siswa'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('Database connected!');
});

module.exports = connection;
```

---

<-----> 🚦 Menjalankan Aplikasi

<-----> Terminal 1 - Backend
```bash
cd backend
npm run dev
```

<-----> Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

Buka browser dan akses: `http://localhost:5173`

---

<-----> 📦 Build untuk Production

<-----> Frontend
```bash
cd frontend
npm run build
```

Output akan tersimpan di folder `dist/`

<-----> Backend
Pastikan semua dependencies terinstall dan database sudah dikonfigurasi dengan benar.

---

<-----> 🐛 Troubleshooting

<-----> Error: "Cannot find module 'express'"
```bash
cd backend
npm install
```

<-----> Error: "Connection refused" (Database)
- Pastikan MySQL server sudah berjalan
- Periksa konfigurasi database di `backend/db.js`
- Pastikan database `crud_siswa` sudah dibuat

<-----> Error: "Port 3000 already in use"
```bash
# Ubah port di backend/server.js
app.listen(3001, () => {
  console.log('Server is running on port 3001');
});
```

<-----> Error: "CORS error"
- Pastikan backend sudah menjalankan CORS middleware
- Periksa URL frontend di axios configuration

---

<-----> 📚 Dokumentasi Tambahan

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MySQL Documentation](https://dev.mysql.com/doc)
- [Vite Guide](https://vitejs.dev)
- [React Router](https://reactrouter.com)

---

<-----> 👨‍💻 Kontribusi

Silakan fork repository ini dan buat pull request untuk kontribusi.

---

<-----> 📄 Lisensi

Proyek ini menggunakan lisensi ISC.

---

<-----> 📞 Kontak & Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.

---

**Dibuat dengan ❤️ menggunakan React & Express.js**
