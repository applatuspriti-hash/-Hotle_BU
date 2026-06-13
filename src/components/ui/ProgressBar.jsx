import { cn } from '@/lib/utils'

export default function ProgressBar({ value, max = 100, variant = 'gold', className }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  const fill = variant === 'sage' ? 'bg-sage' : 'bg-gold'

  return (
    <div className={cn('h-1.5 w-full bg-border rounded-full overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-300', fill)}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
