import { AlertCircle, CheckCircle2, Info } from 'lucide-react'

export function ErrorMessage({ message, className = '' }) {
  if (!message) return null
  return (
    <div
      role="alert"
      className={`flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 ${className}`}
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
      <span>{message}</span>
    </div>
  )
}

export function SuccessMessage({ message, className = '' }) {
  if (!message) return null
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ${className}`}
    >
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
      <span>{message}</span>
    </div>
  )
}

export function InfoMessage({ message, className = '' }) {
  if (!message) return null
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-[#0F1F40] ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D63ED]" />
      <span>{message}</span>
    </div>
  )
}
