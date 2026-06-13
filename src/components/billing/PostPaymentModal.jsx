import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { FormField, Input, Select } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'
import { formatCurrency } from '@/lib/utils'

const METHODS = ['Visa', 'Mastercard', 'Amex', 'Cash', 'Bank Transfer']

export default function PostPaymentModal({ open, onClose, folio }) {
  const { postFolioPayment } = useData()
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('')
  const [errors, setErrors] = useState({})

  if (!folio) return null

  function validate() {
    const e = {}
    const n = parseFloat(amount)
    if (!amount || isNaN(n) || n <= 0) e.amount = 'Valid amount required'
    if (n > folio.balance) e.amount = `Cannot exceed balance due (${formatCurrency(folio.balance)})`
    if (!method) e.method = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    if (!validate()) return
    postFolioPayment(folio.id, parseFloat(amount))
    setAmount('')
    setMethod('')
    setErrors({})
    onClose()
  }

  function handleClose() {
    setAmount('')
    setMethod('')
    setErrors({})
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Post Payment" size="sm">
      <form onSubmit={handleSubmit}>
        <div className="px-6 py-5 space-y-4">
          <div className="p-3 bg-porcelain rounded-lg flex justify-between text-sm">
            <span className="text-ink/50">Balance Due</span>
            <span className="font-mono-data font-semibold text-bordeaux">{formatCurrency(folio.balance)}</span>
          </div>
          <FormField label="Payment Amount (EUR)" error={errors.amount}>
            <Input
              type="number"
              min="0.01"
              step="0.01"
              max={folio.balance}
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder={String(folio.balance)}
              autoFocus
            />
          </FormField>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAmount(String(folio.balance))}
            >
              Full balance
            </Button>
          </div>
          <FormField label="Payment Method" error={errors.method}>
            <Select value={method} onChange={e => setMethod(e.target.value)}>
              <option value="">Select…</option>
              {METHODS.map(m => <option key={m} value={m}>{m}</option>)}
            </Select>
          </FormField>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
          <Button variant="outline" type="button" onClick={handleClose}>Cancel</Button>
          <Button variant="gold" type="submit">Confirm Payment</Button>
        </div>
      </form>
    </Modal>
  )
}
