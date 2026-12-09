import { Loader2 } from 'lucide-react'

function PageLoader({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 text-slate-600">
      <Loader2 className="h-8 w-8 animate-spin text-[#1D63ED]" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}

export default PageLoader
