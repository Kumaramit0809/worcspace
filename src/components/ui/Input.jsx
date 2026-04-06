// Input Component 
import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  { label, placeholder, required, error, className = '', ...rest },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-navy">
          {label}
          {required && <span className="text-primary ml-0.5">*</span>}
        </label>
      )}
      <input
        ref={ref}
        placeholder={placeholder}
        className={[
          'w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy placeholder:text-slate-400',
          'bg-white transition-all duration-150',
          'focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary',
          error ? 'border-red-400 focus:ring-red-200 focus:border-red-400' : '',
          className,
        ].join(' ')}
        {...rest}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
})

export default Input
