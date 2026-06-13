import Modal from '@/components/ui/Modal'
import StatusBadge from '@/components/shared/StatusBadge'
import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import { guests } from '@/data/guests'
import { rooms } from '@/data/rooms'
import { roomTypes } from '@/data/roomTypes'
import { ratePlans } from '@/data/ratePlans'
import { formatDate, formatCurrency, nightsBetween } from '@/lib/utils'

export default function ReservationDetailModal({ reservation, onClose }) {
  if (!reservation) return null

  const guest = guests.find(g => g.id === reservation.guestId)
  const room = rooms.find(r => r.id === reservation.roomId)
  const rt = roomTypes.find(r => r.id === reservation.roomTypeId)
  const plan = ratePlans.find(p => p.id === reservation.ratePlanId)
  const nights = nightsBetween(reservation.checkIn, reservation.checkOut)

  const Row = ({ label, value }) => (
    <div className="flex justify-between py-2 border-b border-border last:border-0">
      <span className="text-xs text-ink/40 uppercase tracking-wide">{label}</span>
      <span className="text-sm text-ink font-medium">{value}</span>
    </div>
  )

  return (
    <Modal open={!!reservation} onClose={onClose} title={`Reservation ${reservation.id}`} size="md">
      <div className="p-6 space-y-5">
        {/* Guest */}
        <div className="flex items-center gap-3 p-4 bg-porcelain rounded-lg">
          <Avatar firstName={guest?.firstName} lastName={guest?.lastName} size="lg" />
          <div>
            <p className="font-medium text-ink">{guest?.firstName} {guest?.lastName}</p>
            <p className="text-sm text-ink/50">{guest?.email}</p>
            <StatusBadge domain="vip" status={guest?.vipTier} className="mt-1" />
          </div>
          <div className="ml-auto text-right">
            <StatusBadge domain="reservation" status={reservation.status} />
            <p className="text-xs text-ink/40 mt-1">{reservation.source}</p>
          </div>
        </div>

        {/* Stay details */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-porcelain rounded-lg p-4">
            <p className="micro-label mb-1">Check-in</p>
            <p className="font-display text-2xl text-ink">{formatDate(reservation.checkIn)}</p>
            <p className="text-xs text-ink/40">from {rooms.find(r=>r.id===reservation.roomId) ? '15:00' : '—'}</p>
          </div>
          <div className="bg-porcelain rounded-lg p-4">
            <p className="micro-label mb-1">Check-out</p>
            <p className="font-display text-2xl text-ink">{formatDate(reservation.checkOut)}</p>
            <p className="text-xs text-ink/40">until 12:00 · {nights} nights</p>
          </div>
        </div>

        {/* Details */}
        <div>
          <Row label="Room" value={`${room?.number ?? '—'} · ${rt?.name ?? '—'}`} />
          <Row label="Occupancy" value={`${reservation.adults} adults · ${reservation.children} children · ${reservation.infants} infants`} />
          <Row label="Rate Plan" value={plan ? `${plan.name} (${plan.code})` : '—'} />
          <Row label="Meals" value={plan?.meals ?? '—'} />
          <Row label="Total" value={formatCurrency(reservation.total)} />
          <Row label="Balance Due" value={formatCurrency(reservation.balance)} />
        </div>

        {reservation.specialRequests && (
          <div className="p-3 bg-gold-faint border border-gold-light rounded-md">
            <p className="micro-label mb-1">Special Requests</p>
            <p className="text-sm text-ink/70">{reservation.specialRequests}</p>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
        <Button variant="outline" onClick={onClose}>Close</Button>
        <Button variant="primary">Edit Reservation</Button>
      </div>
    </Modal>
  )
}
