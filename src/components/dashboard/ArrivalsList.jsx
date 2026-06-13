import { useData } from '@/context/DataContext'
import Avatar from '@/components/ui/Avatar'
import StatusBadge from '@/components/shared/StatusBadge'
import { formatShortDate } from '@/lib/utils'

const TODAY = '2026-06-13'

export default function ArrivalsList() {
  const { reservations, guests, rooms } = useData()

  const arrivals   = reservations.filter(r => r.checkIn  === TODAY && ['confirmed', 'due_in'].includes(r.status))
  const departures = reservations.filter(r => r.checkOut === TODAY && ['checked_in', 'due_out'].includes(r.status))

  const rows = [
    ...arrivals.map(r   => ({ ...r, _type: 'arrival' })),
    ...departures.map(r => ({ ...r, _type: 'departure' })),
  ]

  return (
    <div className="divide-y divide-border">
      {rows.length === 0 && (
        <p className="py-8 text-center text-sm text-ink/30">No arrivals or departures today.</p>
      )}
      {rows.map(r => {
        const guest = guests.find(g => g.id === r.guestId)
        const room  = rooms.find(rm => rm.id === r.roomId)
        return (
          <div key={r.id} className="flex items-center gap-3 py-3 px-1">
            <Avatar firstName={guest?.firstName} lastName={guest?.lastName} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink truncate">
                {guest?.firstName} {guest?.lastName}
              </p>
              <p className="text-xs text-ink/40">
                Rm {room?.number} · {formatShortDate(r._type === 'arrival' ? r.checkIn : r.checkOut)}
              </p>
            </div>
            <StatusBadge domain="reservation" status={r._type === 'arrival' ? 'due_in' : 'due_out'} />
          </div>
        )
      })}
    </div>
  )
}
