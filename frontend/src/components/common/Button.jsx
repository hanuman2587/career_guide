import { Loader2 } from 'lucide-react'

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-[#2563EB] to-[#1D56D8] text-white shadow-sm shadow-blue-600/20 hover:from-[#1D56D8] hover:to-[#1746B8]',
  secondary:
    'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300',
  soft: 'bg-blue-50 text-[#1D63ED] border border-blue-200/80 hover:bg-blue-100/80',
  danger: 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100',
}

/**
 * Reusable button component maintaining consistent dimensions, borders, and blue palette.
 */
function Button({
  children,
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  )
}

export default Button
