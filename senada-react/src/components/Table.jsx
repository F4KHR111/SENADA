import React from 'react'
import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react'

export function Table({ children, className = '', ...props }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
      <table className={`w-full text-left border-collapse text-sm tabular-nums ${className}`} {...props}>
        {children}
      </table>
    </div>
  )
}

export function TableHeader({ children, className = '', ...props }) {
  return (
    <thead
      className={`bg-slate-50 border-b border-slate-200 text-[11px] text-slate-600 font-semibold uppercase tracking-wider ${className}`}
      {...props}
    >
      <tr>{children}</tr>
    </thead>
  )
}

export function TableHead({ children, className = '', align = 'left', ...props }) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }[align] || 'text-left'

  return (
    <th scope="col" className={`py-3.5 px-5 font-semibold ${alignClass} ${className}`} {...props}>
      {children}
    </th>
  )
}

export function TableBody({ children, className = '', ...props }) {
  return (
    <tbody className={`divide-y divide-slate-200/70 bg-white ${className}`} {...props}>
      {children}
    </tbody>
  )
}

export function TableRow({ children, isZebra = false, className = '', hover = true, ...props }) {
  return (
    <tr
      className={`transition-colors duration-100 ${
        isZebra ? 'bg-slate-50/50' : 'bg-white'
      } ${hover ? 'hover:bg-slate-50' : ''} ${className}`}
      {...props}
    >
      {children}
    </tr>
  )
}

export function TableCell({ children, className = '', align = 'left', ...props }) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }[align] || 'text-left'

  return (
    <td className={`py-3.5 px-5 text-[#0F172A] ${alignClass} ${className}`} {...props}>
      {children}
    </td>
  )
}

export function TableEmpty({
  message = 'Tidak ada data ditemukan.',
  colSpan = 1,
  icon = null,
}) {
  return (
    <tr>
      <td colSpan={colSpan} className="py-12 px-4 text-center">
        <div className="flex flex-col items-center justify-center text-slate-400">
          {icon || <Inbox className="w-9 h-9 mb-2 stroke-1 text-slate-300" aria-hidden="true" />}
          <p className="text-sm font-medium text-slate-500">{message}</p>
        </div>
      </td>
    </tr>
  )
}

export function TablePagination({
  currentPage = 1,
  totalPages = 1,
  totalData = 0,
  limit = 10,
  onPageChange = () => {},
}) {
  const from = totalData === 0 ? 0 : (currentPage - 1) * limit + 1
  const to = Math.min(currentPage * limit, totalData)

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 bg-white text-xs text-slate-500 tabular-nums">
      <div>
        Menampilkan <span className="font-semibold text-[#0F172A]">{from}</span> -{' '}
        <span className="font-semibold text-[#0F172A]">{to}</span> dari{' '}
        <span className="font-semibold text-[#0F172A]">{totalData}</span> data
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="inline-flex items-center justify-center p-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          aria-label="Halaman Sebelumnya"
          title="Halaman Sebelumnya"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="px-2 font-medium text-[#0F172A]">
          Halaman {currentPage} dari {Math.max(totalPages, 1)}
        </span>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="inline-flex items-center justify-center p-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          aria-label="Halaman Selanjutnya"
          title="Halaman Selanjutnya"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default Table
