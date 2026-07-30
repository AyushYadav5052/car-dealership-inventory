import React from 'react';
import { StockStatus } from '@/lib/mockData';

interface StatusBadgeProps {
  status: StockStatus;
  className?: string;
}

export default function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const styles: Record<StockStatus, string> = {
    'In Stock': 'bg-success/10 text-success border border-success/20',
    'Low Stock': 'bg-warning-bg text-warning border border-warning/20',
    'Out of Stock': 'bg-danger/10 text-danger border border-danger/20',
  };

  const dots: Record<StockStatus, string> = {
    'In Stock': 'bg-success',
    'Low Stock': 'bg-warning',
    'Out of Stock': 'bg-danger',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status]} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>
  );
}