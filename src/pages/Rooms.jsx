import { useState } from 'react'
import { BedDouble, Pencil } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import FilterBar from '@/components/shared/FilterBar'
import StatusBadge from '@/components/shared/StatusBadge'
import EmptyState from '@/components/shared/EmptyState'
import AddRoomPanel from '@/components/rooms/AddRoomPanel'
import Button from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useData } from '@/context/DataContext'
import { ROOM_STATUS, HK_STATUS } from '@/constants/statuses'

const allOpt = { value: 'all', label: 'All' }
const availOpts  = [allOpt, ...Object.entries(ROOM_STATUS).map(([v, { label }]) => ({ value: v, label }))]
const hkOpts     = [allOpt, ...Object.entries(HK_STATUS).map(([v, { label }]) => ({ value: v, label }))]
const floorOpts  = [allOpt, ...[1,2,3,4,5,6].map(f => ({ value: String(f), label: `Floor ${f}` }))]

export default function Rooms() {
  const { rooms, roomTypes } = useData()
  const [avail, setAvail]   = useState('all')
  const [hk, setHk]         = useState('all')
  const [floor, setFloor]   = useState('all')
  const [addOpen, setAddOpen]   = useState(false)
  const [editRoom, setEditRoom] = useState(null)

  const rtById = (id) => roomTypes.find(rt => rt.id === id)

  const filtered = rooms.filter(r => {
    if (avail  !== 'all' && r.status   !== avail)        return false
    if (hk     !== 'all' && r.hkStatus !== hk)           return false
    if (floor  !== 'all' && String(r.floor) !== floor)   return false
    return true
  })

  return (
    <div>
      <PageHeader
        eyebrow="Operations"
        title="Rooms"
        action={
          <Button variant="gold" size="sm" onClick={() => setAddOpen(true)}>
            <BedDouble size={13} /> Add Room
          </Button>
        }
      />

      <FilterBar
        className="mb-5"
        count={filtered.length}
        filters={[
          { label: 'Availability', value: avail, onChange: setAvail, options: availOpts },
          { label: 'Housekeeping', value: hk,    onChange: setHk,    options: hkOpts },
          { label: 'Floor',        value: floor,  onChange: setFloor, options: floorOpts },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState hint="Adjust the filters above to see rooms." />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(room => {
            const rt = rtById(room.typeId)
            return (
              <Card key={room.id} className="p-4 hover:border-gold-light transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-mono-data text-xl font-medium text-ink">{room.number}</p>
                    <p className="text-xs text-ink/40">Floor {room.floor} · {room.view}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-mono-data text-ink/30">{rt?.sizeSqm}m²</span>
                    <button
                      onClick={() => setEditRoom(room)}
                      className="ml-1 p-1 rounded text-ink/20 hover:text-gold hover:bg-gold-faint transition-colors"
                      title="Edit room"
                    >
                      <Pencil size={12} />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-ink/60 mb-3 truncate">{rt?.name}</p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-2xs uppercase tracking-wide text-ink/30 w-16">Avail.</span>
                    <StatusBadge domain="room" status={room.status} />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-2xs uppercase tracking-wide text-ink/30 w-16">HK</span>
                    <StatusBadge domain="hk" status={room.hkStatus} />
                  </div>
                </div>
                {room.notes && (
                  <p className="mt-3 text-xs text-ink/40 italic truncate">{room.notes}</p>
                )}
              </Card>
            )
          })}
        </div>
      )}

      <AddRoomPanel open={addOpen}    onClose={() => setAddOpen(false)} />
      <AddRoomPanel open={!!editRoom} onClose={() => setEditRoom(null)} existing={editRoom} />
    </div>
  )
}
