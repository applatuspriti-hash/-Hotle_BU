import { cn } from '@/lib/utils'
import { initials } from '@/lib/utils'

const sizes = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
}

export default function Avatar({ firstName, lastName, size = 'md', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-gold-faint text-gold-dark font-medium font-display shrink-0',
        sizes[size],
        className,
      )}
    >
      {initials(firstName, lastName)}
    </span>
  )
}
