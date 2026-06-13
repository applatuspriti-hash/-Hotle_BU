import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

const sizes = {
  sm: 'max-w-md',
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
}

export default function Modal({ open, onClose, title, size = 'md', children }) {
  useEffect(() => {
    if (!open) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* panel */}
      <div
        className={cn(
          'relative z-10 w-full bg-white rounded-xl shadow-modal flex flex-col max-h-[90vh]',
          sizes[size],
        )}
      >
        {/* header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <h2 className="font-display text-xl font-medium text-ink">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-ink/40 hover:text-ink hover:bg-porcelain transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        {/* content */}
        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  )
}
