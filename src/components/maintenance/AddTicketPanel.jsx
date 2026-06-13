import { useState } from 'react'
import SlidePanel from '@/components/ui/SlidePanel'
import Button from '@/components/ui/Button'
import { FormField, Input, Select, Textarea } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'

const CATEGORIES = ['Plumbing', 'Electrical', 'HVAC', 'Furniture', 'TV/Internet', 'Bathroom', 'General']
const EMPTY = { roomId: '', category: 'General', issue: '', priority: 'medium', technician: '', slaDue: '', notes: '' }

export default function AddTicketPanel({ open, onClose }) {
  const { addTicket, rooms, staff } = useData()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  const engineers = staff.filter(s => s.department === 'Engineering')
  function set(k) { return (e) => setForm(f => ({ ...f, [k]: e.target.value })) }

  function validate() {
    const e = {}
    if (!form.roomId)       e.roomId = 'Required'
    if (!form.issue.trim()) e.issue  = 'Required'
    if (!form.slaDue)       e.slaDue = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    addTicket(form)
    onClose()
    setForm(EMPTY)
  }

  return (
    <SlidePanel open={open} onClose={onClose} title="New Maintenance Ticket" subtitle="Report a fault or repair request">
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <FormField label="Room" error={errors.roomId}>
            <Select value={form.roomId} onChange={set('roomId')}>
              <option value="">Select room…</option>
              {rooms.map(r => <option key={r.id} value={r.id}>Room {r.number}</option>)}
            </Select>
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Category">
              <Select value={form.category} onChange={set('category')}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
            </FormField>
            <FormField label="Priority">
              <Select value={form.priority} onChange={set('priority')}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </Select>
            </FormField>
          </div>

          <FormField label="Issue Description" error={errors.issue}>
            <Textarea rows={3} value={form.issue} onChange={set('issue')} placeholder="Describe the fault clearly…" />
          </FormField>

          <FormField label="Assign Technician">
            <Select value={form.technician} onChange={set('technician')}>
              <option value="">Unassigned</option>
              {engineers.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </Select>
          </FormField>

          <FormField label="SLA Due" error={errors.slaDue}>
            <Input type="datetime-local" value={form.slaDue} onChange={set('slaDue')} />
          </FormField>

          <FormField label="Notes">
            <Textarea rows={2} value={form.notes} onChange={set('notes')} placeholder="Parts needed, access notes…" />
          </FormField>
        </div>

        <div className="px-6 py-4 border-t border-border flex justify-end gap-3 shrink-0">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="gold" type="submit">Create Ticket</Button>
        </div>
      </form>
    </SlidePanel>
  )
}
