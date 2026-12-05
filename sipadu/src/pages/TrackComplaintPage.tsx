import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Calendar, Tag, ArrowRight, Info, FilePlus2, ShieldCheck, UserRoundCheck } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/Badge';
import { PageHeader } from '../components/ui/PageHeader';
import { PhotoGallery } from '../components/ui/PhotoGallery';
import { useApp } from '../hooks/useApp';
import { formatDate, formatDateTime } from '../utils/format';
import type { Complaint } from '../types';

export function TrackComplaintPage() {
  const { getComplaintByTicket } = useApp();
  const [searchParams] = useSearchParams();
  const initialTicket = searchParams.get('ticket')?.trim() ?? '';

  const [ticket, setTicket] = useState(initialTicket);
  const [result, setResult] = useState<Complaint | null>(() =>
    initialTicket ? getComplaintByTicket(initialTicket) ?? null : null,
  );
  const [searched, setSearched] = useState(Boolean(initialTicket));
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!ticket.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const found = getComplaintByTicket(ticket);
      setResult(found ?? null);
      setSearched(true);
      setLoading(false);
    }, 350);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <PageHeader
          title="Lacak Pengaduan"
          description="Masukkan nomor tiket untuk melihat status dan perkembangan pengaduan. Tidak perlu login."
        />

        <Card>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={ticket}
                onChange={(e) => setTicket(e.target.value)}
                placeholder="Contoh: SPDU-260520-K7M2QP9X"
                className="w-full rounded-lg border border-line bg-white py-2.5 pl-9 pr-3.5 font-mono text-sm uppercase text-ink placeholder:font-sans placeholder:normal-case placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-900/10"
                aria-label="Nomor tiket"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
            <Button type="submit" disabled={loading || !ticket.trim()} icon={<Search size={16} />}>
              {loading ? 'Mencari...' : 'Cari Pengaduan'}
            </Button>
          </form>
          <p className="mt-3 flex items-start gap-2 text-xs text-muted">
            <Info size={14} className="mt-0.5 shrink-0" />
            Nomor tiket diberikan setelah Anda berhasil mengirim pengaduan. Simpan nomor tersebut untuk
            pelacakan di kemudian hari.
          </p>
        </Card>

        {searched && !result && (
          <Card className="mt-5 py-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Search size={22} />
            </div>
            <p className="text-base font-semibold text-navy-900">Pengaduan tidak ditemukan</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted">
              Pastikan nomor tiket yang Anda masukkan sudah benar. Contoh format:{' '}
              <span className="font-mono font-medium text-ink">SPDU-260520-K7M2QP9X</span>.
            </p>
            <div className="mt-5">
              <Button to="/buat" variant="outline" icon={<FilePlus2 size={16} />}>
                Buat Pengaduan Baru
              </Button>
            </div>
          </Card>
        )}

        {result && (
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted">
                    Hasil pelacakan
                  </p>
                  <h2 className="text-xl font-semibold text-navy-900">{result.title}</h2>
                </div>
                <StatusBadge status={result.status} />
              </div>

              <div className="grid gap-4 border-y border-line py-4 sm:grid-cols-2">
                <Meta label="Nomor tiket" value={result.ticketNumber} icon={<Tag size={14} />} mono />
                <Meta label="Kategori" value={result.category} icon={<Tag size={14} />} />
                <Meta label="Lokasi" value={result.location} icon={<MapPin size={14} />} />
                <Meta label="Tanggal laporan" value={formatDate(result.createdAt)} icon={<Calendar size={14} />} />
              </div>

              <div className="pt-4">
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">Deskripsi</p>
                <p className="whitespace-pre-line text-sm leading-relaxed text-ink">{result.description}</p>
              </div>

              {result.photos.length > 0 && (
                <div className="pt-5">
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">Bukti foto</p>
                  <PhotoGallery photos={result.photos} />
                </div>
              )}

              <div className="pt-6">
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
                  Riwayat status
                </p>
                <div className="space-y-0">
                  {result.timeline.map((event, index) => {
                    const isLast = index === result.timeline.length - 1;
                    const isRejectEvent = event.status === 'ditolak';
                    return (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`mt-1 h-3 w-3 rounded-full ${
                              isLast ? (isRejectEvent ? 'bg-rose-500' : 'bg-navy-900') : 'bg-navy-200'
                            }`}
                          />
                          {!isLast && <div className="my-1 w-px flex-1 bg-slate-200" />}
                        </div>
                        <div className={`pb-5 ${isLast ? 'pb-0' : ''}`}>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <p className="text-sm font-medium text-navy-900">{event.label}</p>
                            <span className="text-xs text-muted">{formatDateTime(event.date)}</span>
                          </div>
                          <p className="mt-1 text-sm text-muted">{event.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <Button
                  to={`/pengaduan/${encodeURIComponent(result.ticketNumber)}`}
                  variant="outline"
                  size="sm"
                  icon={<ArrowRight size={16} />}
                >
                  Buka Halaman Detail
                </Button>
              </div>
            </Card>

            <div className="space-y-4">
              <Card className="bg-slate-50">
                <h3 className="mb-2 text-sm font-semibold text-navy-900">Ringkasan</h3>
                <p className="text-sm leading-relaxed text-muted">
                  {result.status === 'selesai'
                    ? 'Laporan ini telah selesai ditangani.'
                    : result.status === 'ditolak'
                      ? 'Laporan ini tidak dapat ditindaklanjuti oleh desa.'
                      : 'Laporan ini sedang dalam pemantauan dan penanganan.'}
                </p>
                <div className="mt-4">
                  <StatusBadge status={result.status} />
                </div>
              </Card>

              <Card>
                <h3 className="mb-3 text-sm font-semibold text-navy-900">Informasi pelapor</h3>
                <p className="flex items-center gap-2 text-sm text-muted">
                  {result.isAnonymous ? <ShieldCheck size={15} /> : <UserRoundCheck size={15} />}
                  {result.isAnonymous ? 'Dikirim secara anonim' : result.reporterName}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {result.isAnonymous ? 'Identitas pelapor tidak ditampilkan.' : 'Identitas pelapor terbuka.'}
                </p>
              </Card>

              <Card>
                <div className="flex gap-3">
                  <Info size={18} className="mt-0.5 shrink-0 text-navy-700" />
                  <p className="text-sm leading-relaxed text-muted">
                    Simpan nomor tiket Anda. Nomor tiket dapat digunakan kembali kapan saja untuk
                    memantau pengaduan tanpa login.
                  </p>
                </div>
                <Link
                  to="/buat"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy-900 hover:underline"
                >
                  <FilePlus2 size={14} /> Buat pengaduan baru
                </Link>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Meta({
  label,
  value,
  icon,
  mono,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 text-slate-400">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className={`text-sm font-medium text-ink ${mono ? 'break-all font-mono tracking-wide' : ''}`}>{value}</p>
      </div>
    </div>
  );
}
