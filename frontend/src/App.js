import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "@/pages/LandingPage";
import PlaceholderPage from "@/pages/PlaceholderPage";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/ajukan"
            element={
              <PlaceholderPage
                title="Formulir pengajuan jasa"
                subtitle="Segera hadir. Sementara, hubungi kami langsung dan tim JasaGo akan membantu."
                testId="page-ajukan"
              />
            }
          />
          <Route
            path="/daftar-teknisi"
            element={
              <PlaceholderPage
                title="Daftar jadi mitra teknisi"
                subtitle="Formulir kemitraan akan segera dibuka. Tinggalkan pesan agar kami menghubungi Anda lebih dulu."
                testId="page-daftar-teknisi"
              />
            }
          />
          <Route
            path="/privasi"
            element={
              <PlaceholderPage
                title="Kebijakan privasi"
                subtitle="Dokumen kebijakan privasi akan diterbitkan sebelum peluncuran resmi."
                testId="page-privasi"
              />
            }
          />
          <Route
            path="/syarat"
            element={
              <PlaceholderPage
                title="Syarat & ketentuan"
                subtitle="Dokumen syarat & ketentuan akan diterbitkan sebelum peluncuran resmi."
                testId="page-syarat"
              />
            }
          />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors closeButton />
    </div>
  );
}

export default App;
