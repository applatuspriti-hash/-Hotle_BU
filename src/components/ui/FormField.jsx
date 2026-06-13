import { cn } from '@/lib/utils'

const inputBase =
  'w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-colors disabled:opacity-50'

export function FormField({ label, helper, error, className, children }) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && <label className="text-2xs font-medium uppercase tracking-widest text-ink/50">{label}</label>}
      {children}
      {helper && <p className="text-xs text-ink/40">{helper}</p>}
      {error && <p className="text-xs text-bordeaux">{error}</p>}
    </div>
  )
}

export function Input({ className, ...props }) {
  return <input className={cn(inputBase, className)} {...props} />
}

export function Select({ className, children, ...props }) {
  return (
    <select className={cn(inputBase, 'cursor-pointer', className)} {...props}>
      {children}
    </select>
  )
}

export function Textarea({ className, ...props }) {
  return <textarea className={cn(inputBase, 'resize-none', className)} {...props} />
}
