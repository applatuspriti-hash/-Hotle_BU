import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function SearchInput({ value, onChange, placeholder = 'Search…', className }) {
  return (
    <div className={cn('relative', className)}>
      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-9 pl-9 pr-3 text-sm bg-white border border-border rounded-md text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-colors"
      />
    </div>
  )
}
