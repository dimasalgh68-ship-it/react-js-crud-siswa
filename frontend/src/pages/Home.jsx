import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const [siswa, setSiswa] = useState([]);

  const getSiswa = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/siswa"
      );

      setSiswa(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getSiswa();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Data Siswa</h1>

      <Link to="/tambah">
        <button>Tambah Siswa</button>
      </Link>
      <br /><br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Kelas</th>
            <th>Alamat</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {siswa.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.nama}</td>
              <td>{item.kelas}</td>
              <td>{item.alamat} </td>
              <td>
                <Link to={`/edit/${item.id}`}>
                  <button>Edit</button>
                </Link>
                  &nbsp;          
                <Link to={`/hapus/${item.id}`}>
                  <button>Hapus</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}