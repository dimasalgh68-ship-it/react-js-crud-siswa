<-----> 📚 LEARNING - Panduan Pembelajaran CRUD Siswa

Dokumen ini dirancang untuk membantu developer baru memahami konsep dan implementasi aplikasi CRUD Siswa. Kami akan membahas teori, praktik, dan best practices.

---

<-----> 📖 Daftar Isi

1. [Konsep Dasar CRUD](#konsep-dasar-crud)
2. [Arsitektur Client-Server](#arsitektur-client-server)
3. [Frontend - React Fundamentals](#frontend---react-fundamentals)
4. [Backend - Express.js Fundamentals](#backend---expressjs-fundamentals)
5. [Database - MySQL Basics](#database---mysql-basics)
6. [Alur Aplikasi Step-by-Step](#alur-aplikasi-step-by-step)
7. [Best Practices](#best-practices)
8. [Troubleshooting & Debugging](#troubleshooting--debugging)
9. [Latihan & Challenges](#latihan--challenges)

---

<-----> 🎯 Konsep Dasar CRUD

CRUD adalah singkatan dari empat operasi dasar pada data:

<-----> CREATE (Membuat)
- Menambahkan data baru ke database
- HTTP Method: **POST**
- Contoh: Menambah siswa baru

```javascript
// Frontend - Mengirim data baru
const newStudent = {
  nama: "Ahmad Rizki",
  email: "ahmad@example.com",
  kelas: "XII A",
  no_telepon: "081234567890"
};

axios.post('http://localhost:3000/siswa', newStudent)
  .then(response => console.log('Siswa berhasil ditambahkan'))
  .catch(error => console.log('Error:', error));
```

```javascript
// Backend - Menerima dan menyimpan data
app.post('/siswa', (req, res) => {
  const { nama, email, kelas, no_telepon } = req.body;
  
  const query = 'INSERT INTO siswa (nama, email, kelas, no_telepon) VALUES (?, ?, ?, ?)';
  connection.query(query, [nama, email, kelas, no_telepon], (err, result) => {
    if (err) {
      res.status(500).json({ message: 'Error', error: err });
    } else {
      res.json({ message: 'Siswa berhasil ditambahkan', id: result.insertId });
    }
  });
});
```

<-----> READ (Membaca)
- Mengambil data dari database
- HTTP Method: **GET**
- Contoh: Menampilkan daftar semua siswa

```javascript
// Frontend - Mengambil data
useEffect(() => {
  axios.get('http://localhost:3000/siswa')
    .then(response => {
      setSiswaList(response.data);
    })
    .catch(error => console.log('Error:', error));
}, []);
```

```javascript
// Backend - Mengirim data
app.get('/siswa', (req, res) => {
  const query = 'SELECT * FROM siswa';
  connection.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ message: 'Error', error: err });
    } else {
      res.json(results);
    }
  });
});
```

<-----> UPDATE (Mengubah)
- Memodifikasi data yang sudah ada
- HTTP Method: **PUT** atau **PATCH**
- Contoh: Mengubah informasi siswa

```javascript
// Frontend - Mengirim data yang diubah
const updatedStudent = {
  nama: "Ahmad Rizki Updated",
  email: "ahmad.new@example.com",
  kelas: "XII B",
  no_telepon: "081234567891"
};

axios.put(`http://localhost:3000/siswa/${id}`, updatedStudent)
  .then(response => console.log('Siswa berhasil diupdate'))
  .catch(error => console.log('Error:', error));
```

```javascript
// Backend - Mengupdate data
app.put('/siswa/:id', (req, res) => {
  const { id } = req.params;
  const { nama, email, kelas, no_telepon } = req.body;
  
  const query = 'UPDATE siswa SET nama=?, email=?, kelas=?, no_telepon=? WHERE id=?';
  connection.query(query, [nama, email, kelas, no_telepon, id], (err, result) => {
    if (err) {
      res.status(500).json({ message: 'Error', error: err });
    } else {
      res.json({ message: 'Siswa berhasil diupdate' });
    }
  });
});
```

<-----> DELETE (Menghapus)
- Menghapus data dari database
- HTTP Method: **DELETE**
- Contoh: Menghapus siswa

```javascript
// Frontend - Mengirim permintaan hapus
axios.delete(`http://localhost:3000/siswa/${id}`)
  .then(response => console.log('Siswa berhasil dihapus'))
  .catch(error => console.log('Error:', error));
```

```javascript
// Backend - Menghapus data
app.delete('/siswa/:id', (req, res) => {
  const { id } = req.params;
  
  const query = 'DELETE FROM siswa WHERE id=?';
  connection.query(query, [id], (err, result) => {
    if (err) {
      res.status(500).json({ message: 'Error', error: err });
    } else {
      res.json({ message: 'Siswa berhasil dihapus' });
    }
  });
});
```

---

<-----> 🏗️ Arsitektur Client-Server

Aplikasi ini menggunakan arsitektur **Client-Server** dengan pemisahan yang jelas:

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Frontend)                    │
│                   React + Vite + Axios                  │
│                                                         │
│  - User Interface                                       │
│  - Form Input                                           │
│  - Data Display                                         │
│  - HTTP Requests                                        │
└─────────────────────────────────────────────────────────┘
                            │
                    HTTP/REST API
                            │
┌─────────────────────────────────────────────────────────┐
│                   SERVER (Backend)                      │
│                  Express.js + Node.js                   │
│                                                         │
│  - API Endpoints                                        │
│  - Business Logic                                       │
│  - Database Queries                                     │
│  - Error Handling                                       │
└─────────────────────────────────────────────────────────┘
                            │
                    SQL Queries
                            │
┌─────────────────────────────────────────────────────────┐
│                   DATABASE (MySQL)                      │
│                                                         │
│  - Data Storage                                         │
│  - Data Retrieval                                       │
│  - Data Modification                                    │
└─────────────────────────────────────────────────────────┘
```

<-----> Keuntungan Arsitektur Ini:

✅ **Separation of Concerns** - Frontend dan Backend terpisah
✅ **Scalability** - Mudah untuk scale masing-masing layer
✅ **Reusability** - Backend API bisa digunakan oleh multiple clients
✅ **Maintainability** - Lebih mudah untuk maintain dan debug
✅ **Security** - Validasi bisa dilakukan di server

---

<-----> 💻 Frontend - React Fundamentals

<-----> Apa itu React?

React adalah library JavaScript untuk membangun user interface dengan komponen yang reusable. Konsep utama:

1. **Components** - Blok UI yang dapat digunakan kembali
2. **JSX** - Syntax untuk menulis HTML di JavaScript
3. **State** - Data yang bisa berubah dan trigger re-render
4. **Props** - Data yang dikirim dari parent ke child component
5. **Hooks** - Fungsi untuk menggunakan state dan lifecycle

<-----> Contoh Component Sederhana

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  // State untuk menyimpan daftar siswa
  const [siswaList, setSiswaList] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect untuk fetch data saat component mount
  useEffect(() => {
    fetchSiswa();
  }, []);

  // Fungsi untuk mengambil data siswa
  const fetchSiswa = async () => {
    try {
      const response = await axios.get('http://localhost:3000/siswa');
      setSiswaList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  // Render component
  return (
    <div>
      <h1>Daftar Siswa</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Kelas</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {siswaList.map((siswa, index) => (
              <tr key={siswa.id}>
                <td>{index + 1}</td>
                <td>{siswa.nama}</td>
                <td>{siswa.email}</td>
                <td>{siswa.kelas}</td>
                <td>
                  <button>Edit</button>
                  <button>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Home;
```

<-----> React Hooks yang Digunakan

**useState** - Mengelola state lokal
```javascript
const [siswaList, setSiswaList] = useState([]);
// siswaList = nilai state
// setSiswaList = fungsi untuk update state
// [] = initial value
```

**useEffect** - Menjalankan side effects (fetch data, subscribe, dll)
```javascript
useEffect(() => {
  // Kode yang dijalankan setelah render
  fetchSiswa();
}, []); // [] = dependency array (hanya jalankan sekali saat mount)
```

<-----> React Router - Navigasi

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TambahSiswa from './pages/TambahSiswa';
import EditSiswa from './pages/EditSiswa';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tambah" element={<TambahSiswa />} />
        <Route path="/edit/:id" element={<EditSiswa />} />
      </Routes>
    </BrowserRouter>
  );
}
```

---

<-----> 🖥️ Backend - Express.js Fundamentals

<-----> Apa itu Express.js?

Express.js adalah framework minimal dan fleksibel untuk Node.js yang menyediakan fitur untuk web dan mobile applications.

<-----> Struktur Server Dasar

```javascript
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors()); // Izinkan cross-origin requests
app.use(express.json()); // Parse JSON body

// Routes
app.get('/siswa', (req, res) => {
  // Handle GET request
  res.json({ message: 'Get all siswa' });
});

app.post('/siswa', (req, res) => {
  // Handle POST request
  const data = req.body;
  res.json({ message: 'Siswa created', data });
});

app.put('/siswa/:id', (req, res) => {
  // Handle PUT request
  const { id } = req.params;
  const data = req.body;
  res.json({ message: 'Siswa updated', id, data });
});

app.delete('/siswa/:id', (req, res) => {
  // Handle DELETE request
  const { id } = req.params;
  res.json({ message: 'Siswa deleted', id });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

<-----> HTTP Methods

| Method | Tujuan | Idempotent | Safe |
|--------|--------|-----------|------|
| GET | Mengambil data | Ya | Ya |
| POST | Membuat data baru | Tidak | Tidak |
| PUT | Mengubah seluruh resource | Ya | Tidak |
| PATCH | Mengubah sebagian resource | Tidak | Tidak |
| DELETE | Menghapus data | Ya | Tidak |

<-----> Request & Response

```javascript
// Request dari client
{
  method: 'POST',
  url: 'http://localhost:3000/siswa',
  headers: {
    'Content-Type': 'application/json'
  },
  body: {
    nama: 'John Doe',
    email: 'john@example.com',
    kelas: 'XII A',
    no_telepon: '081234567890'
  }
}

// Response dari server
{
  status: 200,
  headers: {
    'Content-Type': 'application/json'
  },
  body: {
    message: 'Siswa berhasil ditambahkan',
    id: 1
  }
}
```

<-----> Status Codes

| Code | Meaning | Contoh |
|------|---------|--------|
| 200 | OK | Request berhasil |
| 201 | Created | Resource berhasil dibuat |
| 400 | Bad Request | Data tidak valid |
| 404 | Not Found | Resource tidak ditemukan |
| 500 | Server Error | Error di server |

---

<-----> 🗄️ Database - MySQL Basics

<-----> Apa itu MySQL?

MySQL adalah database relasional yang menyimpan data dalam bentuk tabel dengan baris dan kolom.

<-----> Tabel Siswa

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

<-----> SQL Queries

**SELECT - Mengambil data**
```sql
-- Ambil semua siswa
SELECT * FROM siswa;

-- Ambil siswa dengan ID tertentu
SELECT * FROM siswa WHERE id = 1;

-- Ambil nama dan email saja
SELECT nama, email FROM siswa;

-- Ambil siswa dengan kelas XII A
SELECT * FROM siswa WHERE kelas = 'XII A';
```

**INSERT - Menambah data**
```sql
INSERT INTO siswa (nama, email, kelas, no_telepon)
VALUES ('John Doe', 'john@example.com', 'XII A', '081234567890');
```

**UPDATE - Mengubah data**
```sql
UPDATE siswa
SET nama = 'Jane Doe', email = 'jane@example.com'
WHERE id = 1;
```

**DELETE - Menghapus data**
```sql
DELETE FROM siswa WHERE id = 1;
```

<-----> Koneksi MySQL di Node.js

```javascript
const mysql = require('mysql');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'crud_siswa'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    return;
  }
  console.log('Connected to database');
});

// Query dengan prepared statement (aman dari SQL injection)
const query = 'SELECT * FROM siswa WHERE id = ?';
connection.query(query, [1], (err, results) => {
  if (err) throw err;
  console.log(results);
});

module.exports = connection;
```

---

<-----> 🔄 Alur Aplikasi Step-by-Step

<-----> Scenario: Menambah Siswa Baru

**Step 1: User membuka halaman Tambah Siswa**
```
User klik tombol "Tambah Siswa"
        ↓
React Router navigate ke /tambah
        ↓
Component TambahSiswa di-render
```

**Step 2: User mengisi form**
```
User input:
- Nama: "Ahmad Rizki"
- Email: "ahmad@example.com"
- Kelas: "XII A"
- No Telepon: "081234567890"
        ↓
State di-update dengan data form
```

**Step 3: User submit form**
```
User klik tombol "Simpan"
        ↓
Validasi input di frontend
        ↓
Axios POST ke http://localhost:3000/siswa
```

**Step 4: Backend menerima request**
```
Express router menerima POST /siswa
        ↓
Extract data dari req.body
        ↓
Validasi data di server
```

**Step 5: Backend simpan ke database**
```
Jalankan query INSERT
        ↓
Database menyimpan data
        ↓
Return response dengan ID baru
```

**Step 6: Frontend menerima response**
```
Axios .then() dipanggil
        ↓
SweetAlert tampilkan "Berhasil ditambahkan"
        ↓
Navigate ke halaman Home
```

**Step 7: Halaman Home di-refresh**
```
useEffect fetch data terbaru
        ↓
Axios GET /siswa
        ↓
Backend query SELECT * FROM siswa
        ↓
Tabel di-update dengan data terbaru
```

---

<-----> ✅ Best Practices

<-----> Frontend Best Practices

1. **Validasi Input**
```javascript
const validateForm = (data) => {
  if (!data.nama || data.nama.trim() === '') {
    return { valid: false, message: 'Nama harus diisi' };
  }
  if (!data.email || !data.email.includes('@')) {
    return { valid: false, message: 'Email tidak valid' };
  }
  return { valid: true };
};
```

2. **Error Handling**
```javascript
try {
  const response = await axios.post('/siswa', data);
  console.log('Success:', response.data);
} catch (error) {
  if (error.response) {
    // Server responded with error status
    console.error('Error:', error.response.data);
  } else if (error.request) {
    // Request made but no response
    console.error('No response from server');
  } else {
    // Error in request setup
    console.error('Error:', error.message);
  }
}
```

3. **Loading State**
```javascript
const [loading, setLoading] = useState(false);

const handleSubmit = async (data) => {
  setLoading(true);
  try {
    await axios.post('/siswa', data);
  } finally {
    setLoading(false);
  }
};
```

4. **Conditional Rendering**
```javascript
{loading && <p>Loading...</p>}
{error && <p style={{color: 'red'}}>{error}</p>}
{data && <Table data={data} />}
```

<-----> Backend Best Practices

1. **Input Validation**
```javascript
app.post('/siswa', (req, res) => {
  const { nama, email, kelas, no_telepon } = req.body;
  
  // Validasi
  if (!nama || !email || !kelas) {
    return res.status(400).json({ 
      message: 'Nama, email, dan kelas harus diisi' 
    });
  }
  
  // Lanjutkan proses
});
```

2. **Error Handling**
```javascript
app.get('/siswa/:id', (req, res) => {
  const { id } = req.params;
  
  const query = 'SELECT * FROM siswa WHERE id = ?';
  connection.query(query, [id], (err, results) => {
    if (err) {
      return res.status(500).json({ 
        message: 'Database error', 
        error: err 
      });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ 
        message: 'Siswa tidak ditemukan' 
      });
    }
    
    res.json(results[0]);
  });
});
```

3. **Prepared Statements (Prevent SQL Injection)**
```javascript
// ❌ JANGAN - Vulnerable to SQL injection
const query = `SELECT * FROM siswa WHERE id = ${id}`;

// ✅ LAKUKAN - Safe
const query = 'SELECT * FROM siswa WHERE id = ?';
connection.query(query, [id], callback);
```

4. **CORS Configuration**
```javascript
const cors = require('cors');

// Allow specific origin
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

---

<-----> 🐛 Troubleshooting & Debugging

<-----> Common Issues & Solutions

**Issue 1: CORS Error**
```
Error: Access to XMLHttpRequest at 'http://localhost:3000/siswa' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```

Solusi:
```javascript
// Backend - Tambahkan CORS middleware
const cors = require('cors');
app.use(cors());
```

**Issue 2: Database Connection Error**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

Solusi:
- Pastikan MySQL server sudah running
- Periksa host, user, password di db.js
- Pastikan database sudah dibuat

**Issue 3: 404 Not Found**
```
Error: GET /siswa 404 Not Found
```

Solusi:
- Periksa URL di axios request
- Pastikan route sudah didefinisikan di backend
- Periksa spelling route

**Issue 4: State Tidak Update**
```javascript
// ❌ JANGAN - Mutate state langsung
siswaList.push(newSiswa);

// ✅ LAKUKAN - Create new array
setSiswaList([...siswaList, newSiswa]);
```

<-----> Debugging Tips

1. **Console Logging**
```javascript
console.log('Data:', data);
console.log('Error:', error);
```

2. **Browser DevTools**
- Buka F12 → Console tab
- Lihat Network tab untuk melihat HTTP requests
- Gunakan Debugger untuk step-through code

3. **Backend Logging**
```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

4. **Postman untuk Test API**
- Download Postman
- Test endpoint tanpa frontend
- Lihat response dari server

---

<-----> 🎓 Latihan & Challenges

<-----> Challenge 1: Tambah Validasi Email

**Requirement:**
- Validasi email format di frontend
- Validasi email format di backend
- Tampilkan error message jika email tidak valid

**Hint:**
```javascript
// Regex untuk validasi email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isValidEmail = emailRegex.test(email);
```

<-----> Challenge 2: Tambah Search Functionality

**Requirement:**
- Tambah input search di halaman Home
- Filter siswa berdasarkan nama
- Update tabel secara real-time saat user mengetik

**Hint:**
```javascript
const [searchTerm, setSearchTerm] = useState('');

const filteredSiswa = siswaList.filter(siswa =>
  siswa.nama.toLowerCase().includes(searchTerm.toLowerCase())
);
```

<-----> Challenge 3: Tambah Pagination

**Requirement:**
- Tampilkan 5 siswa per halaman
- Tambah tombol Previous dan Next
- Tampilkan halaman saat ini

**Hint:**
```javascript
const itemsPerPage = 5;
const currentPage = 1;
const startIndex = (currentPage - 1) * itemsPerPage;
const endIndex = startIndex + itemsPerPage;
const paginatedData = siswaList.slice(startIndex, endIndex);
```

<-----> Challenge 4: Tambah Sort Functionality

**Requirement:**
- Tambah dropdown untuk sort by (Nama, Email, Kelas)
- Tambah toggle untuk ascending/descending
- Update tabel saat user mengubah sort

**Hint:**
```javascript
const sortedData = [...siswaList].sort((a, b) => {
  if (sortBy === 'nama') {
    return a.nama.localeCompare(b.nama);
  }
  return 0;
});
```

<-----> Challenge 5: Tambah Confirmation Dialog

**Requirement:**
- Sebelum delete, tampilkan confirmation dialog
- Jika user confirm, baru delete
- Jika user cancel, jangan delete

**Hint:**
```javascript
import swal from 'sweetalert';

const handleDelete = (id) => {
  swal({
    title: 'Yakin ingin menghapus?',
    icon: 'warning',
    buttons: true,
    dangerMode: true,
  }).then((willDelete) => {
    if (willDelete) {
      // Delete logic
    }
  });
};
```

---

<-----> 📚 Resources Tambahan

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MySQL Documentation](https://dev.mysql.com/doc)
- [Axios Documentation](https://axios-http.com)
- [MDN Web Docs](https://developer.mozilla.org)
- [JavaScript.info](https://javascript.info)

---

<-----> 🎉 Kesimpulan

Dengan memahami konsep CRUD, arsitektur client-server, dan best practices, Anda sudah siap untuk:
- Membangun aplikasi web full-stack
- Mengelola data dengan database
- Membuat API yang robust
- Menulis code yang clean dan maintainable

Terus belajar dan practice! Happy coding! 🚀

