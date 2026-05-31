import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import TambahSiswa from "./pages/TambahSiswa";
import EditSiswa from "./pages/EditSiswa";
import HapusSiswa from "./pages/HapusSiswa";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/tambah" element={<TambahSiswa />}/>
        <Route path="/edit/:id" element={<EditSiswa />} />
        <Route path="/hapus/:id" element={<HapusSiswa />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;