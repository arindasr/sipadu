import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, FilePlus2, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/Button';

const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Buat Pengaduan', to: '/buat' },
  { label: 'Lacak Pengaduan', to: '/lacak' },
];

const CURRENT_YEAR = new Date().getFullYear();

export function PublicLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <path d="M9 22V12h6v10" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="block text-[15px] font-bold tracking-wide text-navy-900">SIPADU</span>
              <span className="mt-0.5 block text-[10px] uppercase tracking-[0.12em] text-muted">
                Desa Kopo, Kec. Cisarua
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-slate-50 font-medium text-navy-900'
                      : 'text-muted hover:bg-slate-50 hover:text-navy-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button to="/buat" size="sm" icon={<FilePlus2 size={16} />}>
              Buat Pengaduan
            </Button>
          </div>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy-900 hover:bg-slate-100 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="space-y-1 border-t border-line bg-white px-4 py-3 md:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2.5 text-sm ${
                    isActive ? 'bg-slate-50 font-medium text-navy-900' : 'text-muted'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <Button to="/buat" size="sm" fullWidth icon={<FilePlus2 size={16} />} onClick={() => setOpen(false)}>
                Buat Pengaduan
              </Button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <path d="M9 22V12h6v10" />
                  </svg>
                </div>
                <span className="font-bold tracking-wide text-navy-900">SIPADU</span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                Sistem Informasi Pengaduan Desa Kopo, Kecamatan Cisarua, Kabupaten Bogor, Provinsi
                Jawa Barat. Saluran resmi bagi warga untuk menyampaikan aspirasi dan laporan.
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted">
                <MapPin size={13} className="text-navy-700" />
                Desa Kopo, Kec. Cisarua, Kab. Bogor
              </p>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-navy-900">Navigasi</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li><Link to="/" className="hover:text-navy-900">Beranda</Link></li>
                <li><Link to="/buat" className="hover:text-navy-900">Buat Pengaduan</Link></li>
                <li><Link to="/lacak" className="hover:text-navy-900">Lacak Pengaduan</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-navy-900">Kontak Desa</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li>Kantor Desa Kopo</li>
                <li>Kecamatan Cisarua</li>
                <li>Kabupaten Bogor, Jawa Barat</li>
                <li className="pt-1 text-navy-900">Jam layanan: Senin – Jumat, 08.00 – 15.00</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-line pt-5 text-xs text-muted sm:flex-row">
            <p>
              © {CURRENT_YEAR} Pemerintah Desa Kopo, Kecamatan Cisarua, Kabupaten Bogor.
              Seluruh hak cipta dilindungi.
            </p>
            <p>SIPADU v1.0</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
