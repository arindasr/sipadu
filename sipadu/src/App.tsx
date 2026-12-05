import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './hooks/useApp';
import { ScrollToTop } from './components/ScrollToTop';
import { PublicLayout } from './components/layout/PublicLayout';
import { LandingPage } from './pages/LandingPage';
import { CreateComplaintPage } from './pages/CreateComplaintPage';
import { ComplaintSuccessPage } from './pages/ComplaintSuccessPage';
import { ComplaintDetailPage } from './pages/ComplaintDetailPage';
import { TrackComplaintPage } from './pages/TrackComplaintPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/buat" element={<CreateComplaintPage />} />
        <Route path="/berhasil/:ticket" element={<ComplaintSuccessPage />} />
        <Route path="/lacak" element={<TrackComplaintPage />} />
        <Route path="/pengaduan/:ticket" element={<ComplaintDetailPage />} />

        {/* Alur akun lama diarahkan ke alur pengaduan tanpa akun. */}
        <Route path="/masuk" element={<Navigate to="/buat" replace />} />
        <Route path="/daftar" element={<Navigate to="/buat" replace />} />
        <Route path="/dashboard" element={<Navigate to="/buat" replace />} />
        <Route path="/dashboard/*" element={<Navigate to="/buat" replace />} />
        <Route path="/profil" element={<Navigate to="/buat" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
