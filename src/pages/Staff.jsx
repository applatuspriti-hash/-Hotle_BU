import { useState } from 'react'
import { UserPlus, Pencil, Trash2 } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import FilterBar from '@/components/shared/FilterBar'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import AddStaffPanel from '@/components/staff/AddStaffPanel'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import ConfirmModal from '@/components/ui/ConfirmModal'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { useData } from '@/context/DataContext'
import { STAFF_STATUS } from '@/constants/statuses'

const DEPTS  = ['Front Office', 'Housekeeping', 'Engineering', 'F&B', 'Management']
const SHIFTS = ['Day', 'Evening', 'Night']
const deptOpts   = [{ value: 'all', label: 'All' }, ...DEPTS.map(d => ({ value: d, label: d }))]
const shiftOpts  = [{ value: 'all', label: 'All' }, ...SHIFTS.map(s => ({ value: s, label: s }))]
const statusOpts = [{ value: 'all', label: 'All' }, ...Object.entries(STAFF_STATUS).map(([v, { label }]) => ({ value: v, label }))]

export default function Staff() {
  const { staff, deleteStaff } = useData()
  const [dept,   setDept]   = useState('all')
  const [shift,  setShift]  = useState('all')
  const [status, setStatus] = useState('all')
  const [addOpen,    setAddOpen]    = useState(false)
  const [editMember, setEditMember] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = staff.filter(s => {
    if (dept   !== 'all' && s.department !== dept)   return false
    if (shift  !== 'all' && s.shift      !== shift)  return false
    if (status !== 'all' && s.status     !== status) return false
    return true
  })

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Staff Directory"
        action={
          <Button variant="gold" size="sm" onClick={() => setAddOpen(true)}>
            <UserPlus size={13} /> Add Staff
          </Button>
        }
      />

      <FilterBar
        className="mb-4"
        count={filtered.length}
        filters={[
          { label: 'Department', value: dept,   onChange: setDept,   options: deptOpts },
          { label: 'Shift',      value: shift,  onChange: setShift,  options: shiftOpts },
          { label: 'Status',     value: status, onChange: setStatus, options: statusOpts },
        ]}
      />

      <div className="bg-white rounded-lg border border-border shadow-card overflow-hidden">
        <Table>
          <THead>
            <tr>
              <Th>Name</Th>
              <Th>Role</Th>
              <Th>Department</Th>
              <Th>Shift</Th>
              <Th>Phone</Th>
              <Th>Status</Th>
              <Th></Th>
            </tr>
          </THead>
          <TBody>
            {filtered.length === 0 && (
              <tr><td colSpan={7}><EmptyState hint="No staff match current filters." /></td></tr>
            )}
            {filtered.map(s => {
              const [firstName, ...rest] = s.name.split(' ')
              const lastName = rest.join(' ')
              return (
                <Tr key={s.id}>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <Avatar firstName={firstName} lastName={lastName} size="sm" />
                      <span className="font-medium text-ink">{s.name}</span>
                    </div>
                  </Td>
                  <Td className="text-ink/70">{s.role}</Td>
                  <Td><span className="text-xs text-ink/60">{s.department}</span></Td>
                  <Td><span className="text-xs text-ink/60">{s.shift}</span></Td>
                  <Td><span className="font-mono-data text-xs text-ink/50">{s.phone}</span></Td>
                  <Td><StatusBadge domain="staff" status={s.status} /></Td>
                  <Td>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditMember(s)}
                        className="p-1.5 rounded text-ink/30 hover:text-gold hover:bg-gold-faint transition-colors"
                        title="Edit"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(s)}
                        className="p-1.5 rounded text-ink/30 hover:text-bordeaux hover:bg-bordeaux-light transition-colors"
                        title="Remove"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </Td>
                </Tr>
              )
            })}
          </TBody>
        </Table>
      </div>

      <AddStaffPanel open={addOpen}       onClose={() => setAddOpen(false)} />
      <AddStaffPanel open={!!editMember}  onClose={() => setEditMember(null)} existing={editMember} />
      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteStaff(deleteTarget.id)}
        title="Remove Staff Member"
        message={`Remove ${deleteTarget?.name} from the directory? This cannot be undone.`}
        confirmLabel="Remove"
      />
    </div>
  )
}
