import { cn } from '@/lib/utils'

export function Tabs({ tabs, active, onChange, className }) {
  return (
    <div className={cn('flex border-b border-border gap-1', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            'px-4 py-2.5 text-sm font-medium transition-colors duration-150 border-b-2 -mb-px',
            active === tab.value
              ? 'border-gold text-ink'
              : 'border-transparent text-ink/40 hover:text-ink/70',
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={cn('ml-2 text-xs', active === tab.value ? 'text-gold' : 'text-ink/30')}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
