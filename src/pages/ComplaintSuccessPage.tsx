import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Check,
  Search,
  FilePlus2,
  ArrowRight,
  ShieldCheck,
  UserRoundCheck,
  Save,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../hooks/useApp';

export function ComplaintSuccessPage() {
  const { ticket = '' } = useParams<{ ticket: string }>();
  const { getComplaintByTicket } = useApp();
  const complaint = getComplaintByTicket(ticket);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ticket);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-surface">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <Card className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={32} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            Pengaduan berhasil dikirim
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Terima kasih. Laporan Anda telah tercatat dan akan ditindaklanjuti oleh perangkat Desa
            Kopo, Kecamatan Cisarua.
          </p>

          <div className="mx-auto mt-6 max-w-md rounded-xl border border-line bg-slate-50 px-5 py-5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Nomor tiket Anda</p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <p className="break-all font-mono text-xl font-semibold tracking-wide text-navy-900 sm:text-2xl">
                {ticket}
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-white px-3 text-xs font-medium text-navy-900 transition-colors hover:bg-slate-50"
                aria-label="Salin nomor tiket"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                {copied ? 'Tersalin' : 'Salin'}
              </button>
            </div>
            {copied && <p className="mt-2 text-xs text-emerald-600">Nomor tiket berhasil disalin.</p>}
          </div>

          <div className="mx-auto mt-5 flex max-w-md items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-left text-sm text-amber-800">
            <Save size={18} className="mt-0.5 shrink-0" />
            <p>
              <span className="font-semibold">Penting:</span> simpan nomor tiket ini. Nomor tiket
              bersifat unik dan merupakan satu-satunya cara untuk melacak pengaduan tanpa login.
            </p>
          </div>

          {complaint && (
            <div className="mx-auto mt-5 max-w-md rounded-lg border border-line bg-white px-4 py-3 text-left">
              <p className="text-xs text-muted">Ringkasan pengaduan</p>
              <p className="mt-1 text-sm font-medium text-navy-900">{complaint.title}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                {complaint.isAnonymous ? <ShieldCheck size={13} /> : <UserRoundCheck size={13} />}
                {complaint.isAnonymous ? 'Dikirim secara anonim' : `Dikirim atas nama ${complaint.reporterName}`}
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to={`/lacak?ticket=${encodeURIComponent(ticket)}`} icon={<Search size={16} />}>
              Lacak Pengaduan
            </Button>
            <Button to={`/pengaduan/${encodeURIComponent(ticket)}`} variant="outline" icon={<ArrowRight size={16} />}>
              Lihat Detail
            </Button>
          </div>

          <p className="mt-6 text-xs text-muted">
            Ingin membuat laporan lain?{' '}
            <Link to="/buat" className="inline-flex items-center gap-1 font-medium text-navy-900 hover:underline">
              <FilePlus2 size={13} /> Buat pengaduan baru
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
