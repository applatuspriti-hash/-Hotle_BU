import { useState, useEffect } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import SlidePanel from '@/components/ui/SlidePanel'
import Button from '@/components/ui/Button'
import { FormField, Input, Select } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'
import { formatCurrency } from '@/lib/utils'

const DEPARTMENTS = ['Rooms', 'F&B', 'Spa', 'Transport', 'Concierge', 'Other']
const PAYMENT_METHODS = ['Visa', 'Mastercard', 'Amex', 'Cash', 'Bank Transfer', 'Room Charge']
const TAX_RATE = 0.09

const EMPTY_CHARGE = { description: '', department: 'Rooms', amount: '' }

export default function NewFolioPanel({ open, onClose }) {
  const { reservations, guests, rooms, folios, addFolio } = useData()

  const [reservationId, setReservationId] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [charges, setCharges] = useState([{ ...EMPTY_CHARGE }])
  const [errors, setErrors] = useState({})

  // Reservations that don't already have a folio
  const eligibleRes = reservations.filter(
    r => !folios.find(f => f.reservationId === r.id) &&
         ['confirmed', 'checked_in', 'checked_out'].includes(r.status)
  )

  const selectedRes = reservations.find(r => r.id === reservationId)
  const selectedGuest = selectedRes ? guests.find(g => g.id === selectedRes.guestId) : null
  const selectedRoom = selectedRes ? rooms.find(r => r.id === selectedRes.roomId) : null

  // Auto-populate room charge when reservation selected
  useEffect(() => {
    if (!selectedRes) return
    setCharges([{
      description: `Room ${selectedRoom?.number ?? ''} — ${selectedRes.total > 0 ? 'Room Charge' : 'Accommodation'}`,
      department: 'Rooms',
      amount: String(selectedRes.total || ''),
    }])
  }, [reservationId])

  function addCharge() {
    setCharges(prev => [...prev, { ...EMPTY_CHARGE }])
  }

  function removeCharge(i) {
    setCharges(prev => prev.filter((_, idx) => idx !== i))
  }

  function setCharge(i, key, val) {
    setCharges(prev => prev.map((c, idx) => idx === i ? { ...c, [key]: val } : c))
  }

  function validate() {
    const e = {}
    if (!reservationId) e.reservationId = 'Select a reservation'
    if (!paymentMethod.trim()) e.paymentMethod = 'Required'
    charges.forEach((c, i) => {
      if (!c.description.trim()) e[`desc_${i}`] = 'Required'
      if (!c.amount || isNaN(Number(c.amount)) || Number(c.amount) <= 0) e[`amt_${i}`] = 'Valid amount required'
    })
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    addFolio({
      reservationId,
      guestId: selectedRes.guestId,
      paymentMethod,
      items: charges.map(c => ({
        description: c.description,
        department: c.department,
        amount: parseFloat(c.amount),
      })),
    })
    handleClose()
  }

  function handleClose() {
    setReservationId('')
    setPaymentMethod('')
    setCharges([{ ...EMPTY_CHARGE }])
    setErrors({})
    onClose()
  }

  const subtotal = charges.reduce((s, c) => s + (parseFloat(c.amount) || 0), 0)
  const taxes = subtotal * TAX_RATE
  const total = subtotal + taxes

  return (
    <SlidePanel
      open={open}
      onClose={handleClose}
      title="New Folio"
      subtitle="Create a billing folio for a reservation"
      width="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

          {/* Reservation */}
          <div className="space-y-4">
            <h3 className="text-2xs font-semibold uppercase tracking-widest text-ink/40">Reservation</h3>
            <FormField label="Reservation" error={errors.reservationId}>
              <Select value={reservationId} onChange={e => setReservationId(e.target.value)}>
                <option value="">Select a reservation…</option>
                {eligibleRes.map(r => {
                  const g = guests.find(g => g.id === r.guestId)
                  return (
                    <option key={r.id} value={r.id}>
                      {r.id} — {g?.firstName} {g?.lastName} ({r.checkIn} → {r.checkOut})
                    </option>
                  )
                })}
              </Select>
            </FormField>

            {selectedGuest && (
              <div className="flex items-center gap-3 p-3 bg-porcelain rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm text-ink">{selectedGuest.firstName} {selectedGuest.lastName}</p>
                  <p className="text-xs text-ink/40">{selectedGuest.email}</p>
                </div>
                {selectedRoom && (
                  <div className="text-right">
                    <p className="text-xs font-mono-data text-ink/60">Room {selectedRoom.number}</p>
                    <p className="text-xs text-ink/40">{selectedRes.checkIn} → {selectedRes.checkOut}</p>
                  </div>
                )}
              </div>
            )}

            <FormField label="Payment Method" error={errors.paymentMethod}>
              <Select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                <option value="">Select…</option>
                {PAYMENT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
              </Select>
            </FormField>
          </div>

          {/* Charges */}
          <div className="space-y-3">
            <h3 className="text-2xs font-semibold uppercase tracking-widest text-ink/40">Charges</h3>

            {charges.map((c, i) => (
              <div key={i} className="p-3 border border-border rounded-lg space-y-3 relative">
                {charges.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeCharge(i)}
                    className="absolute top-2.5 right-2.5 p-1 text-ink/30 hover:text-bordeaux transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
                <FormField label="Description" error={errors[`desc_${i}`]}>
                  <Input
                    value={c.description}
                    onChange={e => setCharge(i, 'description', e.target.value)}
                    placeholder="Room 301 — 5 nights"
                  />
                </FormField>
                <div className="grid grid-cols-2 gap-3">
                  <FormField label="Department">
                    <Select value={c.department} onChange={e => setCharge(i, 'department', e.target.value)}>
                      {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </Select>
                  </FormField>
                  <FormField label="Amount (EUR)" error={errors[`amt_${i}`]}>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={c.amount}
                      onChange={e => setCharge(i, 'amount', e.target.value)}
                      placeholder="0.00"
                    />
                  </FormField>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addCharge}
              className="flex items-center gap-1.5 text-xs text-brand hover:text-brand-strong font-medium transition-colors"
            >
              <Plus size={13} /> Add another charge
            </button>
          </div>

          {/* Summary */}
          {subtotal > 0 && (
            <div className="p-4 bg-porcelain rounded-lg space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-ink/50">Subtotal</span>
                <span className="font-mono-data">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink/50">Tax (9%)</span>
                <span className="font-mono-data">{formatCurrency(taxes)}</span>
              </div>
              <div className="flex justify-between font-semibold text-sm pt-1.5 border-t border-border">
                <span>Total Due</span>
                <span className="font-mono-data">{formatCurrency(total)}</span>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-border flex justify-end gap-3 shrink-0">
          <Button variant="outline" type="button" onClick={handleClose}>Cancel</Button>
          <Button variant="gold" type="submit">Create Folio</Button>
        </div>
      </form>
    </SlidePanel>
  )
}
