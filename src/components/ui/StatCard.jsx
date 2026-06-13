import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ label, value, delta, deltaLabel, accent, className }) {
  const positive = delta >= 0

  return (
    <div
      className={cn(
        'rounded-lg border p-5 flex flex-col gap-2',
        accent
          ? 'bg-ink border-ink text-white'
          : 'bg-white border-border shadow-card text-ink',
        className,
      )}
    >
      <p className={cn('micro-label', accent ? 'text-gold-light/70' : '')}>{label}</p>
      <p className={cn('stat-numeral text-4xl', accent ? 'text-white' : 'text-ink')}>{value}</p>
      {accent && <span className="gold-rule" />}
      {delta !== undefined && (
        <div className={cn('flex items-center gap-1 text-xs', accent ? 'text-gold-light/80' : 'text-ink/50')}>
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span className={positive ? 'text-sage' : 'text-bordeaux'}>
            {positive ? '+' : ''}{delta}%
          </span>
          {deltaLabel && <span className="text-ink/40">{deltaLabel}</span>}
        </div>
      )}
    </div>
  )
}
