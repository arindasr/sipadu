import type { ComplaintStatus } from '../../types';
import { statusColor, statusLabel } from '../../utils/format';

interface BadgeProps {
  status: ComplaintStatus;
  className?: string;
}

export function StatusBadge({ status, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${statusColor[status]} ${className}`}
    >
      {statusLabel[status]}
    </span>
  );
}
