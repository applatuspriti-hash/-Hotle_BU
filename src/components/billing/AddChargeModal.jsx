import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { FormField, Input, Select } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'

const DEPARTMENTS = ['Rooms', 'F&B', 'Spa', 'Transport', 'Concierge', 'Other']
const EMPTY = { description: '', department: 'F&B', amount: '' }

export default function AddChargeModal({ open, onClose, folioId }) {
  const { addFolioCharge } = useData()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  function set(k) { return e => setForm(f => ({ ...f, [k]: e.target.value })) }

  function validate() {
    const e = {}
    if (!form.description.trim()) e.description = 'Required'
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = 'Valid amount required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    if (!validate()) return
    addFolioCharge(folioId, {
      description: form.description,
      department: form.department,
      amount: parseFloat(form.amount),
    })
    setForm(EMPTY)
    setErrors({})
    onClose()
  }

  function handleClose() {
    setForm(EMPTY)
    setErrors({})
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Add Charge" size="sm">
      <form onSubmit={handleSubmit}>
        <div className="px-6 py-5 space-y-4">
          <FormField label="Description" error={errors.description}>
            <Input
              value={form.description}
              onChange={set('description')}
              placeholder="Maré Restaurant dinner"
              autoFocus
            />
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Department">
              <Select value={form.department} onChange={set('department')}>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </Select>
            </FormField>
            <FormField label="Amount (EUR)" error={errors.amount}>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={set('amount')}
                placeholder="0.00"
              />
            </FormField>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
          <Button variant="outline" type="button" onClick={handleClose}>Cancel</Button>
          <Button variant="gold" type="submit">Post Charge</Button>
        </div>
      </form>
    </Modal>
  )
}
