import { useState } from 'react'
import { Plus, CheckCircle2 } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import FilterBar from '@/components/shared/FilterBar'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import AddHkTaskPanel from '@/components/housekeeping/AddHkTaskPanel'
import Button from '@/components/ui/Button'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import ProgressBar from '@/components/ui/ProgressBar'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { useData } from '@/context/DataContext'
import { hkStaff } from '@/data/housekeeping'
import { TASK_STATUS, PRIORITY } from '@/constants/statuses'

const statusOpts   = [{ value: 'all', label: 'All' }, ...Object.entries(TASK_STATUS).map(([v, { label }]) => ({ value: v, label }))]
const priorityOpts = [{ value: 'all', label: 'All' }, ...Object.entries(PRIORITY).map(([v, { label }]) => ({ value: v, label }))]

export default function Housekeeping() {
  const { hkTasks, updateHkTask, rooms, staff } = useData()
  const [status,   setStatus]   = useState('all')
  const [priority, setPriority] = useState('all')
  const [addOpen,  setAddOpen]  = useState(false)

  const allHkStaff = staff.filter(s => s.department === 'Housekeeping')
  const staffById = (id) => allHkStaff.find(s => s.id === id) ?? hkStaff.find(s => s.id === id)

  const filtered = hkTasks.filter(t => {
    if (status   !== 'all' && t.status   !== status)   return false
    if (priority !== 'all' && t.priority !== priority) return false
    return true
  })

  // Staff progress — combine static hkStaff data with live task counts
  const staffProgress = hkStaff.map(s => {
    const mine      = hkTasks.filter(t => t.assignedTo === s.id)
    const completed = mine.filter(t => t.status === 'completed' || t.status === 'inspected').length
    return { ...s, tasksToday: Math.max(s.tasksToday, mine.length), completed }
  })

  return (
    <div className="grid grid-cols-4 gap-6">
      <div className="col-span-3">
        <PageHeader
          eyebrow="Guest Services"
          title="Housekeeping"
          action={
            <Button variant="gold" size="sm" onClick={() => setAddOpen(true)}>
              <Plus size={13} /> New Task
            </Button>
          }
        />

        <FilterBar
          className="mb-4"
          count={filtered.length}
          filters={[
            { label: 'Status',   value: status,   onChange: setStatus,   options: statusOpts },
            { label: 'Priority', value: priority, onChange: setPriority, options: priorityOpts },
          ]}
        />

        <div className="bg-white rounded-lg border border-border shadow-card overflow-hidden">
          <Table>
            <THead>
              <tr>
                <Th>Task ID</Th>
                <Th>Room</Th>
                <Th>Type</Th>
                <Th>Assignee</Th>
                <Th>Priority</Th>
                <Th>Due</Th>
                <Th>Status</Th>
                <Th></Th>
              </tr>
            </THead>
            <TBody>
              {filtered.length === 0 && (
                <tr><td colSpan={8}><EmptyState hint="No tasks match current filters." /></td></tr>
              )}
              {filtered.map(t => {
                const room  = rooms.find(r => r.id === t.roomId)
                const agent = staffById(t.assignedTo)
                const due   = t.due ? new Date(t.due).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '—'
                const done  = t.status === 'completed' || t.status === 'inspected'
                return (
                  <Tr key={t.id}>
                    <Td><span className="font-mono-data text-xs text-ink/50">{t.id}</span></Td>
                    <Td><span className="font-mono-data font-medium">{room?.number ?? '—'}</span></Td>
                    <Td>{t.taskType}</Td>
                    <Td className="text-ink/70">{agent?.name ?? t.assignedTo ?? 'Unassigned'}</Td>
                    <Td><StatusBadge domain="priority" status={t.priority} /></Td>
                    <Td><span className="font-mono-data text-sm">{due}</span></Td>
                    <Td><StatusBadge domain="task" status={t.status} /></Td>
                    <Td>
                      {!done && (
                        <button
                          onClick={() => updateHkTask(t.id, { status: 'completed' })}
                          className="p-1.5 rounded text-ink/20 hover:text-sage hover:bg-sage-light transition-colors"
                          title="Mark complete"
                        >
                          <CheckCircle2 size={15} />
                        </button>
                      )}
                    </Td>
                  </Tr>
                )
              })}
            </TBody>
          </Table>
        </div>
      </div>

      {/* Staff sidebar */}
      <div className="col-span-1 pt-16">
        <Card>
          <CardHeader>
            <p className="text-sm font-medium text-ink">Team Progress</p>
          </CardHeader>
          <CardBody className="space-y-5">
            {staffProgress.map(s => (
              <div key={s.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <p className="text-sm font-medium text-ink">{s.name}</p>
                    <p className="text-xs text-ink/40">{s.role}</p>
                  </div>
                  <span className="font-mono-data text-sm text-ink/60">{s.completed}/{s.tasksToday}</span>
                </div>
                <ProgressBar value={s.completed} max={s.tasksToday} variant="sage" />
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <AddHkTaskPanel open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  )
}
