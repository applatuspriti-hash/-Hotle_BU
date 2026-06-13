import { cn } from '@/lib/utils'

export default function FilterBar({ filters, count, className }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {filters.map(({ label, value, onChange, options }) => (
        <div key={label} className="flex items-center gap-2">
          <span className="text-2xs uppercase tracking-widest text-ink/40 whitespace-nowrap">{label}</span>
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="h-8 px-2 text-sm bg-white border border-border rounded-md text-ink focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold cursor-pointer"
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      ))}
      {count !== undefined && (
        <span className="ml-auto text-xs text-ink/40">{count} result{count !== 1 ? 's' : ''}</span>
      )}
    </div>
  )
}
