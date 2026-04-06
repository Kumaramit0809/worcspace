import { useState, useEffect, useRef } from 'react'
import { CloseIcon } from '../ui/Icons'
import Input from '../ui/Input'
import Textarea from '../ui/Textarea'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { vectorStoreOptions, embeddingModelOptions } from '../../data/mockData'

const INITIAL_FORM = {
  title: '',
  description: '',
  vectorStore: '',
  embeddingModel: '',
}

export default function CreateKnowledgeBaseModal({ open, onClose, onSubmit }) {
  const [form, setForm]     = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const firstInputRef = useRef(null)

  // Focus first input when drawer opens
  useEffect(() => {
    if (open) {
      setForm(INITIAL_FORM)
      setErrors({})
      setSuccess(false)
      setTimeout(() => firstInputRef.current?.focus(), 150)
    }
  }, [open])

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    if (open) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  // Validation 
  function validate() {
    const errs = {}
    if (!form.title.trim())        errs.title        = 'Name is required'
    if (!form.vectorStore)         errs.vectorStore   = 'Please select a vector store'
    if (!form.embeddingModel)      errs.embeddingModel = 'Please select an embedding model'
    return errs
  }

  // Handlers 
  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    
    await new Promise((r) => setTimeout(r, 600))
    onSubmit(form)           
    setLoading(false)
    setSuccess(true)
    setTimeout(() => {
      setSuccess(false)
      onClose()
    }, 800)
  }

  // Render
  return (
    <>
      {/* ── Backdrop ── */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-navy/30 backdrop-blur-[2px] z-40 transition-opacity duration-250 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      {/* ── Drawer Panel ── */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Create New Knowledge Base"
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-modal z-50 flex flex-col
          transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* ── Header ── */}
        <div className="flex items-start justify-between px-5 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-navy">Create New Knowledge Base</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all duration-150 shrink-0 ml-3 mt-0.5"
            aria-label="Close panel"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* ── Form Body ── */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {/* Name */}
          <Input
            ref={firstInputRef}
            label="Name (Cannot be edited later)"
            placeholder="Name"
            required
            value={form.title}
            onChange={handleChange('title')}
            error={errors.title}
          />

          {/* Description */}
          <Textarea
            label="Description"
            placeholder="Description"
            rows={4}
            value={form.description}
            onChange={handleChange('description')}
          />

          {/* Vector Store */}
          <Select
            label="Vector Store"
            placeholder="Select vector store..."
            required
            options={vectorStoreOptions}
            value={form.vectorStore}
            onChange={handleChange('vectorStore')}
            error={errors.vectorStore}
          />

          {/* LLM Embedding Model */}
          <Select
            label="LLM Embedding Model"
            placeholder="text-embedding-ada-002"
            required
            options={embeddingModelOptions}
            value={form.embeddingModel}
            onChange={handleChange('embeddingModel')}
            error={errors.embeddingModel}
          />

          {/* localStorage notice */}
          <p className="text-[10px] text-slate-400 leading-relaxed bg-indigo-50 rounded-lg px-3 py-2 border border-indigo-100">
            💾 Your knowledge bases are saved locally in your browser's storage and will
            persist across page refreshes.
          </p>
        </div>

        {/* ── Footer ── */}
        <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <Button variant="ghost" size="md" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            loading={loading}
            onClick={handleSubmit}
            className={success ? '!bg-emerald-500' : ''}
          >
            {success ? '✓ Saved!' : 'Create'}
          </Button>
        </div>
      </aside>
    </>
  )
}
