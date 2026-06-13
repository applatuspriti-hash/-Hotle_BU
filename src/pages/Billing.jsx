import { useState } from 'react'
import { FilePlus } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import FilterBar from '@/components/shared/FilterBar'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import FolioDetailModal from '@/components/billing/FolioDetailModal'
import NewFolioPanel from '@/components/billing/NewFolioPanel'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { useData } from '@/context/DataContext'
import { FOLIO_STATUS } from '@/constants/statuses'
import { formatCurrency } from '@/lib/utils'

const statusOpts = [{ value: 'all', label: 'All' }, ...Object.entries(FOLIO_STATUS).map(([v, { label }]) => ({ value: v, label }))]

export default function Billing() {
  const { folios, guests } = useData()
  const [status, setStatus] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const [newOpen, setNewOpen] = useState(false)

  const guestById = (id) => guests.find(g => g.id === id)

  const filtered = folios.filter(f => status === 'all' || f.status === status)

  return (
    <div>
      <PageHeader
        eyebrow="Business"
        title="Billing & Folios"
        action={
          <Button variant="gold" size="sm" onClick={() => setNewOpen(true)}>
            <FilePlus size={13} /> New Folio
          </Button>
        }
      />

      <FilterBar
        className="mb-4"
        count={filtered.length}
        filters={[{ label: 'Status', value: status, onChange: setStatus, options: statusOpts }]}
      />

      <div className="bg-white rounded-lg border border-border shadow-card overflow-hidden">
        <Table>
          <THead>
            <tr>
              <Th>Folio</Th>
              <Th>Reservation</Th>
              <Th>Guest</Th>
              <Th>Payment Method</Th>
              <Th>Items</Th>
              <Th>Balance Due</Th>
              <Th>Status</Th>
            </tr>
          </THead>
          <TBody>
            {filtered.length === 0 && (
              <tr><td colSpan={7}><EmptyState hint="No folios match current filters." /></td></tr>
            )}
            {filtered.map(f => {
              const g = guestById(f.guestId)
              return (
                <Tr key={f.id} onClick={() => setSelectedId(f.id)}>
                  <Td><span className="font-mono-data text-xs text-ink/60">{f.id}</span></Td>
                  <Td><span className="font-mono-data text-xs text-ink/50">{f.reservationId}</span></Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Avatar firstName={g?.firstName} lastName={g?.lastName} size="sm" />
                      <span className="font-medium text-ink">{g?.firstName} {g?.lastName}</span>
                    </div>
                  </Td>
                  <Td><span className="text-xs text-ink/60">{f.paymentMethod}</span></Td>
                  <Td><span className="font-mono-data text-sm">{f.items.length}</span></Td>
                  <Td>
                    <span className={`font-mono-data text-sm font-medium ${f.balance > 0 ? 'text-bordeaux' : 'text-sage'}`}>
                      {formatCurrency(f.balance)}
                    </span>
                  </Td>
                  <Td><StatusBadge domain="folio" status={f.status} /></Td>
                </Tr>
              )
            })}
          </TBody>
        </Table>
      </div>

      <FolioDetailModal folioId={selectedId} onClose={() => setSelectedId(null)} />
      <NewFolioPanel open={newOpen} onClose={() => setNewOpen(false)} />
    </div>
  )
}
