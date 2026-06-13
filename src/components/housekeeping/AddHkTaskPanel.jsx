import { useState } from 'react'
import SlidePanel from '@/components/ui/SlidePanel'
import Button from '@/components/ui/Button'
import { FormField, Input, Select, Textarea } from '@/components/ui/FormField'
import { useData } from '@/context/DataContext'

const TASK_TYPES = ['Cleaning', 'Linen Change', 'Towel Replacement', 'Deep Cleaning', 'Turndown', 'Inspection']
const EMPTY = { roomId: '', taskType: 'Cleaning', assignedTo: '', priority: 'medium', due: '', notes: '' }

export default function AddHkTaskPanel({ open, onClose }) {
  const { addHkTask, rooms, staff } = useData()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  const hkStaff = staff.filter(s => s.department === 'Housekeeping')
  function set(k) { return (e) => setForm(f => ({ ...f, [k]: e.target.value })) }

  function validate() {
    const e = {}
    if (!form.roomId) e.roomId = 'Required'
    if (!form.due)    e.due    = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    addHkTask(form)
    onClose()
    setForm(EMPTY)
  }

  return (
    <SlidePanel open={open} onClose={onClose} title="New Housekeeping Task" subtitle="Assign a cleaning or inspection task">
      <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <FormField label="Room" error={errors.roomId}>
            <Select value={form.roomId} onChange={set('roomId')}>
              <option value="">Select room…</option>
              {rooms.map(r => <option key={r.id} value={r.id}>Room {r.number}</option>)}
            </Select>
          </FormField>

          <FormField label="Task Type">
            <Select value={form.taskType} onChange={set('taskType')}>
              {TASK_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </Select>
          </FormField>

          <FormField label="Assign To">
            <Select value={form.assignedTo} onChange={set('assignedTo')}>
              <option value="">Unassigned</option>
              {hkStaff.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </Select>
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Priority">
              <Select value={form.priority} onChange={set('priority')}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </Select>
            </FormField>
            <FormField label="Due By" error={errors.due}>
              <Input type="datetime-local" value={form.due} onChange={set('due')} />
            </FormField>
          </div>

          <FormField label="Notes">
            <Textarea rows={3} value={form.notes} onChange={set('notes')} placeholder="Special instructions…" />
          </FormField>
        </div>

        <div className="px-6 py-4 border-t border-border flex justify-end gap-3 shrink-0">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="gold" type="submit">Create Task</Button>
        </div>
      </form>
    </SlidePanel>
  )
}
