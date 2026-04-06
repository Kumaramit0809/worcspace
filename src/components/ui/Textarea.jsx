// Textarea Component

export default function Textarea({
  label,
  placeholder,
  required,
  error,
  rows = 4,
  className = '',
  ...rest
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-navy">
          {label}
          {required && <span className="text-primary ml-0.5">*</span>}
        </label>
      )}
      <textarea
        rows={rows}
        placeholder={placeholder}
        className={[
          'w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm text-navy placeholder:text-slate-400',
          'bg-white transition-all duration-150 resize-none',
          'focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary',
          error ? 'border-red-400 focus:ring-red-200' : '',
          className,
        ].join(' ')}
        {...rest}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
