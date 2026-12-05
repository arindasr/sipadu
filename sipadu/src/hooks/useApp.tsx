import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { initialComplaints } from '../data/mock';
import type { Complaint } from '../types';
import { generateTicketNumber, normalizeTicketNumber } from '../utils/format';

interface NewComplaintInput {
  title: string;
  category: Complaint['category'];
  location: string;
  description: string;
  isAnonymous: boolean;
  reporterName: string;
  reporterPhone: string;
  photos: string[];
}

interface AppContextValue {
  complaints: Complaint[];
  addComplaint: (input: NewComplaintInput) => Complaint;
  getComplaintByTicket: (ticket: string) => Complaint | undefined;
  getComplaintById: (id: string) => Complaint | undefined;
}

const AppContext = createContext<AppContextValue | null>(null);

// Versi baru: penyimpanan hanya berisi data pengaduan (tanpa akun pengguna).
const STORAGE_KEY = 'sipadu_complaints_v2';

function loadComplaints(): Complaint[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* abaikan data rusak, gunakan data awal */
  }
  return initialComplaints;
}

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [complaints, setComplaints] = useState<Complaint[]>(loadComplaints);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    } catch {
      // localStorage dapat penuh jika foto terlalu besar; aplikasi tetap berjalan.
      console.warn('Data pengaduan tidak dapat disimpan ke localStorage.');
    }
  }, [complaints]);

  const addComplaint = (input: NewComplaintInput): Complaint => {
    const now = new Date().toISOString();

    // Pastikan nomor tiket tidak bertabrakan dengan data yang sudah ada.
    let ticketNumber = generateTicketNumber();
    while (complaints.some((c) => c.ticketNumber === ticketNumber)) {
      ticketNumber = generateTicketNumber();
    }

    const complaint: Complaint = {
      id: createId(),
      ticketNumber,
      title: input.title,
      category: input.category,
      location: input.location,
      description: input.description,
      status: 'dikirim',
      isAnonymous: input.isAnonymous,
      reporterName: input.isAnonymous ? 'Anonim' : input.reporterName.trim(),
      reporterPhone: input.isAnonymous ? undefined : input.reporterPhone.trim() || undefined,
      photos: input.photos,
      createdAt: now,
      updatedAt: now,
      timeline: [
        {
          status: 'dibuat',
          label: 'Laporan dibuat',
          description: 'Laporan berhasil dikirim oleh warga.',
          date: now,
        },
      ],
    };

    setComplaints((prev) => [complaint, ...prev]);
    return complaint;
  };

  const getComplaintByTicket = (ticket: string) => {
    const normalized = normalizeTicketNumber(ticket);
    if (!normalized) return undefined;
    return complaints.find((c) => normalizeTicketNumber(c.ticketNumber) === normalized);
  };

  const getComplaintById = (id: string) => complaints.find((c) => c.id === id);

  const value: AppContextValue = {
    complaints,
    addComplaint,
    getComplaintByTicket,
    getComplaintById,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
