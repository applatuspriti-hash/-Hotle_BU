import { rooms } from '@/data/rooms'
import { ROOM_STATUS, HK_STATUS } from '@/constants/statuses'
import Badge from '@/components/ui/Badge'

function count(arr, key, val) { return arr.filter(r => r[key] === val).length }

export default function RoomStatusSummary() {
  const avail = Object.entries(ROOM_STATUS).map(([key, { label, tone }]) => ({
    key, label, tone, n: count(rooms, 'status', key),
  }))
  const hk = Object.entries(HK_STATUS).map(([key, { label, tone }]) => ({
    key, label, tone, n: count(rooms, 'hkStatus', key),
  }))

  return (
    <div className="space-y-4">
      <div>
        <p className="micro-label mb-2">Availability</p>
        <div className="flex flex-wrap gap-2">
          {avail.filter(x => x.n > 0).map(x => (
            <div key={x.key} className="flex items-center gap-1.5">
              <Badge tone={x.tone}>{x.label}</Badge>
              <span className="text-xs font-mono-data text-ink/50">{x.n}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="micro-label mb-2">Housekeeping</p>
        <div className="flex flex-wrap gap-2">
          {hk.filter(x => x.n > 0).map(x => (
            <div key={x.key} className="flex items-center gap-1.5">
              <Badge tone={x.tone}>{x.label}</Badge>
              <span className="text-xs font-mono-data text-ink/50">{x.n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
