import { useState, useEffect } from "react";
import axios from "axios";
import swal from "sweetalert";
import { useNavigate, useParams } from "react-router-dom";

export default function EditSiswa() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [alamat, setAlamat] = useState("");

    const getSiswaById = async () => {
        try {
            const res = await axios.get(
                `http://localhost:3000/siswa/${id}`
            );

            setNama(res.data.nama);
            setKelas(res.data.kelas);
            setAlamat(res.data.alamat);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        getSiswaById();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const namaTrim = nama.trim();
        if (namaTrim.length > 0 && namaTrim.length < 3) {
            await swal("Perhatian", "Nama harus lebih dari 3 karakter", "warning");
            return;
        }

        try {
            const res = await axios.get("http://localhost:3000/siswa");
            const exists = res.data.some(
                (item) => item.id.toString() !== id.toString() && item.nama.toLowerCase().trim() === namaTrim.toLowerCase()
            );

            if (exists) {
                await swal("Perhatian", "Nama siswa sudah ada", "warning");
                return;
            }

            await axios.put(
                `http://localhost:3000/siswa/${id}`,
                {
                    nama: namaTrim,
                    kelas,
                    alamat,
                }
            );

            await swal("Berhasil", "Data berhasil diubah", "success");
            navigate("/");
        } catch (error) {
            console.log(error);
            await swal("Gagal", "Terjadi kesalahan saat mengubah data", "error");
        }
    };

    return (
        <div className="edit-siswa">
            <h1>Edit Siswa</h1>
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
                <input
                    className="nama input"
                    type="text"
                    placeholder="Kelas"
                    value={kelas}
                    onChange={(e) => setKelas(e.target.value)}
                />
                <br />
                <textarea
                    placeholder="Alamat"
                    value={alamat}
                    onChange={(e) => setAlamat(e.target.value)}
                />
                <br />
                <button type="button" onClick={() => navigate("/")}>Kembali</button>
                <span></span>
                <button type="submit">Simpan</button>
            </form>
        </div>
    );
}