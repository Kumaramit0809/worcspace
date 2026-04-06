// KnowledgeBaseGrid

import { useState, useMemo } from 'react'
import KnowledgeBaseCard from './KnowledgeBaseCard'
import {
  SearchIcon,
  ChevronsLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsRightIcon,
} from '../ui/Icons'

const PAGE_SIZES = [10, 20, 50]

// Empty State
function EmptyState({ isFiltered }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center select-none">
      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-primary/40" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 11h12M10 16h12M10 21h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <p className="text-sm font-semibold text-navy/60">
        {isFiltered ? 'No results found' : 'No Knowledge Bases Found'}
      </p>
      <p className="text-xs text-slate-400 mt-1 max-w-xs">
        {isFiltered
          ? 'Try a different search term.'
          : 'Click "Create New" to add your first knowledge base.'}
      </p>
    </div>
  )
}


export default function KnowledgeBaseGrid({ items, onDelete }) {
  const [search, setSearch]     = useState('')
  const [pageSize, setPageSize] = useState(10)
  const [page, setPage]         = useState(1)

  // Filtered list
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (kb) =>
        kb.title.toLowerCase().includes(q) ||
        kb.description.toLowerCase().includes(q)
    )
  }, [items, search])

  // Pagination math 
  const totalPages   = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage     = Math.min(page, totalPages)
  const startIdx     = (safePage - 1) * pageSize
  const paginated    = filtered.slice(startIdx, startIdx + pageSize)

  const goTo = (p) => setPage(Math.max(1, Math.min(p, totalPages)))

  // Reset page when search/pageSize changes
  const handleSearch = (e) => { setSearch(e.target.value); setPage(1) }
  const handlePageSize = (e) => { setPageSize(Number(e.target.value)); setPage(1) }

  return (
    <div className="flex flex-col h-full">

      {/* ── Toolbar: Search ── */}
      <div className="flex items-center justify-between mb-5 gap-3">
        <label className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 h-9 w-64 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all duration-150">
          <SearchIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={handleSearch}
            className="flex-1 bg-transparent text-xs text-navy placeholder:text-slate-400 focus:outline-none"
          />
        </label>
      </div>

      {/* ── Card Grid ── */}
      {paginated.length === 0 ? (
        <div className="flex-1">
          <EmptyState isFiltered={search.trim().length > 0} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 content-start">
          {paginated.map((kb) => (
            <KnowledgeBaseCard
              key={kb.id}
              {...kb}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {/* ── Pagination Footer ── */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 flex-wrap gap-3">
        {/* Row count */}
        <span className="text-xs text-slate-500">
          {filtered.length} {filtered.length === 1 ? 'row' : 'rows'}
        </span>

        {/* Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Rows per page */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-500 whitespace-nowrap">Rows per page</span>
            <select
              value={pageSize}
              onChange={handlePageSize}
              className="h-7 px-1.5 rounded-md border border-slate-200 text-xs text-navy bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer"
            >
              {PAGE_SIZES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Page label */}
          <span className="text-xs text-slate-500 whitespace-nowrap">
            page {safePage} of {totalPages}
          </span>

          {/* Page buttons */}
          <div className="flex items-center gap-0.5">
            {[
              { icon: <ChevronsLeftIcon />,  action: () => goTo(1),           disabled: safePage === 1,          label: 'First page' },
              { icon: <ChevronLeftIcon />,   action: () => goTo(safePage - 1), disabled: safePage === 1,          label: 'Previous page' },
              { icon: <ChevronRightIcon />,  action: () => goTo(safePage + 1), disabled: safePage === totalPages, label: 'Next page' },
              { icon: <ChevronsRightIcon />, action: () => goTo(totalPages),   disabled: safePage === totalPages, label: 'Last page' },
            ].map(({ icon, action, disabled, label }) => (
              <button
                key={label}
                onClick={action}
                disabled={disabled}
                aria-label={label}
                className="w-7 h-7 flex items-center justify-center rounded-md text-slate-400 hover:text-primary hover:bg-indigo-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}
