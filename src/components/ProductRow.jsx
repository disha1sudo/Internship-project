import React from 'react';
import { Link } from 'react-router-dom';
import { Edit2 } from 'lucide-react';
import StockBadge from './StockBadge';

export default function ProductRow({ product }) {
  return (
    <tr className="group hover:bg-white/40 dark:hover:bg-slate-800/40 transition-all duration-300 border-b border-slate-200/60 dark:border-slate-800/60 last:border-0 relative">
      <td className="px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="size-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-300">
             <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{product.name}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">SKU: {product.sku}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-5">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 px-2 py-1 rounded-md capitalize">
          {product.category}
        </span>
      </td>
      <td className="px-6 py-5 text-sm font-black text-slate-900 dark:text-white tabular-nums">${parseFloat(product.price).toFixed(2)}</td>
      <td className="px-6 py-5">
        <StockBadge quantity={product.stock} />
      </td>
      <td className="px-6 py-5 text-right">
        <Link to={`/products/edit/${product.id}`} className="inline-flex items-center justify-center size-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 shadow-sm overflow-hidden">
          <Edit2 size={16} />
        </Link>
      </td>
    </tr>
  );
}