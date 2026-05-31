<-----> 🏗️ Arsitektur Sistem CRUD Siswa

<-----> Diagram Alur Aplikasi

```
┌─────────────────────────────────────────────────────────────────┐
│                     APLIKASI CRUD SISWA                         │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                          │
│                    http://localhost:5173                         │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐             │
│  │   Home      │  │ TambahSiswa  │  │ EditSiswa    │             │
│  │  (Daftar)   │  │  (Form Add)  │  │  (Form Edit) │             │
│  └─────────────┘  └──────────────┘  └──────────────┘             │
│         │                │                │                      │
│         └────────────────┼────────────────┘                      │
│                          │                                       │
│                    ┌─────▼──────┐                                │
│                    │   Axios    │                                │
│                    │  (HTTP)    │                                │
│                    └─────┬──────┘                                │
│                          │                                       │
└──────────────────────────┼───────────────────────────────────────┘
                           │
                    HTTP Requests/Responses
                           │
┌──────────────────────────┼───────────────────────────────────────┐
│                          │                                       │
│                    ┌─────▼──────┐                                │
│                    │   Express  │                                │
│                    │   Router   │                                │
│                    └─────┬──────┘                                │
│                          │                                       │
│  ┌───────────────────────┼───────────────────────┐               │
│  │                       │                       │               │
│  ▼                       ▼                       ▼               │
│ GET /siswa          POST /siswa            PUT /siswa/:id        │
│ GET /siswa/:id      DELETE /siswa/:id                            │
│                                                                  │
│                    BACKEND (Express.js)                          │
│                    http://localhost:3000                         │
│                                                                  │
│                    ┌──────────────┐                              │
│                    │   Database   │                              │
│                    │   (MySQL)    │                              │
│                    └──────────────┘                              │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

<-----> Alur Data CRUD

<-----> 1. CREATE (Tambah Siswa)
```         
                                 User Input Form
                                        │
                                        ▼
                             Validasi Input (Frontend)
                                        │
                                        ▼
                               POST /siswa (Axios)
                                        │
                                        ▼
                                 Express Router
                                        │
                                        ▼
                                 Validasi Server
                                        │
                                        ▼
                                INSERT ke Database
                                        │
                                        ▼
                                 Response Success
                                        │
                                        ▼
                              SweetAlert Notification
                                        │
                                        ▼
                                 Redirect ke Home
                                    ```

<-----> 2. READ (Lihat Daftar)
```
Home Component Mount
      │
      ▼
GET /siswa (Axios)
      │
      ▼
Express Router
      │
      ▼
SELECT dari Database
      │
      ▼
Return JSON Array
      │
      ▼
Render Tabel Siswa
```

<-----> 3. UPDATE (Edit Siswa)
```
Click Edit Button
      │
      ▼
Navigate ke /edit/:id
      │
      ▼
GET /siswa/:id (Fetch Data)
      │
      ▼
Populate Form
      │
      ▼
User Edit Data
      │
      ▼
PUT /siswa/:id (Submit)
      │
      ▼
Express Router
      │
      ▼
UPDATE Database
      │
      ▼
Response Success
      │
      ▼
Redirect ke Home
```

<-----> 4. DELETE (Hapus Siswa)
```
Click Hapus Button
      │
      ▼
Navigate ke /hapus/:id
      │
      ▼
Konfirmasi Dialog
      │
      ▼
DELETE /siswa/:id
      │
      ▼
Express Router
      │
      ▼
DELETE dari Database
      │
      ▼
Response Success
      │
      ▼
