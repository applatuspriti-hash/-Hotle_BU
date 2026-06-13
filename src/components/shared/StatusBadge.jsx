import Badge from '@/components/ui/Badge'
import {
  ROOM_STATUS, HK_STATUS, RESERVATION_STATUS,
  TASK_STATUS, TICKET_STATUS, PRIORITY, FOLIO_STATUS,
  VIP_TIER, STAFF_STATUS,
} from '@/constants/statuses'

const registries = {
  room:        ROOM_STATUS,
  hk:          HK_STATUS,
  reservation: RESERVATION_STATUS,
  task:        TASK_STATUS,
  ticket:      TICKET_STATUS,
  priority:    PRIORITY,
  folio:       FOLIO_STATUS,
  vip:         VIP_TIER,
  staff:       STAFF_STATUS,
}

export default function StatusBadge({ domain, status, className }) {
  const map = registries[domain] ?? {}
  const entry = map[status] ?? { label: status, tone: 'neutral' }
  return <Badge tone={entry.tone} className={className}>{entry.label}</Badge>
}
