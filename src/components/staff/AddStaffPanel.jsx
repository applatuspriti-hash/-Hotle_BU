import { useState } from 'react'
import SlidePanel from '@/components/ui/SlidePanel'
import Button from '@/components/ui/Button'
import { FormField, Input, Select } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'

const DEPTS  = ['Front Office', 'Housekeeping', 'Engineering', 'F&B', 'Management', 'Spa', 'Concierge']
const SHIFTS = ['Day', 'Evening', 'Night']
const EMPTY  = { name: '', role: '', department: 'Front Office', shift: 'Day', status: 'active', phone: '' }

export default function AddStaffPanel({ open, onClose, existing }) {
  const { addStaff, updateStaff } = useData()
  const isEdit = !!existing
  const [form, setForm] = useState(existing ?? EMPTY)
  const [errors, setErrors] = useState({})

  function set(k) { return (e) => setForm(f => ({ ...f, [k]: e.target.value })) }

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.role.trim()) e.role = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    isEdit ? updateStaff(existing.id, form) : addStaff(form)
    onClose()
    if (!isEdit) setForm(EMPTY)
  }

  return (
    <SlidePanel
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Staff Member' : 'New Staff Member'}
      subtitle="Add to the property directory"
    >
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <FormField label="Full Name" error={errors.name}>
            <Input value={form.name} onChange={set('name')} placeholder="João Silva" />
          </FormField>

          <FormField label="Role / Job Title" error={errors.role}>
            <Input value={form.role} onChange={set('role')} placeholder="Reception Supervisor" />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Department">
              <Select value={form.department} onChange={set('department')}>
                {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
              </Select>
            </FormField>
            <FormField label="Shift">
              <Select value={form.shift} onChange={set('shift')}>
                {SHIFTS.map(s => <option key={s} value={s}>{s}</option>)}
              </Select>
            </FormField>
          </div>

          <FormField label="Status">
            <Select value={form.status} onChange={set('status')}>
              <option value="active">Active</option>
              <option value="off_duty">Off Duty</option>
              <option value="on_leave">On Leave</option>
            </Select>
          </FormField>

          <FormField label="Phone">
            <Input value={form.phone} onChange={set('phone')} placeholder="+238 991 0000" />
          </FormField>
        </div>

        <div className="px-6 py-4 border-t border-border flex justify-end gap-3 shrink-0">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="gold" type="submit">{isEdit ? 'Save Changes' : 'Add Staff'}</Button>
        </div>
      </form>
    </SlidePanel>
  )
}
