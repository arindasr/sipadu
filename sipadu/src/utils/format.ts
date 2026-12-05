import type { ComplaintStatus } from '../types';

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatDateTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Membuat nomor tiket unik dengan 8 karakter acak kriptografis.
 * Contoh format: SPDU-260520-K7M2QP9X
 * Karakter ambigu (I, O, 0, 1) dihilangkan agar mudah dibaca dan diketik ulang.
 */
const TICKET_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateTicketNumber(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');

  const code = Array.from({ length: 8 }, () => {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const buffer = new Uint32Array(1);
      crypto.getRandomValues(buffer);
      return TICKET_ALPHABET[buffer[0] % TICKET_ALPHABET.length];
    }
    return TICKET_ALPHABET[Math.floor(Math.random() * TICKET_ALPHABET.length)];
  }).join('');

  return `SPDU-${y}${m}${d}-${code}`;
}

export function normalizeTicketNumber(ticket: string): string {
  return ticket.trim().toUpperCase();
}

export const statusLabel: Record<ComplaintStatus, string> = {
  dikirim: 'Dikirim',
  diverifikasi: 'Diverifikasi',
  diproses: 'Diproses',
  selesai: 'Selesai',
  ditolak: 'Ditolak',
};

export const statusColor: Record<ComplaintStatus, string> = {
  dikirim: 'bg-sky-50 text-sky-700 border-sky-200',
  diverifikasi: 'bg-amber-50 text-amber-700 border-amber-200',
  diproses: 'bg-blue-50 text-blue-700 border-blue-200',
  selesai: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ditolak: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const statusDotColor: Record<ComplaintStatus, string> = {
  dikirim: 'bg-sky-500',
  diverifikasi: 'bg-amber-500',
  diproses: 'bg-blue-600',
  selesai: 'bg-emerald-500',
  ditolak: 'bg-rose-500',
};
