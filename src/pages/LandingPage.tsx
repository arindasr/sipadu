import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileText,
  Search,
  Bell,
  ShieldCheck,
  Clock,
  MessageSquareText,
  ChevronRight,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const steps = [
  {
    icon: FileText,
    title: 'Tulis Laporan',
    desc: 'Isi formulir singkat tanpa perlu membuat akun atau login. Lampirkan bukti foto bila ada.',
  },
  {
    icon: Bell,
    title: 'Terima Nomor Tiket',
    desc: 'Setiap pengaduan yang berhasil dikirim akan mendapatkan nomor tiket unik.',
  },
  {
    icon: Search,
    title: 'Lacak & Pantau',
    desc: 'Gunakan nomor tiket untuk melihat status dan riwayat perkembangan kapan saja.',
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: 'Identitas aman',
    desc: 'Pilih untuk melapor secara terbuka atau anonim sesuai kenyamanan Anda.',
  },
  {
    icon: Clock,
    title: 'Proses transparan',
    desc: 'Setiap laporan memiliki riwayat status yang dapat dipantau tanpa perlu login.',
  },
  {
    icon: MessageSquareText,
    title: 'Mudah digunakan',
    desc: 'Tanpa registrasi dan tanpa akun. Warga dapat langsung menyampaikan pengaduan.',
  },
];

export function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-slate-50 to-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-50" />
          <div className="absolute right-1/4 top-20 h-40 w-40 rounded-full bg-navy-100/60" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-3 py-1 text-xs font-medium text-navy-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Layanan Resmi Desa Kopo, Kecamatan Cisarua
            </span>
            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              Suarakan aspirasi Anda untuk desa yang lebih baik.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              SIPADU adalah Sistem Informasi Pengaduan Desa Kopo, Kecamatan Cisarua, Kabupaten Bogor,
              Provinsi Jawa Barat. Sampaikan laporan masalah lingkungan, infrastruktur, maupun
              pelayanan publik secara mudah, aman, dan transparan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/buat" size="lg" icon={<ArrowRight size={18} />} className="sm:w-auto">
                Buat Pengaduan
              </Button>
              <Button to="/lacak" variant="outline" size="lg" icon={<Search size={18} />}>
                Lacak Pengaduan
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {['Tanpa perlu akun', 'Gratis untuk warga', 'Dapat dipantau dengan nomor tiket'].map((text) => (
                <span key={text} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  {text}
                </span>
              ))}
            </div>
          </div>

          {/* Identity / quick info */}
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Desa', value: 'Kopo', note: 'Kecamatan Cisarua' },
              { label: 'Kabupaten', value: 'Bogor', note: 'Provinsi Jawa Barat' },
              { label: 'Layanan', value: 'Tanpa Akun', note: 'langsung kirim & lacak' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-line bg-white/80 px-5 py-4">
                <p className="text-sm text-muted">{item.label}</p>
                <p className="mt-1 text-2xl font-semibold text-navy-900">{item.value}</p>
                <p className="mt-0.5 text-xs text-muted">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Cara kerja</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Sampaikan laporan dalam tiga langkah
            </h2>
            <p className="mt-3 text-muted">
              Proses pengaduan dirancang sederhana agar warga dapat fokus pada masalah yang ingin
              disampaikan. Anda tidak perlu membuat akun untuk memulai.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={step.title} className="relative">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-semibold text-slate-300">0{index + 1}</span>
                  </div>
                  <h3 className="text-base font-semibold text-navy-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Mengapa SIPADU</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                Dibangun untuk melayani warga Desa Kopo dengan lebih baik
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                SIPADU membantu perangkat Desa Kopo menerima, mengelola, dan menindaklanjuti laporan
                warga secara tertib. Bagi warga, SIPADU memberikan kepastian bahwa suara mereka
                tercatat dan dapat dipantau melalui nomor tiket.
              </p>
              <div className="mt-8 space-y-5">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-navy-900">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-navy-900">{feature.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{feature.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
              <p className="mb-5 text-sm font-semibold text-navy-900">Contoh alur status laporan</p>
              <div className="space-y-0">
                {[
                  { label: 'Dikirim', desc: 'Laporan diterima sistem', active: true },
                  { label: 'Diverifikasi', desc: 'Petugas memeriksa laporan', active: true },
                  { label: 'Diproses', desc: 'Tindak lanjut sedang dilakukan', active: true },
                  { label: 'Selesai', desc: 'Laporan telah ditangani', active: false },
                ].map((status, index, list) => (
                  <div key={status.label} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`mt-1.5 h-3 w-3 rounded-full ${status.active ? 'bg-navy-900' : 'bg-slate-200'}`} />
                      {index < list.length - 1 && (
                        <div className={`my-1 w-px flex-1 ${status.active ? 'bg-navy-200' : 'bg-slate-200'}`} />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className={`text-sm font-medium ${status.active ? 'text-navy-900' : 'text-muted'}`}>
                        {status.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{status.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded-lg border border-line bg-slate-50 px-4 py-3">
                <p className="text-xs text-muted">
                  <span className="font-medium text-navy-900">Nomor tiket:</span>{' '}
                  <span className="font-mono">SPDU-260520-K7M2QP9X</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 rounded-2xl bg-navy-900 px-6 py-10 sm:px-10 sm:py-12 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Punya keluhan atau masukan?
              </h2>
              <p className="mt-2 max-w-xl text-slate-300">
                Sampaikan tanpa perlu membuat akun. Setiap laporan Anda membantu Desa Kopo,
                Kecamatan Cisarua, menjadi lebih baik.
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin size={13} /> Desa Kopo · Kecamatan Cisarua · Kabupaten Bogor · Jawa Barat
              </p>
            </div>
            <div className="shrink-0">
              <Link
                to="/buat"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-100"
              >
                Sampaikan Sekarang
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
