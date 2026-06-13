import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import SearchInput from '@/components/shared/SearchInput'
import EmptyState from '@/components/shared/EmptyState'
import StatusBadge from '@/components/shared/StatusBadge'
import ReservationDetailModal from '@/components/reservations/ReservationDetailModal'
import ConfirmModal from '@/components/ui/ConfirmModal'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { Tabs } from '@/components/ui/Tabs'
import { useData } from '@/context/DataContext'
import { ratePlans } from '@/data/ratePlans'
import { formatDate, formatCurrency, nightsBetween } from '@/lib/utils'
import { RESERVATION_STATUS } from '@/constants/statuses'

const STATUS_TABS = [
  { value: 'all', label: 'All' },
  ...Object.entries(RESERVATION_STATUS).map(([v, { label }]) => ({ value: v, label })),
]

export default function Reservations() {
  const { reservations, guests, rooms, deleteReservation } = useData()
  const [tab,          setTab]          = useState('all')
  const [search,       setSearch]       = useState('')
  const [selected,     setSelected]     = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const guestById = (id) => guests.find(g => g.id === id)
  const roomById  = (id) => rooms.find(r => r.id === id)
  const planById  = (id) => ratePlans.find(p => p.id === id)

  const filtered = reservations.filter(r => {
    if (tab !== 'all' && r.status !== tab) return false
    if (search) {
      const g = guestById(r.guestId)
      const q = search.toLowerCase()
      if (!r.id.toLowerCase().includes(q) &&
          !`${g?.firstName} ${g?.lastName}`.toLowerCase().includes(q)) return false
    }
    return true
  })

  const tabsWithCount = STATUS_TABS.map(t => ({
    ...t,
    count: t.value === 'all' ? reservations.length : reservations.filter(r => r.status === t.value).length,
  }))

  return (
    <div>
      <PageHeader eyebrow="Operations" title="Reservations" />

      <Tabs tabs={tabsWithCount} active={tab} onChange={setTab} className="mb-4" />

      <div className="mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search by guest or ID…" className="w-72" />
      </div>

      <div className="bg-white rounded-lg border border-border shadow-card overflow-hidden">
        <Table>
          <THead>
            <tr>
              <Th>ID</Th>
              <Th>Guest</Th>
              <Th>Room</Th>
              <Th>Check-in</Th>
              <Th>Check-out</Th>
              <Th>Nights</Th>
              <Th>Rate Plan</Th>
              <Th>Total</Th>
              <Th>Status</Th>
              <Th></Th>
            </tr>
          </THead>
          <TBody>
            {filtered.length === 0 && (
              <tr><td colSpan={10}><EmptyState hint="Try clearing filters or searching differently." /></td></tr>
            )}
            {filtered.map(r => {
              const g      = guestById(r.guestId)
              const room   = roomById(r.roomId)
              const plan   = planById(r.ratePlanId)
              const nights = nightsBetween(r.checkIn, r.checkOut)
              return (
                <Tr key={r.id} onClick={() => setSelected(r)}>
                  <Td><span className="font-mono-data text-xs text-ink/60">{r.id}</span></Td>
                  <Td className="font-medium">{g?.firstName} {g?.lastName}</Td>
                  <Td><span className="font-mono-data text-sm">{room?.number ?? '—'}</span></Td>
                  <Td>{formatDate(r.checkIn)}</Td>
                  <Td>{formatDate(r.checkOut)}</Td>
                  <Td><span className="font-mono-data">{nights}</span></Td>
                  <Td><span className="text-xs text-ink/60">{plan?.code ?? '—'}</span></Td>
                  <Td><span className="font-mono-data text-sm">{formatCurrency(r.total)}</span></Td>
                  <Td><StatusBadge domain="reservation" status={r.status} /></Td>
                  <Td>
                    <button
                      onClick={e => { e.stopPropagation(); setDeleteTarget(r) }}
                      className="p-1.5 rounded text-ink/20 hover:text-bordeaux hover:bg-bordeaux-light transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </Td>
                </Tr>
              )
            })}
          </TBody>
        </Table>
      </div>

      <ReservationDetailModal reservation={selected} onClose={() => setSelected(null)} />
      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteReservation(deleteTarget.id)}
        title="Delete Reservation"
        message={`Delete reservation ${deleteTarget?.id}? This cannot be undone.`}
      />
    </div>
  )
}
