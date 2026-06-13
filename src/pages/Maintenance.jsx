import { useState } from 'react'
import { Plus, CheckCircle2 } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import FilterBar from '@/components/shared/FilterBar'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import AddTicketPanel from '@/components/maintenance/AddTicketPanel'
import Button from '@/components/ui/Button'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { useData } from '@/context/DataContext'
import { TICKET_STATUS, PRIORITY } from '@/constants/statuses'

const CATEGORIES = ['Plumbing', 'Electrical', 'HVAC', 'Furniture', 'TV/Internet', 'Bathroom', 'General']
const statusOpts   = [{ value: 'all', label: 'All' }, ...Object.entries(TICKET_STATUS).map(([v, { label }]) => ({ value: v, label }))]
const categoryOpts = [{ value: 'all', label: 'All' }, ...CATEGORIES.map(c => ({ value: c, label: c }))]
const priorityOpts = [{ value: 'all', label: 'All' }, ...Object.entries(PRIORITY).map(([v, { label }]) => ({ value: v, label }))]

export default function Maintenance() {
  const { tickets, updateTicket, rooms } = useData()
  const [status,   setStatus]   = useState('all')
  const [category, setCategory] = useState('all')
  const [priority, setPriority] = useState('all')
  const [addOpen,  setAddOpen]  = useState(false)

  const filtered = tickets.filter(t => {
    if (status   !== 'all' && t.status   !== status)   return false
    if (category !== 'all' && t.category !== category) return false
    if (priority !== 'all' && t.priority !== priority) return false
    return true
  })

  return (
    <div>
      <PageHeader
        eyebrow="Guest Services"
        title="Maintenance"
        action={
          <Button variant="gold" size="sm" onClick={() => setAddOpen(true)}>
            <Plus size={13} /> New Ticket
          </Button>
        }
      />

      <FilterBar
        className="mb-4"
        count={filtered.length}
        filters={[
          { label: 'Status',   value: status,   onChange: setStatus,   options: statusOpts },
          { label: 'Category', value: category, onChange: setCategory, options: categoryOpts },
          { label: 'Priority', value: priority, onChange: setPriority, options: priorityOpts },
        ]}
      />

      <div className="bg-white rounded-lg border border-border shadow-card overflow-hidden">
        <Table>
          <THead>
            <tr>
              <Th>Ticket</Th>
              <Th>Room</Th>
              <Th>Category</Th>
              <Th>Issue</Th>
              <Th>Technician</Th>
              <Th>Priority</Th>
              <Th>SLA Due</Th>
              <Th>Status</Th>
              <Th></Th>
            </tr>
          </THead>
          <TBody>
            {filtered.length === 0 && (
              <tr><td colSpan={9}><EmptyState hint="No tickets match current filters." /></td></tr>
            )}
            {filtered.map(t => {
              const room    = rooms.find(r => r.id === t.roomId)
              const sla     = t.slaDue ? new Date(t.slaDue) : null
              const overdue = sla && sla < new Date() && t.status !== 'resolved' && t.status !== 'closed'
              const done    = t.status === 'resolved' || t.status === 'closed'
              return (
                <Tr key={t.id}>
                  <Td><span className="font-mono-data text-xs text-ink/50">{t.id}</span></Td>
                  <Td><span className="font-mono-data font-medium">{room?.number ?? '—'}</span></Td>
                  <Td><span className="text-xs text-ink/60">{t.category}</span></Td>
                  <Td>
                    <p className="text-sm text-ink max-w-xs truncate">{t.issue}</p>
                    {t.notes && <p className="text-xs text-ink/40 truncate">{t.notes}</p>}
                  </Td>
                  <Td className="text-ink/70">{t.technician || 'Unassigned'}</Td>
                  <Td><StatusBadge domain="priority" status={t.priority} /></Td>
                  <Td>
                    {sla ? (
                      <span className={`font-mono-data text-xs ${overdue ? 'text-bordeaux font-semibold' : 'text-ink/50'}`}>
                        {sla.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}{' '}
                        {sla.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    ) : <span className="text-ink/30">—</span>}
                  </Td>
                  <Td><StatusBadge domain="ticket" status={t.status} /></Td>
                  <Td>
                    {!done && (
                      <button
                        onClick={() => updateTicket(t.id, { status: 'resolved' })}
                        className="p-1.5 rounded text-ink/20 hover:text-sage hover:bg-sage-light transition-colors"
                        title="Mark resolved"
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

      <AddTicketPanel open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  )
}
