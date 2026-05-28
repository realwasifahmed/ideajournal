import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  { label, error, className = '', ...props },
  ref
) {
  const inputBase =
    'w-full rounded-md border bg-surface px-3 py-2 text-sm text-text-primary placeholder-text-tertiary transition-all duration-150 ease-out focus:outline-none'
  const inputState = error
    ? 'border-danger ring-2 ring-red-500/20 focus:border-danger'
    : 'border-border focus:border-brand focus:ring-2 focus:ring-brand/20'

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-text-secondary">
          {label}
        </label>
      )}
      <input ref={ref} className={`${inputBase} ${inputState}`} {...props} />
      {error && (
        <p className="mt-1.5 text-xs text-danger">{error}</p>
      )}
    </div>
  )
})

export default Input
