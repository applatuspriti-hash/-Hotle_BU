import Modal from '@/components/ui/Modal'
import StatusBadge from '@/components/shared/StatusBadge'
import Button from '@/components/ui/Button'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { guests } from '@/data/guests'
import { formatCurrency } from '@/lib/utils'

export default function FolioDetailModal({ folio, onClose }) {
  if (!folio) return null

  const guest = guests.find(g => g.id === folio.guestId)
  const subtotal = folio.items.reduce((s, i) => s + i.amount, 0)
  const taxes = folio.items.reduce((s, i) => s + i.tax, 0)

  return (
    <Modal open={!!folio} onClose={onClose} title={`Folio ${folio.id}`} size="md">
      <div className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-porcelain rounded-lg">
          <div>
            <p className="font-medium text-ink">{guest?.firstName} {guest?.lastName}</p>
            <p className="text-xs text-ink/40">{folio.paymentMethod}</p>
          </div>
          <div className="text-right">
            <StatusBadge domain="folio" status={folio.status} />
            <p className="text-xs text-ink/40 mt-1">{folio.currency}</p>
          </div>
        </div>

        {/* Line items */}
        <Table>
          <THead>
            <tr>
              <Th>Description</Th>
              <Th>Dept.</Th>
              <Th className="text-right">Net</Th>
              <Th className="text-right">Tax</Th>
            </tr>
          </THead>
          <TBody>
            {folio.items.map((item, i) => (
              <Tr key={i}>
                <Td>{item.description}</Td>
                <Td><span className="text-xs text-ink/50">{item.department}</span></Td>
                <Td className="text-right font-mono-data text-sm">{formatCurrency(item.amount)}</Td>
                <Td className="text-right font-mono-data text-sm text-ink/40">{formatCurrency(item.tax)}</Td>
              </Tr>
            ))}
          </TBody>
        </Table>

        {/* Totals */}
        <div className="ml-auto w-48 space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-ink/50">Subtotal</span>
            <span className="font-mono-data">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink/50">Taxes</span>
            <span className="font-mono-data">{formatCurrency(taxes)}</span>
          </div>
          <div className="flex justify-between font-medium text-sm pt-2 border-t border-border">
            <span>Total</span>
            <span className="font-mono-data">{formatCurrency(subtotal + taxes)}</span>
          </div>
          {folio.balance > 0 && (
            <div className="flex justify-between text-bordeaux text-sm font-semibold">
              <span>Balance Due</span>
              <span className="font-mono-data">{formatCurrency(folio.balance)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
        <Button variant="outline" onClick={onClose}>Close</Button>
        <Button variant="gold">Post Payment</Button>
      </div>
    </Modal>
  )
}
