export const MAX_PHOTOS = 3;
export const MAX_PHOTO_DIMENSION = 1400;
export const PHOTO_ACCEPT = 'image/jpeg,image/png,image/webp';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const ACCEPTED_EXTENSION = /\.(jpe?g|png|webp)$/i;

export function isAcceptedPhoto(file: File): boolean {
  return ACCEPTED_TYPES.includes(file.type) || ACCEPTED_EXTENSION.test(file.name);
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Gagal membaca berkas foto.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Gagal memuat foto.'));
    image.src = src;
  });
}

/**
 * Mengubah foto menjadi data URL yang sudah dikompresi agar aman
 * disimpan di localStorage selama tahap simulasi frontend.
 */
export async function preparePhoto(file: File): Promise<string> {
  const dataUrl = await readAsDataUrl(file);

  try {
    const image = await loadImage(dataUrl);
    const scale = Math.min(1, MAX_PHOTO_DIMENSION / Math.max(image.width, image.height));
    const width = Math.max(1, Math.round(image.width * scale));
    const height = Math.max(1, Math.round(image.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext('2d');
    if (!context) return dataUrl;

    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    return canvas.toDataURL('image/jpeg', 0.82);
  } catch {
    return dataUrl;
  }
}
