import { SearchX } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function EmptyState({ icon: Icon = SearchX, title = 'No results', hint, className }) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      <Icon size={36} className="text-ink/15 mb-4" />
      <p className="font-medium text-ink/50">{title}</p>
      {hint && <p className="mt-1 text-sm text-ink/30">{hint}</p>}
    </div>
  )
}
