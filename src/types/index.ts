export type ComplaintStatus = 'dikirim' | 'diverifikasi' | 'diproses' | 'selesai' | 'ditolak';

export type ComplaintCategory =
  | 'Infrastruktur'
  | 'Kebersihan'
  | 'Keamanan'
  | 'Pelayanan'
  | 'Sosial'
  | 'Lainnya';

export interface TimelineEvent {
  status: ComplaintStatus | 'dibuat';
  label: string;
  description: string;
  date: string;
}

export interface Complaint {
  id: string;
  ticketNumber: string;
  title: string;
  category: ComplaintCategory;
  location: string;
  description: string;
  status: ComplaintStatus;
  isAnonymous: boolean;
  reporterName: string;
  reporterPhone?: string;
  photos: string[];
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
}
