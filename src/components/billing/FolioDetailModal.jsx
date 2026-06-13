import { useState } from 'react'
import { Plus, Printer } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import StatusBadge from '@/components/shared/StatusBadge'
import Button from '@/components/ui/Button'
import AddChargeModal from './AddChargeModal'
import PostPaymentModal from './PostPaymentModal'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { useData } from '@/context/DataContext'
import { formatCurrency } from '@/lib/utils'

export default function FolioDetailModal({ folioId, onClose }) {
  const { folios, guests } = useData()
  const [addChargeOpen, setAddChargeOpen] = useState(false)
  const [postPaymentOpen, setPostPaymentOpen] = useState(false)

  const folio = folios.find(f => f.id === folioId)
  if (!folio) return null

  const guest = guests.find(g => g.id === folio.guestId)

  function handlePrint() {
    const subtotalAmt = folio.items.reduce((s, i) => s + i.amount, 0)
    const taxAmt      = folio.items.reduce((s, i) => s + i.tax, 0)
    const totalAmt    = subtotalAmt + taxAmt
    const rows = folio.items.map(i =>
      `<tr><td>${i.description}</td><td>${i.department}</td><td style="text-align:right">€${i.amount.toFixed(2)}</td><td style="text-align:right">€${i.tax.toFixed(2)}</td></tr>`
    ).join('')
    const win = window.open('', '_blank', 'width=700,height=900')
    win.document.write(`<!DOCTYPE html><html><head><title>Folio ${folio.id}</title>
    <style>body{font-family:Georgia,serif;padding:40px;color:#1a1a1a}h1{font-size:22px;margin-bottom:4px}
    .meta{color:#777;font-size:13px;margin-bottom:32px}table{width:100%;border-collapse:collapse;font-size:14px}
    th{text-align:left;border-bottom:1px solid #ccc;padding:6px 8px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#888}
    td{padding:8px 8px;border-bottom:1px solid #eee}.totals{margin-top:24px;margin-left:auto;width:220px}
    .totals div{display:flex;justify-content:space-between;padding:4px 0;font-size:14px}
    .totals .total{font-weight:bold;border-top:1px solid #ccc;padding-top:8px;margin-top:4px}
    .balance{color:#c0392b;font-weight:bold}.settled{color:#27ae60;font-weight:bold}
    @media print{button{display:none}}</style></head><body>
    <h1>Lumière Collection — Invoice</h1>
    <div class="meta">Folio ${folio.id} · Reservation ${folio.reservationId}<br>
    Guest: ${guest?.firstName ?? ''} ${guest?.lastName ?? ''}<br>
    Payment: ${folio.paymentMethod} · Currency: ${folio.currency}</div>
    <table><thead><tr><th>Description</th><th>Dept</th><th style="text-align:right">Net</th><th style="text-align:right">Tax</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <div class="totals">
      <div><span>Subtotal</span><span>€${subtotalAmt.toFixed(2)}</span></div>
      <div><span>Taxes</span><span>€${taxAmt.toFixed(2)}</span></div>
      <div class="total"><span>Total</span><span>€${totalAmt.toFixed(2)}</span></div>
      ${folio.balance > 0
        ? `<div class="balance"><span>Balance Due</span><span>€${folio.balance.toFixed(2)}</span></div>`
        : `<div class="settled"><span>Balance Due</span><span>€0.00</span></div>`}
    </div>
    <script>window.onload=()=>window.print()</script></body></html>`)
    win.document.close()
  }
  const subtotal = folio.items.reduce((s, i) => s + i.amount, 0)
  const taxes    = folio.items.reduce((s, i) => s + i.tax, 0)
  const isSettled = folio.status === 'settled' || folio.status === 'void'

  return (
    <>
      <Modal open={!!folioId} onClose={onClose} title={`Folio ${folio.id}`} size="md">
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
          <div className="ml-auto w-52 space-y-1">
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
            {folio.balance === 0 && (
              <div className="flex justify-between text-sage text-sm font-semibold">
                <span>Balance Due</span>
                <span className="font-mono-data">{formatCurrency(0)}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-border">
          <div className="flex gap-2">
            {!isSettled && (
              <Button variant="ghost" size="sm" onClick={() => setAddChargeOpen(true)}>
                <Plus size={13} /> Add Charge
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={handlePrint}>
              <Printer size={13} /> Print Invoice
            </Button>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>Close</Button>
            {!isSettled && folio.balance > 0 && (
              <Button variant="gold" onClick={() => setPostPaymentOpen(true)}>
                Post Payment
              </Button>
            )}
          </div>
        </div>
      </Modal>

      <AddChargeModal
        open={addChargeOpen}
        onClose={() => setAddChargeOpen(false)}
        folioId={folio.id}
      />
      <PostPaymentModal
        open={postPaymentOpen}
        onClose={() => setPostPaymentOpen(false)}
        folio={folio}
      />
    </>
  )
}
