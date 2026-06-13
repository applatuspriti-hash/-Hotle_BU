import { useState } from 'react'
import { UserPlus, Pencil, Trash2 } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import SearchInput from '@/components/shared/SearchInput'
import FilterBar from '@/components/shared/FilterBar'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import GuestProfileModal from '@/components/guests/GuestProfileModal'
import AddGuestPanel from '@/components/guests/AddGuestPanel'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import ConfirmModal from '@/components/ui/ConfirmModal'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { useData } from '@/context/DataContext'
import { formatCurrency } from '@/lib/utils'
import { VIP_TIER } from '@/constants/statuses'

const tierOpts = [{ value: 'all', label: 'All Tiers' }, ...Object.entries(VIP_TIER).map(([v, { label }]) => ({ value: v, label }))]

export default function Guests() {
  const { guests, deleteGuest } = useData()
  const [search, setSearch] = useState('')
  const [tier, setTier] = useState('all')
  const [viewGuest, setViewGuest]       = useState(null)
  const [editGuest, setEditGuest]       = useState(null)
  const [addOpen, setAddOpen]           = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = guests.filter(g => {
    if (tier !== 'all' && g.vipTier !== tier) return false
    if (search) {
      const q = search.toLowerCase()
      if (!`${g.firstName} ${g.lastName}`.toLowerCase().includes(q) &&
          !g.email.toLowerCase().includes(q)) return false
    }
    return true
  })

  return (
    <div>
      <PageHeader
        eyebrow="Guest Services"
        title="Guests"
        action={
          <Button variant="gold" size="sm" onClick={() => setAddOpen(true)}>
            <UserPlus size={13} /> Add Guest
          </Button>
        }
      />

      <div className="flex gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name or email…" className="w-72" />
        <FilterBar
          filters={[{ label: 'Tier', value: tier, onChange: setTier, options: tierOpts }]}
          count={filtered.length}
        />
      </div>

      <div className="bg-white rounded-lg border border-border shadow-card overflow-hidden">
        <Table>
          <THead>
            <tr>
              <Th>Guest</Th>
              <Th>Nationality</Th>
              <Th>VIP Tier</Th>
              <Th>Visits</Th>
              <Th>Lifetime Spend</Th>
              <Th>Preferences</Th>
              <Th></Th>
            </tr>
          </THead>
          <TBody>
            {filtered.length === 0 && (
              <tr><td colSpan={7}><EmptyState hint="No guests match your search." /></td></tr>
            )}
            {filtered.map(g => (
              <Tr key={g.id} onClick={() => setViewGuest(g)}>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <Avatar firstName={g.firstName} lastName={g.lastName} size="sm" />
                    <div>
                      <p className="font-medium text-ink">{g.firstName} {g.lastName}</p>
                      <p className="text-xs text-ink/40">{g.email}</p>
                    </div>
                  </div>
                </Td>
                <Td className="text-ink/60">{g.nationality}</Td>
                <Td><StatusBadge domain="vip" status={g.vipTier} /></Td>
                <Td><span className="font-mono-data">{g.visits}</span></Td>
                <Td><span className="font-mono-data">{formatCurrency(g.lifetimeSpend)}</span></Td>
                <Td>
                  <p className="text-xs text-ink/50 truncate max-w-xs">
                    {(g.preferences ?? []).slice(0, 2).join(', ')}
                    {(g.preferences ?? []).length > 2 ? ` +${g.preferences.length - 2}` : ''}
                  </p>
                </Td>
                <Td>
                  <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => setEditGuest(g)}
                      className="p-1.5 rounded text-ink/30 hover:text-gold hover:bg-gold-faint transition-colors"
                      title="Edit"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(g)}
                      className="p-1.5 rounded text-ink/30 hover:text-bordeaux hover:bg-bordeaux-light transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
          </TBody>
        </Table>
      </div>

      <GuestProfileModal guest={viewGuest} onClose={() => setViewGuest(null)} />
      <AddGuestPanel open={addOpen}    onClose={() => setAddOpen(false)} />
      <AddGuestPanel open={!!editGuest} onClose={() => setEditGuest(null)} existing={editGuest} />
      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteGuest(deleteTarget.id)}
        title="Delete Guest"
        message={`Delete ${deleteTarget?.firstName} ${deleteTarget?.lastName}? This cannot be undone.`}
      />
    </div>
  )
}
