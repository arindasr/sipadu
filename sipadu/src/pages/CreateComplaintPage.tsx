import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Send,
  Info,
  Copy,
  ArrowLeft,
  ImagePlus,
  X,
  UserRoundCheck,
  ShieldCheck,
  BadgeCheck,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Input, Textarea, Select } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import { useApp } from '../hooks/useApp';
import { isAcceptedPhoto, MAX_PHOTOS, PHOTO_ACCEPT, preparePhoto } from '../utils/image';
import type { ComplaintCategory } from '../types';

const categories: { value: ComplaintCategory; label: string }[] = [
  { value: 'Infrastruktur', label: 'Infrastruktur' },
  { value: 'Kebersihan', label: 'Kebersihan' },
  { value: 'Keamanan', label: 'Keamanan' },
  { value: 'Pelayanan', label: 'Pelayanan' },
  { value: 'Sosial', label: 'Sosial' },
  { value: 'Lainnya', label: 'Lainnya' },
];

type Identity = 'terbuka' | 'anonim';

export function CreateComplaintPage() {
  const { addComplaint } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: '',
    category: '',
    location: '',
    description: '',
    identity: 'terbuka' as Identity,
    reporterName: '',
    reporterPhone: '',
  });
  const [photos, setPhotos] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photoError, setPhotoError] = useState('');
  const [processingPhotos, setProcessingPhotos] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isAnonymous = form.identity === 'anonim';

  const set = (field: keyof typeof form) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((current) => ({ ...current, [field]: e.target.value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const handlePhotos = async (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (selected.length === 0) return;

    setPhotoError('');
    const remaining = MAX_PHOTOS - photos.length;

    if (remaining <= 0) {
      setPhotoError(`Maksimal ${MAX_PHOTOS} foto dalam satu pengaduan.`);
      return;
    }

    const invalid = selected.find((file) => !isAcceptedPhoto(file));
    if (invalid) {
      setPhotoError('Format foto harus JPG, JPEG, PNG, atau WEBP.');
      return;
    }

    if (selected.length > remaining) {
      setPhotoError(`Hanya ${remaining} foto lagi yang dapat ditambahkan (maksimal ${MAX_PHOTOS} foto).`);
    }

    setProcessingPhotos(true);
    try {
      const prepared = await Promise.all(selected.slice(0, remaining).map((file) => preparePhoto(file)));
      setPhotos((current) => [...current, ...prepared].slice(0, MAX_PHOTOS));
    } catch {
      setPhotoError('Beberapa foto gagal diproses. Silakan coba lagi.');
    } finally {
      setProcessingPhotos(false);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((current) => current.filter((_, i) => i !== index));
    setPhotoError('');
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = 'Judul pengaduan wajib diisi.';
    if (!form.category) next.category = 'Pilih kategori pengaduan.';
    if (!form.location.trim()) next.location = 'Lokasi kejadian wajib diisi.';
    if (!form.description.trim()) {
      next.description = 'Deskripsi pengaduan wajib diisi.';
    } else if (form.description.trim().length < 20) {
      next.description = 'Deskripsi minimal 20 karakter agar mudah ditindaklanjuti.';
    }
    if (!isAnonymous) {
      if (!form.reporterName.trim()) next.reporterName = 'Nama wajib diisi jika memilih identitas terbuka.';
      if (!form.reporterPhone.trim()) {
        next.reporterPhone = 'Nomor telepon wajib diisi jika memilih identitas terbuka.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting || processingPhotos) return;
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      const created = addComplaint({
        title: form.title.trim(),
        category: form.category as ComplaintCategory,
        location: form.location.trim(),
        description: form.description.trim(),
        isAnonymous,
        reporterName: form.reporterName,
        reporterPhone: form.reporterPhone,
        photos,
      });
      navigate(`/berhasil/${created.ticketNumber}`);
    }, 400);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-surface">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <PageHeader
          title="Buat Pengaduan"
          description="Sampaikan laporan Anda tanpa perlu membuat akun. Setelah dikirim, Anda akan menerima nomor tiket untuk melacak pengaduan."
          breadcrumb={
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-navy-900">
              <ArrowLeft size={16} /> Kembali ke beranda
            </Link>
          }
        />

        <form onSubmit={handleSubmit} className="space-y-5">
          <Card>
            <div className="mb-5 flex items-start gap-3 rounded-lg border border-blue-100 bg-brand-50 px-4 py-3 text-sm text-navy-800">
              <Info size={18} className="mt-0.5 shrink-0 text-brand-600" />
              <p>
                Tidak perlu registrasi atau login. Anda dapat melapor secara terbuka maupun anonim.
                Nomor tiket akan ditampilkan setelah pengaduan berhasil dikirim.
              </p>
            </div>

            <h2 className="mb-1 text-base font-semibold text-navy-900">Detail laporan</h2>
            <p className="mb-5 text-sm text-muted">Lengkapi informasi berikut dengan sebenar-benarnya.</p>

            <div className="space-y-4">
              <Input
                label="Judul pengaduan"
                id="title"
                placeholder="Contoh: Jalan rusak di RT 03"
                value={form.title}
                onChange={set('title')}
                error={errors.title}
                maxLength={120}
                required
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  label="Kategori pengaduan"
                  id="category"
                  value={form.category}
                  onChange={set('category')}
                  options={categories}
                  placeholder="Pilih kategori"
                  error={errors.category}
                  required
                />
                <Input
                  label="Lokasi kejadian"
                  id="location"
                  placeholder="Contoh: Jl. Raya Kopo, RT 03 / RW 05"
                  value={form.location}
                  onChange={set('location')}
                  error={errors.location}
                  hint="Sebutkan RT/RW, jalan, atau patokan lokasi di wilayah Desa Kopo."
                  required
                />
              </div>
              <Textarea
                label="Deskripsi permasalahan"
                id="description"
                placeholder="Jelaskan masalah secara singkat dan jelas. Sertakan waktu kejadian atau detail lain yang membantu."
                value={form.description}
                onChange={set('description')}
                error={errors.description}
                rows={5}
                required
              />
            </div>
          </Card>

          <Card>
            <h2 className="mb-1 text-base font-semibold text-navy-900">Identitas pelapor</h2>
            <p className="mb-4 text-sm text-muted">
              Pilih bagaimana identitas Anda ditampilkan pada pengaduan ini.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  !isAnonymous ? 'border-navy-700 bg-brand-50/60' : 'border-line hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="identity"
                  value="terbuka"
                  checked={!isAnonymous}
                  onChange={() => {
                    setForm((current) => ({ ...current, identity: 'terbuka' }));
                    setErrors((current) => ({ ...current, reporterName: '', reporterPhone: '' }));
                  }}
                  className="mt-0.5 h-4 w-4 border-slate-300 text-navy-900 focus:ring-navy-900"
                />
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                    <UserRoundCheck size={16} /> Identitas terbuka
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Nama dan nomor telepon Anda dicantumkan agar petugas dapat menghubungi jika diperlukan.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  isAnonymous ? 'border-navy-700 bg-brand-50/60' : 'border-line hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="identity"
                  value="anonim"
                  checked={isAnonymous}
                  onChange={() => {
                    setForm((current) => ({ ...current, identity: 'anonim' }));
                    setErrors((current) => ({ ...current, reporterName: '', reporterPhone: '' }));
                  }}
                  className="mt-0.5 h-4 w-4 border-slate-300 text-navy-900 focus:ring-navy-900"
                />
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                    <ShieldCheck size={16} /> Anonim
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Identitas Anda tidak ditampilkan dan tidak diminta. Laporan tetap ditindaklanjuti.
                  </p>
                </div>
              </label>
            </div>

            {!isAnonymous && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Input
                  label="Nama lengkap"
                  id="reporterName"
                  placeholder="Nama sesuai identitas"
                  value={form.reporterName}
                  onChange={set('reporterName')}
                  error={errors.reporterName}
                  autoComplete="name"
                  required
                />
                <Input
                  label="Nomor telepon"
                  id="reporterPhone"
                  placeholder="08xxxxxxxxxx"
                  value={form.reporterPhone}
                  onChange={set('reporterPhone')}
                  error={errors.reporterPhone}
                  inputMode="tel"
                  autoComplete="tel"
                  required
                />
              </div>
            )}

            {isAnonymous && (
              <div className="mt-4 flex gap-3 rounded-lg border border-line bg-slate-50 px-4 py-3 text-sm text-muted">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-navy-700" />
                <p>
                  Mode anonim aktif. Anda tidak perlu mengisi nama dan nomor telepon. Petugas hanya
                  akan melihat isi dan lokasi pengaduan.
                </p>
              </div>
            )}
          </Card>

          <Card>
            <h2 className="mb-1 text-base font-semibold text-navy-900">Bukti foto</h2>
            <p className="mb-4 text-sm text-muted">
              Opsional. Unggah maksimal {MAX_PHOTOS} foto dengan format JPG, JPEG, PNG, atau WEBP.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((photo, index) => (
                <div key={`${photo.slice(0, 24)}-${index}`} className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-slate-50">
                  <img src={photo} alt={`Bukti foto ${index + 1}`} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removePhoto(index)}
                    className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy-950/70 text-white hover:bg-rose-600"
                    aria-label={`Hapus foto ${index + 1}`}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}

              {photos.length < MAX_PHOTOS && (
                <label
                  htmlFor="photos"
                  className={`flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-center transition-colors hover:border-navy-700 hover:bg-brand-50/60 ${
                    processingPhotos ? 'pointer-events-none opacity-60' : ''
                  }`}
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-navy-900 border border-line">
                    <ImagePlus size={18} />
                  </span>
                  <span className="text-xs font-medium text-navy-900">
                    {processingPhotos ? 'Memproses...' : 'Tambah foto'}
                  </span>
                  <span className="text-[11px] text-muted">
                    {photos.length}/{MAX_PHOTOS} foto
                  </span>
                  <input
                    ref={fileInputRef}
                    id="photos"
                    type="file"
                    accept={PHOTO_ACCEPT}
                    multiple
                    className="sr-only"
                    onChange={handlePhotos}
                  />
                </label>
              )}
            </div>

            {photoError && <p className="mt-2 text-xs text-rose-600">{photoError}</p>}
            <p className="mt-3 flex items-start gap-2 text-xs text-muted">
              <BadgeCheck size={14} className="mt-0.5 shrink-0" />
              Foto membantu petugas memahami kondisi lokasi. Pastikan foto tidak memuat data pribadi
              yang tidak diperlukan.
            </p>
          </Card>

          <div className="flex gap-3 rounded-lg border border-line bg-white px-4 py-3 text-sm text-muted">
            <Copy size={18} className="mt-0.5 shrink-0 text-navy-700" />
            <p>
              Setelah pengaduan dikirim, simpan nomor tiket yang muncul. Nomor tiket digunakan untuk
              melacak status pengaduan tanpa perlu login.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => navigate('/')}>
              Batal
            </Button>
            <Button type="submit" disabled={submitting || processingPhotos} icon={<Send size={16} />}>
              {submitting ? 'Mengirim...' : 'Kirim Pengaduan'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
