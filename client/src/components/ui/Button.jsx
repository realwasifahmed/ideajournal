import { Loader2 } from 'lucide-react'

const variantStyles = {
  primary:
    'bg-brand text-white shadow-sm hover:bg-brand-hover hover:shadow-md active:bg-brand-active focus:ring-2 focus:ring-brand/20 focus:ring-offset-2',
  secondary:
    'bg-surface text-text-primary border border-border hover:bg-background hover:border-slate-300 focus:ring-2 focus:ring-brand/20 focus:ring-offset-2',
  ghost:
    'bg-transparent text-text-secondary hover:bg-slate-100 focus:ring-2 focus:ring-brand/20 focus:ring-offset-2',
  danger:
    'bg-red-50 text-red-600 hover:bg-red-100 focus:ring-2 focus:ring-red-500/20 focus:ring-offset-2',
}

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  isLoading = false,
  disabled = false,
  className = '',
  ...props
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-150 ease-out disabled:opacity-50 disabled:cursor-not-allowed'

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`${base} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {isLoading && (
        <Loader2 className="absolute h-4 w-4 animate-spin" />
      )}
      <span className={`inline-flex items-center gap-2 ${isLoading ? 'opacity-0' : ''}`}>
        {children}
      </span>
    </button>
  )
}
