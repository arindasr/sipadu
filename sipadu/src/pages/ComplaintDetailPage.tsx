import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Tag,
  User,
  Hash,
  Info,
  Copy,
  Check,
  Search,
  FilePlus2,
  ShieldCheck,
  UserRoundCheck,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/Badge';
import { PageHeader } from '../components/ui/PageHeader';
import { PhotoGallery } from '../components/ui/PhotoGallery';
import { useApp } from '../hooks/useApp';
import { formatDate, formatDateTime } from '../utils/format';

export function ComplaintDetailPage() {
  const { ticket = '' } = useParams<{ ticket: string }>();
  const { getComplaintByTicket } = useApp();
  const complaint = getComplaintByTicket(ticket);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!complaint) return;
    try {
      await navigator.clipboard.writeText(complaint.ticketNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!complaint) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <Link
            to="/lacak"
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted hover:text-navy-900"
          >
            <ArrowLeft size={16} /> Kembali ke lacak pengaduan
          </Link>
          <Card className="py-10 text-center">
            <p className="text-base font-semibold text-navy-900">Pengaduan tidak ditemukan</p>
            <p className="mt-1 text-sm text-muted">
              Nomor tiket tidak tersedia atau tidak sesuai. Silakan periksa kembali nomor tiket Anda.
            </p>
            <div className="mt-5">
              <Button to="/lacak" icon={<Search size={16} />}>
                Lacak Pengaduan
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const isRejected = complaint.status === 'ditolak';

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <PageHeader
          title="Detail Pengaduan"
          description="Informasi lengkap dan perkembangan status pengaduan."
          breadcrumb={
            <Link to="/lacak" className="inline-flex items-center gap-2 text-sm text-muted hover:text-navy-900">
              <ArrowLeft size={16} /> Kembali ke lacak pengaduan
            </Link>
          }
          action={
            <Button to="/buat" size="sm" variant="outline" icon={<FilePlus2 size={16} />}>
              Buat Pengaduan
            </Button>
          }
        />

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <Card>
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted">
                    Judul pengaduan
                  </p>
                  <h2 className="text-xl font-semibold text-navy-900">{complaint.title}</h2>
                </div>
                <StatusBadge status={complaint.status} />
              </div>

              <div className="grid gap-4 border-y border-line py-4 sm:grid-cols-2">
                <div className="flex gap-3">
                  <div className="mt-0.5 text-slate-400">
                    <Hash size={15} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted">Nomor tiket</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="break-all font-mono text-sm font-medium tracking-wide text-ink">
                        {complaint.ticketNumber}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex h-6 items-center gap-1 rounded border border-line bg-white px-1.5 text-[11px] text-muted hover:text-navy-900"
                        aria-label="Salin nomor tiket"
                      >
                        {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                        {copied ? 'Tersalin' : 'Salin'}
                      </button>
                    </div>
                  </div>
                </div>
                <InfoRow icon={<Tag size={15} />} label="Kategori" value={complaint.category} />
                <InfoRow icon={<Calendar size={15} />} label="Tanggal dibuat" value={formatDate(complaint.createdAt)} />
                <InfoRow icon={<MapPin size={15} />} label="Lokasi" value={complaint.location} />
              </div>

              <div className="pt-4">
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">Deskripsi</p>
                <p className="whitespace-pre-line text-sm leading-relaxed text-ink">{complaint.description}</p>
              </div>

              {complaint.photos.length > 0 && (
                <div className="pt-5">
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
                    Bukti foto ({complaint.photos.length})
                  </p>
                  <PhotoGallery photos={complaint.photos} />
                </div>
              )}
            </Card>

            <Card>
              <h3 className="mb-1 text-base font-semibold text-navy-900">Riwayat status</h3>
              <p className="mb-6 text-sm text-muted">Perkembangan penanganan laporan Anda.</p>

              <div className="space-y-0">
                {complaint.timeline.map((event, index) => {
                  const isLast = index === complaint.timeline.length - 1;
                  const isRejectEvent = event.status === 'ditolak';
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`mt-1 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold ${
                            isLast
                              ? isRejectEvent
                                ? 'border-rose-600 bg-rose-600 text-white'
                                : 'border-navy-900 bg-navy-900 text-white'
                              : 'border-navy-200 bg-white text-navy-700'
                          }`}
                        >
                          {index + 1}
                        </div>
                        {!isLast && <div className="my-1 w-px flex-1 bg-navy-100" />}
                      </div>
                      <div className={isLast ? 'pb-0' : 'pb-7'}>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <p className={`text-sm font-semibold ${isLast ? 'text-navy-900' : 'text-ink'}`}>
                            {event.label}
                          </p>
                          <span className="text-xs text-muted">{formatDateTime(event.date)}</span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{event.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {!isRejected && complaint.status !== 'selesai' && (
                <div className="mt-6 flex gap-3 rounded-lg border border-line bg-slate-50 px-4 py-3 text-sm text-muted">
                  <Info size={18} className="mt-0.5 shrink-0 text-navy-700" />
                  <p>
                    Pengaduan masih dalam proses. Status akan diperbarui ketika ada tindak lanjut dari
                    petugas desa.
                  </p>
                </div>
              )}
            </Card>
          </div>

          <div className="space-y-5">
            <Card>
              <h3 className="mb-4 text-sm font-semibold text-navy-900">Informasi pelapor</h3>
              <div className="space-y-3">
                <InfoRow
                  icon={complaint.isAnonymous ? <ShieldCheck size={15} /> : <User size={15} />}
                  label="Nama pelapor"
                  value={complaint.isAnonymous ? 'Anonim' : complaint.reporterName}
                />
                <InfoRow
                  icon={complaint.isAnonymous ? <ShieldCheck size={15} /> : <UserRoundCheck size={15} />}
                  label="Mode pelaporan"
                  value={complaint.isAnonymous ? 'Anonim' : 'Identitas terbuka'}
                />
                {!complaint.isAnonymous && complaint.reporterPhone && (
                  <InfoRow
                    icon={<Info size={15} />}
                    label="Nomor telepon"
                    value={maskPhone(complaint.reporterPhone)}
                  />
                )}
              </div>
            </Card>

            <Card>
              <h3 className="mb-3 text-sm font-semibold text-navy-900">Pelacakan</h3>
              <p className="text-sm leading-relaxed text-muted">
                Gunakan nomor tiket yang sama untuk membuka kembali halaman ini kapan saja tanpa login.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button to="/lacak" size="sm" icon={<Search size={16} />}>
                  Lacak Pengaduan
                </Button>
                <Button to="/buat" size="sm" variant="outline" icon={<FilePlus2 size={16} />}>
                  Buat Pengaduan Baru
                </Button>
              </div>
            </Card>

            <Card className="bg-slate-50">
              <h3 className="mb-2 text-sm font-semibold text-navy-900">Butuh bantuan?</h3>
              <p className="text-sm leading-relaxed text-muted">
                Jika ada informasi tambahan terkait pengaduan ini, hubungi kantor Desa Kopo dengan
                menyebutkan nomor tiket.
              </p>
              <p className="mt-3 break-all font-mono text-xs font-medium text-navy-900">
                {complaint.ticketNumber}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function maskPhone(phone: string): string {
  const digits = phone.replace(/\s+/g, '');
  if (digits.length <= 6) return digits;
  return `${digits.slice(0, 4)}••••${digits.slice(-2)}`;
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 shrink-0 text-slate-400">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm font-medium text-ink">{value}</p>
      </div>
    </div>
  );
}
