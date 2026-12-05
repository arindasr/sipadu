import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="text-center">
        <p className="text-sm font-semibold text-navy-700 mb-2">404</p>
        <h1 className="text-2xl font-bold text-navy-900">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-sm text-muted">Halaman yang Anda cari tidak tersedia atau telah dipindahkan.</p>
        <div className="mt-6">
          <Button to="/">Kembali ke beranda</Button>
        </div>
      </div>
    </div>
  );
}
