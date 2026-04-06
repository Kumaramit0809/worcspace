// Select Component
import { ChevronDownIcon } from './Icons'


export default function Select({
  label,
  options = [],
  placeholder = 'Select...',
  required,
  error,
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
      <div className="relative">
        <select
          className={[
            'w-full h-10 pl-3 pr-8 rounded-lg border border-slate-200 text-sm text-navy bg-white appearance-none',
            'transition-all duration-150 cursor-pointer',
            'focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary',
            error ? 'border-red-400 focus:ring-red-200' : '',
            className,
          ].join(' ')}
          {...rest}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
          <ChevronDownIcon />
        </span>
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
