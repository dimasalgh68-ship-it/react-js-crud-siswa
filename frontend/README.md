# CRUD Siswa (React + Vite)

A simple student management frontend built with React, Vite, Axios, React Router, and SweetAlert.

->  Fitur

- Menampilkan daftar siswa dari backend API dengan Axios di `Home.jsx`
- Menambahkan siswa baru menggunakan form di `TambahSiswa.jsx`
- Validasi nama minimal 3 karakter sebelum data dikirim ke backend
- Memeriksa duplikat nama siswa saat tambah dan edit untuk mencegah nama yang sama
- Mengedit data siswa yang sudah ada melalui halaman `EditSiswa.jsx`
- Menghapus siswa dengan konfirmasi modal SweetAlert di `HapusSiswa.jsx`
- Menampilkan notifikasi sukses dan error menggunakan SweetAlert
- Navigasi halaman menggunakan React Router DOM (`/`, `/tambah`, `/edit/:id`, `/hapus/:id`)

->  Contoh Kode

-> # 1. Mengambil daftar siswa

```jsx
-> src/pages/Home.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [siswa, setSiswa] = useState([]);

  useEffect(() => {
    axios.get("http:->localhost:3000/siswa")
      .then((res) => setSiswa(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <table>
      {/* render siswa */}
    </table>
  );
}
```

-> # 2. Menambahkan siswa dengan validasi dan cek duplikat

```jsx
-> src/pages/TambahSiswa.jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  const namaTrim = nama.trim();

  if (namaTrim.length > 0 && namaTrim.length < 3) {
    await swal("Perhatian", "Nama harus lebih dari 3 karakter", "warning");
    return;
  }

  const res = await axios.get("http:->localhost:3000/siswa");
  const exists = res.data.some(
    (item) => item.nama.toLowerCase().trim() === namaTrim.toLowerCase()
  );

  if (exists) {
    await swal("Perhatian", "Nama siswa sudah ada", "warning");
    return;
  }

  await axios.post("http:->localhost:3000/siswa", { nama: namaTrim, kelas, alamat });
  await swal("Berhasil", "Data berhasil ditambah", "success");
};
```

-> # 3. Mengedit siswa dengan cek nama duplikat

```jsx
-> src/pages/EditSiswa.jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  const namaTrim = nama.trim();

  const res = await axios.get("http:->localhost:3000/siswa");
  const exists = res.data.some(
    (item) => item.id.toString() !== id.toString() && item.nama.toLowerCase().trim() === namaTrim.toLowerCase()
  );

  if (exists) {
    await swal("Perhatian", "Nama siswa sudah ada", "warning");
    return;
  }

  await axios.put(`http:->localhost:3000/siswa/${id}`, { nama: namaTrim, kelas, alamat });
  await swal("Berhasil", "Data berhasil diubah", "success");
};
```

-> # 4. Hapus siswa dengan SweetAlert

```jsx
-> src/pages/HapusSiswa.jsx
useEffect(() => {
  const confirmDelete = async () => {
    const willDelete = await swal({
      title: "Hapus data siswa?",
      text: `Apakah kamu yakin ingin menghapus siswa dengan ID ${id}?`,
      icon: "warning",
      buttons: ["Batal", "Hapus"],
      dangerMode: true,
    });

    if (willDelete) {
      await axios.delete(`http:->localhost:3000/siswa/${id}`);
      await swal("Berhasil", "Data berhasil dihapus", "success");
    }
  };

  confirmDelete();
}, [id]);
```

-> # 5. Routing halaman utama

```jsx
-> src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TambahSiswa from "./pages/TambahSiswa";
import EditSiswa from "./pages/EditSiswa";
import HapusSiswa from "./pages/HapusSiswa";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tambah" element={<TambahSiswa />} />
        <Route path="/edit/:id" element={<EditSiswa />} />
        <Route path="/hapus/:id" element={<HapusSiswa />} />
      </Routes>
    </BrowserRouter>
  );
}
```

->  Tanpa SweetAlert

Jika kamu tidak ingin menggunakan SweetAlert, maka alur notifikasi dan konfirmasi bisa diganti dengan built-in browser dialog:

- `alert("Pesan")` untuk notifikasi sederhana
- `confirm("Apakah yakin?")` untuk konfirmasi sebelum hapus

Contoh:

```jsx
const handleDelete = async () => {
  const confirmDelete = window.confirm("Apakah kamu yakin ingin menghapus data ini?");
  if (!confirmDelete) return;

  await axios.delete(`http:->localhost:3000/siswa/${id}`);
  window.alert("Data berhasil dihapus");
};
```

```jsx
if (namaTrim.length > 0 && namaTrim.length < 3) {
  window.alert("Nama harus lebih dari 3 karakter");
  return;
}
```

```jsx
if (exists) {
  window.alert("Nama siswa sudah ada");
  return;
}
```

Bagian ini berguna jika kamu ingin mengurangi dependensi dan tetap menggunakan perilaku browser standar.

->  Teknologi

- `React` untuk UI dan state management
- `Vite` untuk development server dan bundling cepat
- `React Router DOM` untuk routing halaman
- `Axios` untuk request HTTP ke backend
- `SweetAlert` untuk alert dan konfirmasi yang lebih bagus
- `JavaScript` (JSX) untuk pengembangan frontend
- `CSS` untuk styling dasar halaman

->  Struktur utama

- `src/App.jsx` - routing utama aplikasi
- `src/pages/Home.jsx` - halaman daftar siswa dan aksi edit/hapus
- `src/pages/TambahSiswa.jsx` - halaman form tambah siswa
- `src/pages/EditSiswa.jsx` - halaman form edit siswa
- `src/pages/HapusSiswa.jsx` - halaman proses hapus siswa dengan SweetAlert

->  Cara menjalankan

1. Install dependency:

```bash
npm install
```

2. Jalankan development server:

```bash
npm run dev
```

3. Buka browser di `http:->localhost:5173` atau port lain jika 5173 sudah digunakan.

->  API backend

Frontend ini terhubung ke backend pada URL:

- `http:->localhost:3000/siswa`

Pastikan backend berjalan sebelum menggunakan aplikasi.

->  Catatan

- Pastikan data backend memiliki properti `id`, `nama`, `kelas`, dan `alamat`.
- Jika ingin menambah styling, edit file `src/index.css` atau tambahkan kelas CSS di komponen.
