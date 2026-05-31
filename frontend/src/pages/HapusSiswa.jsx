import { useEffect } from "react";
import axios from "axios";
import swal from "sweetalert";
import { useNavigate, useParams } from "react-router-dom";

export default function HapusSiswa() {
    const { id } = useParams();
    const navigate = useNavigate();

    const handleDelete = async () => {
        try {
            await axios.delete(
                `http://localhost:3000/siswa/${id}`
            );
            await swal("Berhasil", "Data berhasil dihapus", "success");
            navigate("/");
        } catch (err) {
            console.error(err);
            await swal("Gagal", "Terjadi kesalahan saat menghapus data", "error");
            navigate("/");
        }
    };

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
                handleDelete();
            } else {
                navigate("/");
            }
        };

        confirmDelete();
    }, [id, navigate]);

    return (
        <div>
            <h1>Hapus Siswa</h1>
            <p>Data siswa dengan ID {id} sedang dihapus...</p>
        </div>
    );
}
