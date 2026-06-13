import { cn } from '@/lib/utils'

const tones = {
  neutral: 'bg-ink/8 text-ink/60 border-ink/10',
  gold:    'bg-gold-faint text-gold-dark border-gold-light',
  success: 'bg-sage-light text-sage border-sage/20',
  danger:  'bg-bordeaux-light text-bordeaux border-bordeaux/20',
  info:    'bg-ocean-light text-ocean border-ocean/20',
  warning: 'bg-amber-light text-amber-warm border-amber-warm/30',
  ink:     'bg-ink text-white border-ink',
}

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-2xs font-medium border tracking-wide whitespace-nowrap',
        tones[tone] ?? tones.neutral,
        className,
      )}
    >
      {children}
    </span>
  )
}
