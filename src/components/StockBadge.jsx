import React from 'react';
import { getStockStatus } from '../utils/storage';

export default function StockBadge({ quantity }) {
  const status = getStockStatus(quantity);
  
  let styles = {
    badge: "",
    dot: ""
  };

  switch (status) {
    case 'Out of Stock':
      styles.badge = "bg-red-50/50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-200/50 dark:border-red-900/50";
      styles.dot = "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]";
      break;
    case 'Low Stock':
      styles.badge = "bg-amber-50/50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/50";
      styles.dot = "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]";
      break;
    default:
      styles.badge = "bg-emerald-50/50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-900/50";
      styles.dot = "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]";
      break;
  }

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-sm ${styles.badge}`}>
      <span className={`size-1.5 rounded-full ${styles.dot}`}></span>
      {status} <span className="opacity-60 ml-0.5">({quantity})</span>
    </span>
  );
}