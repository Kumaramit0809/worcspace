// KnowledgeBaseCard Component 
import { useState, useRef, useEffect } from 'react'
import { DotsMenuIcon } from '../ui/Icons'

const MENU_ITEMS = ['View', 'Edit', 'Duplicate', 'Delete']

export default function KnowledgeBaseCard({ id, title, description, createdOn, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const menuRef = useRef(null)

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
        setConfirmDelete(false)
      }
    }
    if (menuOpen) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  const handleMenuAction = (e, item) => {
    e.stopPropagation()
    if (item === 'Delete') {
      setConfirmDelete(true)
      return
    }
    setMenuOpen(false)
  }

  const handleConfirmDelete = (e) => {
    e.stopPropagation()
    setMenuOpen(false)
    setConfirmDelete(false)
    onDelete(id)
  }

  return (
    <article
      className="bg-white rounded-xl border border-slate-100 p-4 flex flex-col gap-3 card-hover group cursor-pointer"
      aria-label={`Knowledge base: ${title}`}
    >
      {/* ── Card Header ── */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-navy leading-snug group-hover:text-primary transition-colors duration-150 line-clamp-1">
          {title}
        </h3>

        {/* ── Dots Menu ── */}
        <div className="relative shrink-0" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setMenuOpen((v) => !v)
              setConfirmDelete(false)
            }}
            className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all duration-150 opacity-0 group-hover:opacity-100 focus:opacity-100"
            aria-label="Card options"
            aria-expanded={menuOpen}
            aria-haspopup="true"
          >
            <DotsMenuIcon />
          </button>

          {/* Dropdown */}
          {menuOpen && (
            <div
              className="absolute right-0 top-8 w-40 bg-white rounded-lg border border-slate-100 shadow-modal py-1 z-20 animate-scale-in"
              role="menu"
            >
              {!confirmDelete ? (
                MENU_ITEMS.map((item) => (
                  <button
                    key={item}
                    role="menuitem"
                    onClick={(e) => handleMenuAction(e, item)}
                    className={`w-full text-left px-3 py-1.5 text-xs font-medium transition-colors duration-100 ${
                      item === 'Delete'
                        ? 'text-red-500 hover:bg-red-50'
                        : 'text-slate-600 hover:bg-indigo-50 hover:text-primary'
                    }`}
                  >
                    {item}
                  </button>
                ))
              ) : (
                /* Inline delete confirmation */
                <div className="px-3 py-2">
                  <p className="text-xs text-slate-600 mb-2 leading-snug">
                    Delete <span className="font-semibold text-navy">"{title}"</span>? This cannot be undone.
                  </p>
                  <div className="flex gap-1.5">
                    <button
                      onClick={handleConfirmDelete}
                      className="flex-1 py-1 rounded-md bg-red-500 text-white text-xs font-semibold hover:bg-red-600 transition-colors"
                    >
                      Delete
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setConfirmDelete(false) }}
                      className="flex-1 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Description ── */}
      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 flex-1">
        {description}
      </p>

      {/* ── Footer ── */}
      <div className="flex items-center gap-1.5 pt-1 border-t border-slate-50">
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">
          Created On:
        </span>
        <span className="text-[10px] text-slate-500 font-semibold">{createdOn}</span>
      </div>
    </article>
  )
}
