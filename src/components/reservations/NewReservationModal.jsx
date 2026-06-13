import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { FormField, Input, Select, Textarea } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'
import { ratePlans } from '@/data/ratePlans'
import { hotels } from '@/data/hotels'

const EMPTY = {
  guestId: '', hotelId: 'H-01', roomId: '', roomTypeId: '', ratePlanId: '',
  checkIn: '', checkOut: '', adults: 1, children: 0, infants: 0, specialRequests: '',
}

export default function NewReservationModal({ open, onClose }) {
  const { guests, rooms, roomTypes, addReservation } = useData()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(null)

  function set(k) { return (e) => setForm(f => ({ ...f, [k]: e.target.value })) }

  const availableRooms = rooms.filter(r =>
    r.status === 'available' && (!form.roomTypeId || r.typeId === form.roomTypeId)
  )

  function validate() {
    const e = {}
    if (!form.guestId)    e.guestId    = 'Select a guest'
    if (!form.roomId)     e.roomId     = 'Select a room'
    if (!form.checkIn)    e.checkIn    = 'Required'
    if (!form.checkOut)   e.checkOut   = 'Required'
    if (!form.ratePlanId) e.ratePlanId = 'Select a rate plan'
    if (form.checkIn && form.checkOut && form.checkIn >= form.checkOut)
      e.checkOut = 'Must be after check-in'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    const room = rooms.find(r => r.id === form.roomId)
    const rt = roomTypes.find(r => r.id === (room?.typeId ?? form.roomTypeId))
    const nights = Math.round((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000)
    const total = (rt?.baseRate ?? 0) * nights
    const res = addReservation({ ...form, roomTypeId: room?.typeId ?? form.roomTypeId, total, balance: total })
    setSuccess(res.id)
  }

  function handleClose() {
    setForm(EMPTY)
    setErrors({})
    setSuccess(null)
    onClose()
  }

  if (success) return (
    <Modal open={open} onClose={handleClose} title="Reservation Created" size="sm">
      <div className="p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-sage-light flex items-center justify-center mx-auto">
          <svg className="w-7 h-7 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <p className="font-display text-2xl text-ink">Confirmed</p>
          <p className="text-sm text-ink/50 mt-1">Reservation <span className="font-mono-data text-gold">{success}</span> has been created.</p>
        </div>
        <Button variant="gold" className="w-full" onClick={handleClose}>Done</Button>
      </div>
    </Modal>
  )

  return (
    <Modal open={open} onClose={handleClose} title="New Reservation" size="md">
      <div className="p-6 grid grid-cols-2 gap-4">
        <FormField label="Guest" className="col-span-2" error={errors.guestId}>
          <Select value={form.guestId} onChange={set('guestId')}>
            <option value="">Select guest…</option>
            {guests.map(g => <option key={g.id} value={g.id}>{g.firstName} {g.lastName}</option>)}
          </Select>
        </FormField>

        <FormField label="Property">
          <Select value={form.hotelId} onChange={set('hotelId')}>
            {hotels.map(h => <option key={h.id} value={h.id}>{h.name.split('—')[0].trim()}</option>)}
          </Select>
        </FormField>

        <FormField label="Room Type">
          <Select value={form.roomTypeId} onChange={set('roomTypeId')}>
            <option value="">Any type</option>
            {roomTypes.map(rt => <option key={rt.id} value={rt.id}>{rt.name}</option>)}
          </Select>
        </FormField>

        <FormField label="Room" error={errors.roomId} className="col-span-2">
          <Select value={form.roomId} onChange={set('roomId')}>
            <option value="">Select available room…</option>
            {availableRooms.map(r => {
              const rt = roomTypes.find(t => t.id === r.typeId)
              return <option key={r.id} value={r.id}>Room {r.number} — {rt?.name} · €{rt?.baseRate}/night</option>
            })}
          </Select>
        </FormField>

        <FormField label="Check-in" error={errors.checkIn}>
          <Input type="date" value={form.checkIn} onChange={set('checkIn')} />
        </FormField>

        <FormField label="Check-out" error={errors.checkOut}>
          <Input type="date" value={form.checkOut} onChange={set('checkOut')} />
        </FormField>

        <FormField label="Rate Plan" error={errors.ratePlanId} className="col-span-2">
          <Select value={form.ratePlanId} onChange={set('ratePlanId')}>
            <option value="">Select rate plan…</option>
            {ratePlans.map(rp => <option key={rp.id} value={rp.id}>{rp.name} ({rp.code}) — {rp.meals}</option>)}
          </Select>
        </FormField>

        <FormField label="Adults">
          <Input type="number" min={1} max={6} value={form.adults} onChange={set('adults')} />
        </FormField>
        <FormField label="Children">
          <Input type="number" min={0} max={4} value={form.children} onChange={set('children')} />
        </FormField>

        <FormField label="Special Requests" className="col-span-2">
          <Textarea rows={3} value={form.specialRequests} onChange={set('specialRequests')} placeholder="Dietary requirements, celebrations, transfers…" />
        </FormField>
      </div>

      <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
        <Button variant="outline" onClick={handleClose}>Cancel</Button>
        <Button variant="gold" onClick={handleSubmit}>Create Reservation</Button>
      </div>
    </Modal>
  )
}
