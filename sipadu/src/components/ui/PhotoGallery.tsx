import { useState } from 'react';
import { X } from 'lucide-react';

interface PhotoGalleryProps {
  photos: string[];
  title?: string;
}

export function PhotoGallery({ photos, title = 'Bukti foto' }: PhotoGalleryProps) {
  const [active, setActive] = useState<string | null>(null);

  if (photos.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={`${photo.slice(0, 24)}-${index}`}
            type="button"
            onClick={() => setActive(photo)}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
            aria-label={`Perbesar ${title.toLowerCase()} ${index + 1}`}
          >
            <img
              src={photo}
              alt={`${title} ${index + 1}`}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Tutup foto"
          >
            <X size={22} />
          </button>
          <img
            src={active}
            alt={title}
            className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
