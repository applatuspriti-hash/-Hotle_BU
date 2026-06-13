import { useState } from 'react'
import SlidePanel from '@/components/ui/SlidePanel'
import Button from '@/components/ui/Button'
import { FormField, Input, Select, Textarea } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'

const EMPTY = {
  number: '', floor: '1', typeId: 'RT-01',
  status: 'available', hkStatus: 'clean', view: 'Ocean', notes: '',
}

export default function AddRoomPanel({ open, onClose, existing }) {
  const { addRoom, updateRoom, roomTypes } = useData()
  const isEdit = !!existing
  const [form, setForm] = useState(existing ?? EMPTY)
  const [errors, setErrors] = useState({})

  function set(k) { return (e) => setForm(f => ({ ...f, [k]: e.target.value })) }

  function validate() {
    const e = {}
    if (!form.number.trim()) e.number = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    if (isEdit) {
      updateRoom(existing.id, { ...form, floor: Number(form.floor) })
    } else {
      addRoom({ ...form, floor: Number(form.floor) })
    }
    onClose()
    if (!isEdit) setForm(EMPTY)
  }

  return (
    <SlidePanel
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Room' : 'New Room'}
      subtitle={isEdit ? `Room ${existing.number}` : 'Add a room to the property'}
    >
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Room Number" error={errors.number}>
              <Input value={form.number} onChange={set('number')} placeholder="101" />
            </FormField>
            <FormField label="Floor">
              <Select value={form.floor} onChange={set('floor')}>
                {[1,2,3,4,5,6].map(f => <option key={f} value={f}>Floor {f}</option>)}
              </Select>
            </FormField>
          </div>

          <FormField label="Room Type">
            <Select value={form.typeId} onChange={set('typeId')}>
              {roomTypes.map(rt => (
                <option key={rt.id} value={rt.id}>{rt.name}</option>
              ))}
            </Select>
          </FormField>

          <FormField label="View">
            <Select value={form.view} onChange={set('view')}>
              {['Ocean', 'Garden', 'Panoramic', 'Pool', 'City'].map(v => (
                <option key={v} value={v}>{v}</option>
              ))}
            </Select>
          </FormField>

          <FormField label="Availability Status">
            <Select value={form.status} onChange={set('status')}>
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="occupied">Occupied</option>
              <option value="blocked">Blocked</option>
              <option value="out_of_service">Out of Service</option>
              <option value="out_of_order">Out of Order</option>
            </Select>
          </FormField>

          <FormField label="Housekeeping Status">
            <Select value={form.hkStatus} onChange={set('hkStatus')}>
              <option value="clean">Clean</option>
              <option value="dirty">Dirty</option>
              <option value="cleaning">Cleaning in Progress</option>
              <option value="inspected">Inspected</option>
              <option value="ready">Ready</option>
              <option value="deep_clean">Deep Clean Required</option>
            </Select>
          </FormField>

          <FormField label="Notes">
            <Textarea rows={3} value={form.notes} onChange={set('notes')} placeholder="Special notes about this room…" />
          </FormField>
        </div>

        <div className="px-6 py-4 border-t border-border flex justify-end gap-3 shrink-0">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="gold" type="submit">{isEdit ? 'Save Changes' : 'Add Room'}</Button>
        </div>
      </form>
    </SlidePanel>
  )
}
