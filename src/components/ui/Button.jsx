import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-strong active:bg-brand-strong',
  gold:    'bg-brand text-white hover:bg-brand-strong active:bg-brand-strong text-sm font-semibold tracking-wide',
  outline: 'border border-border text-ink bg-white hover:bg-porcelain-warm active:bg-porcelain-warm',
  ghost:   'text-ink/70 hover:text-brand hover:bg-porcelain-warm',
  danger:  'bg-bordeaux text-white hover:bg-bordeaux/90',
}

const sizes = {
  sm:   'h-7 px-3 text-xs rounded',
  md:   'h-9 px-4 text-sm rounded-md',
  lg:   'h-11 px-6 text-sm rounded-md',
  icon: 'h-9 w-9 rounded-md flex items-center justify-center',
}

export default function Button({ variant = 'primary', size = 'md', className, children, ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
