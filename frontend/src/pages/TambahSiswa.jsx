import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import swal from "sweetalert";

export default function TambahSiswa() {
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [alamat, setAlamat] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
   // Validasi input
    if (!nama.trim() || !kelas.trim() || !alamat.trim()) {
    await swal("Tolong isi semua data terlebih dahulu!");
    return;
  }
   // Validasi panjang nama
    const namaTrim = nama.trim();
    if (namaTrim.length > 0 && namaTrim.length < 3) {
      await swal("Perhatian", "Nama harus lebih dari 3 karakter", "warning");
      return;
    }
    try {
      const res = await axios.get("http://localhost:3000/siswa");
      const exists = res.data.some(
        (item) => item.nama.toLowerCase().trim() === namaTrim.toLowerCase()
      );
      // Validasi nama unik
      if (exists) {
        await swal("Perhatian", "Nama siswa sudah ada", "warning");
        return;
      }
      // Simpan data siswa baru
      await axios.post(
        "http://localhost:3000/siswa",
        {
          nama: namaTrim,
          kelas,
          alamat,
        }
      );
      // Tampilkan pesan sukses
      await swal("Berhasil", "Data berhasil ditambah", "success");

      setNama("");
      setKelas("");
      setAlamat("");
      navigate("/");
    } catch (error) {
      console.log(error);
      await swal("Gagal", "Terjadi kesalahan saat menambahkan data", "error");
    }
  };
    // Render form tambah siswa
  return (
    <div className="tambah-siswa">
      <h1>Data Siswa</h1>
      <form className="nama" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        <span>
          {nama.length > 0 && nama.length < 3
            ? "*Nama harus lebih dari 3 karakter"
            : ""}
        </span>
        <br />
      
        <input className="nama input" type="text" placeholder="Kelas" value={kelas}
          onChange={(e) =>
            setKelas(e.target.value)
          }/>
        <br></br>
        <textarea className="nama-alamat" placeholder="Alamat"
          value={alamat}
          onChange={(e) =>
            setAlamat(e.target.value)
          }
        />
        <br></br>
        <button type="button" onClick={() => navigate("/")}>Kembali</button>
        &nbsp;
        <button type="submit" onClick={handleSubmit}>
          Simpan
        </button>
      </form>
    </div>
  );
}