import { useState } from 'react'
import SlidePanel from '@/components/ui/SlidePanel'
import Button from '@/components/ui/Button'
import { FormField, Input, Select, Textarea } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'

const EMPTY = {
  firstName: '', lastName: '', email: '', phone: '',
  nationality: '', passport: '', vipTier: 'none', notes: '',
}

export default function AddGuestPanel({ open, onClose, existing }) {
  const { addGuest, updateGuest } = useData()
  const isEdit = !!existing
  const [form, setForm] = useState(existing ?? EMPTY)
  const [errors, setErrors] = useState({})

  // Reset when panel opens
  const resetAndOpen = () => setForm(existing ?? EMPTY)

  function set(k) { return (e) => setForm(f => ({ ...f, [k]: e.target.value })) }

  function validate() {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim())  e.lastName  = 'Required'
    if (!form.email.trim())     e.email     = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    if (isEdit) {
      updateGuest(existing.id, form)
    } else {
      addGuest({ ...form, preferences: [] })
    }
    onClose()
    setForm(EMPTY)
  }

  return (
    <SlidePanel
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Guest' : 'New Guest'}
      subtitle={isEdit ? `${existing.firstName} ${existing.lastName}` : 'Create a new guest profile'}
    >
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="First Name" error={errors.firstName}>
              <Input value={form.firstName} onChange={set('firstName')} placeholder="Khalid" />
            </FormField>
            <FormField label="Last Name" error={errors.lastName}>
              <Input value={form.lastName} onChange={set('lastName')} placeholder="Al-Rashid" />
            </FormField>
          </div>

          <FormField label="Email Address" error={errors.email}>
            <Input type="email" value={form.email} onChange={set('email')} placeholder="guest@example.com" />
          </FormField>

          <FormField label="Phone">
            <Input value={form.phone} onChange={set('phone')} placeholder="+1 555 000 0000" />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Nationality">
              <Input value={form.nationality} onChange={set('nationality')} placeholder="United Kingdom" />
            </FormField>
            <FormField label="Passport / ID">
              <Input value={form.passport} onChange={set('passport')} placeholder="GB1234567" />
            </FormField>
          </div>

          <FormField label="VIP Tier">
            <Select value={form.vipTier} onChange={set('vipTier')}>
              <option value="none">None</option>
              <option value="silver">Silver</option>
              <option value="gold">Gold</option>
              <option value="platinum">Platinum</option>
              <option value="diamond">Diamond</option>
            </Select>
          </FormField>

          <FormField label="Notes & Preferences" helper="Dietary needs, room preferences, special requirements…">
            <Textarea rows={4} value={form.notes} onChange={set('notes')} placeholder="Prefers high floor, vegetarian menu…" />
          </FormField>
        </div>

        <div className="px-6 py-4 border-t border-border flex justify-end gap-3 shrink-0">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="gold" type="submit">{isEdit ? 'Save Changes' : 'Create Guest'}</Button>
        </div>
      </form>
    </SlidePanel>
  )
}
