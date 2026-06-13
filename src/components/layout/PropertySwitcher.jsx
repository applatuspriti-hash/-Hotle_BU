import { useState } from 'react'
import { ChevronDown, Building2 } from 'lucide-react'
import { hotels, currentProperty } from '@/data/hotels'
import { cn } from '@/lib/utils'

export default function PropertySwitcher() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(currentProperty)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 w-full px-3 py-2 rounded-md hover:bg-white/10 transition-colors text-left"
      >
        <Building2 size={14} className="text-gold shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-white leading-tight truncate">{selected.name.split('—')[0].trim()}</p>
          <p className="text-2xs text-white/40 truncate">{selected.island}</p>
        </div>
        <ChevronDown size={12} className={cn('text-white/40 shrink-0 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-ink-light border border-white/10 rounded-md shadow-modal z-50 overflow-hidden">
          {hotels.map((h) => (
            <button
              key={h.id}
              onClick={() => { setSelected(h); setOpen(false) }}
              className={cn(
                'w-full px-3 py-2.5 text-left text-xs hover:bg-white/10 transition-colors',
                h.id === selected.id ? 'text-gold' : 'text-white/70',
              )}
            >
              <p className="font-medium">{h.name.split('—')[0].trim()}</p>
              <p className="text-2xs text-white/30">{h.island} · {h.totalRooms} rooms</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
