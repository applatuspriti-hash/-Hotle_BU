import Modal from '@/components/ui/Modal'
import Avatar from '@/components/ui/Avatar'
import StatusBadge from '@/components/shared/StatusBadge'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { reservations } from '@/data/reservations'
import { rooms } from '@/data/rooms'
import { formatCurrency, formatDate, nightsBetween } from '@/lib/utils'

export default function GuestProfileModal({ guest, onClose }) {
  if (!guest) return null

  const stays = reservations.filter(r => r.guestId === guest.id)

  return (
    <Modal open={!!guest} onClose={onClose} title="Guest Profile" size="lg">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4">
          <Avatar firstName={guest.firstName} lastName={guest.lastName} size="lg" />
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className="font-display text-2xl text-ink">{guest.firstName} {guest.lastName}</h3>
              <StatusBadge domain="vip" status={guest.vipTier} />
            </div>
            <p className="text-sm text-ink/50 mt-0.5">{guest.email} · {guest.phone}</p>
            <p className="text-xs text-ink/40 mt-1">{guest.nationality} · Passport {guest.passport}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl text-ink">{formatCurrency(guest.lifetimeSpend)}</p>
            <p className="text-xs text-ink/40">Lifetime spend · {guest.visits} visits</p>
          </div>
        </div>

        {/* Preferences */}
        <div>
          <p className="micro-label mb-2">Preferences & Requirements</p>
          <div className="flex flex-wrap gap-1.5">
            {guest.preferences.map(p => (
              <Badge key={p} tone="gold">{p}</Badge>
            ))}
          </div>
          {guest.notes && (
            <p className="mt-3 text-sm text-ink/60 italic border-l-2 border-gold pl-3">{guest.notes}</p>
          )}
        </div>

        {/* Stay history */}
        <div>
          <p className="micro-label mb-2">Stay History</p>
          <div className="divide-y divide-border rounded-lg border border-border overflow-hidden">
            {stays.length === 0 && <p className="py-4 text-center text-sm text-ink/30">No stays found.</p>}
            {stays.map(r => {
              const room = rooms.find(rm => rm.id === r.roomId)
              const nights = nightsBetween(r.checkIn, r.checkOut)
              return (
                <div key={r.id} className="flex items-center gap-4 px-4 py-3 text-sm">
                  <span className="font-mono-data text-xs text-ink/40">{r.id}</span>
                  <span className="text-ink/60">{formatDate(r.checkIn)} → {formatDate(r.checkOut)}</span>
                  <span className="text-ink/40">{nights}n · Rm {room?.number}</span>
                  <span className="ml-auto font-medium">{formatCurrency(r.total)}</span>
                  <StatusBadge domain="reservation" status={r.status} />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
        <Button variant="outline" onClick={onClose}>Close</Button>
        <Button variant="gold">New Reservation</Button>
      </div>
    </Modal>
  )
}