Redirect ke Home
```

---

<-----> Struktur Folder Detail

```
crud-siswa/
│
├── backend/
│   ├── routes/
│   │   └── siswaRoutes.js
│   │       ├── GET /siswa          → Ambil semua siswa
│   │       ├── GET /siswa/:id      → Ambil siswa by ID
│   │       ├── POST /siswa         → Tambah siswa
│   │       ├── PUT /siswa/:id      → Update siswa
│   │       └── DELETE /siswa/:id   → Hapus siswa
│   │
│   ├── db.js                       → Koneksi MySQL
│   ├── server.js                   → Express app setup
│   ├── package.json                → Dependencies
│   └── node_modules/               → Installed packages
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx            → Daftar siswa + tabel
│   │   │   ├── TambahSiswa.jsx     → Form tambah
│   │   │   ├── EditSiswa.jsx       → Form edit
│   │   │   └── HapusSiswa.jsx      → Konfirmasi hapus
│   │   │
│   │   ├── App.jsx                 → Router setup
│   │   ├── main.jsx                → React entry point
│   │   ├── index.css               → Global styles
│   │   └── assets/                 → Images & icons
│   │
│   ├── public/                     → Static files
│   ├── package.json                → Dependencies
│   ├── vite.config.js              → Vite config
│   └── node_modules/               → Installed packages
│
├── .git/                           → Git repository
└── README.md                       → Dokumentasi
```

---

<-----> Komponen React

<-----> Home.jsx
- Menampilkan daftar semua siswa
- Fetch data dari API GET /siswa
- Tombol Edit dan Hapus untuk setiap siswa
- Tombol Tambah Siswa

<-----> TambahSiswa.jsx
- Form input untuk data siswa baru
- Validasi input
- Submit ke API POST /siswa
- Redirect ke Home setelah sukses

<-----> EditSiswa.jsx
- Fetch data siswa berdasarkan ID dari URL
- Form pre-filled dengan data siswa
- Submit ke API PUT /siswa/:id
- Redirect ke Home setelah sukses

<-----> HapusSiswa.jsx
- Konfirmasi sebelum menghapus
- Submit ke API DELETE /siswa/:id
- Redirect ke Home setelah sukses

---

<-----> Database Schema

```sql
┌─────────────────────────────────────┐
│           Tabel: siswa              │
├─────────────────────────────────────┤
│ id (INT, PK, AUTO_INCREMENT)        │
│ nama (VARCHAR(100), NOT NULL)       │
│ email (VARCHAR(100), NOT NULL)      │
│ kelas (VARCHAR(50), NOT NULL)       │
│ no_telepon (VARCHAR(15))            │
│ created_at (TIMESTAMP)              │
│ updated_at (TIMESTAMP)              │
└─────────────────────────────────────┘
```

---

<-----> Request/Response Examples

<-----> GET /siswa
**Response:**
```json
[
  {
    "id": 1,
    "nama": "John Doe",
    "email": "john@example.com",
    "kelas": "XII A",
    "no_telepon": "081234567890",
    "created_at": "2024-01-15 10:30:00",
    "updated_at": "2024-01-15 10:30:00"
  },
  {
    "id": 2,
    "nama": "Jane Doe",
    "email": "jane@example.com",
    "kelas": "XII B",
    "no_telepon": "081234567891",
    "created_at": "2024-01-16 11:45:00",
    "updated_at": "2024-01-16 11:45:00"
  }
]
```

<-----> POST /siswa
**Request:**
```json
{
  "nama": "Ahmad Rizki",
  "email": "ahmad@example.com",
  "kelas": "XII C",
  "no_telepon": "081234567892"
}
```

**Response:**
```json
{
  "message": "Siswa berhasil ditambahkan",
  "id": 3
}
```

<-----> PUT /siswa/:id
**Request:**
```json
{
  "nama": "Ahmad Rizki Updated",
  "email": "ahmad.updated@example.com",
  "kelas": "XII D",
  "no_telepon": "081234567893"
}
```

**Response:**
```json
{
  "message": "Siswa berhasil diupdate"
}
```

<-----> DELETE /siswa/:id
**Response:**
```json
{
  "message": "Siswa berhasil dihapus"
}
```

---

<-----> Teknologi & Library

<-----> Backend
- **Express.js** - Web framework
- **MySQL** - Database
- **CORS** - Cross-origin requests
- **Nodemon** - Development auto-reload

<-----> Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **SweetAlert** - Notifications

---

<-----> Deployment Checklist

- [ ] Database MySQL sudah setup
- [ ] Environment variables dikonfigurasi
- [ ] Backend dependencies terinstall
- [ ] Frontend dependencies terinstall
- [ ] API endpoints sudah ditest
- [ ] Frontend build sudah ditest
- [ ] CORS configuration sudah benar
- [ ] Database connection string sudah benar
- [ ] Error handling sudah implemented
- [ ] Logging sudah implemented

