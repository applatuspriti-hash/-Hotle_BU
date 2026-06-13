import { cn } from '@/lib/utils'

export function Table({ className, children }) {
  return (
    <div className="overflow-x-auto">
      <table className={cn('w-full text-sm', className)}>{children}</table>
    </div>
  )
}

export function THead({ children }) {
  return <thead className="bg-porcelain border-b border-border">{children}</thead>
}

export function Th({ className, children, ...props }) {
  return (
    <th
      className={cn('px-4 py-2.5 text-left text-2xs font-medium uppercase tracking-widest text-ink/40', className)}
      {...props}
    >
      {children}
    </th>
  )
}

export function TBody({ children }) {
  return <tbody className="divide-y divide-border">{children}</tbody>
}

export function Tr({ onClick, className, children }) {
  return (
    <tr
      onClick={onClick}
      className={cn('transition-colors duration-100', onClick && 'cursor-pointer hover:bg-gold-faint/60', className)}
    >
      {children}
    </tr>
  )
}

export function Td({ className, children, ...props }) {
  return (
    <td className={cn('px-4 py-3 align-middle', className)} {...props}>
      {children}
    </td>
  )
}
