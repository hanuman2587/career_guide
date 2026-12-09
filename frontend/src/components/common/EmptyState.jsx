import { FolderOpen } from 'lucide-react'

function EmptyState({ icon: Icon = FolderOpen, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1D63ED]">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-4 font-display text-base font-bold text-[#0F1F40]">{title}</h3>
      {description && <p className="mt-1.5 max-w-md text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export default EmptyState
