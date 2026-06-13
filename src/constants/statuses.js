// Availability status (8 states)
export const ROOM_STATUS = {
  available:       { label: 'Available',        tone: 'success' },
  reserved:        { label: 'Reserved',          tone: 'info' },
  due_in:          { label: 'Due In',            tone: 'gold' },
  occupied:        { label: 'Occupied',          tone: 'ink' },
  due_out:         { label: 'Due Out',           tone: 'warning' },
  blocked:         { label: 'Blocked',           tone: 'neutral' },
  out_of_service:  { label: 'Out of Service',    tone: 'warning' },
  out_of_order:    { label: 'Out of Order',      tone: 'danger' },
}

// Housekeeping condition (6 states)
export const HK_STATUS = {
  clean:           { label: 'Clean',             tone: 'success' },
  dirty:           { label: 'Dirty',             tone: 'warning' },
  cleaning:        { label: 'Cleaning',          tone: 'info' },
  inspected:       { label: 'Inspected',         tone: 'ink' },
  ready:           { label: 'Ready',             tone: 'success' },
  deep_clean:      { label: 'Deep Clean Req.',   tone: 'danger' },
}

// Reservation lifecycle (7 states)
export const RESERVATION_STATUS = {
  inquiry:         { label: 'Inquiry',           tone: 'neutral' },
  option:          { label: 'Option',            tone: 'gold' },
  confirmed:       { label: 'Confirmed',         tone: 'info' },
  checked_in:      { label: 'Checked In',        tone: 'success' },
  checked_out:     { label: 'Checked Out',       tone: 'ink' },
  cancelled:       { label: 'Cancelled',         tone: 'danger' },
  no_show:         { label: 'No Show',           tone: 'warning' },
}

// Housekeeping task status
export const TASK_STATUS = {
  pending:         { label: 'Pending',           tone: 'neutral' },
  in_progress:     { label: 'In Progress',       tone: 'info' },
  completed:       { label: 'Completed',         tone: 'success' },
  inspected:       { label: 'Inspected',         tone: 'ink' },
  deferred:        { label: 'Deferred',          tone: 'warning' },
}

// Maintenance ticket status
export const TICKET_STATUS = {
  open:            { label: 'Open',              tone: 'danger' },
  in_progress:     { label: 'In Progress',       tone: 'info' },
  pending_parts:   { label: 'Pending Parts',     tone: 'warning' },
  resolved:        { label: 'Resolved',          tone: 'success' },
  closed:          { label: 'Closed',            tone: 'neutral' },
}

// Priority
export const PRIORITY = {
  low:             { label: 'Low',               tone: 'neutral' },
  medium:          { label: 'Medium',            tone: 'gold' },
  high:            { label: 'High',              tone: 'warning' },
  urgent:          { label: 'Urgent',            tone: 'danger' },
}

// Folio / payment status
export const FOLIO_STATUS = {
  open:            { label: 'Open',              tone: 'info' },
  settled:         { label: 'Settled',           tone: 'success' },
  partial:         { label: 'Partial',           tone: 'warning' },
  disputed:        { label: 'Disputed',          tone: 'danger' },
  void:            { label: 'Void',              tone: 'neutral' },
}

// VIP tier
export const VIP_TIER = {
  diamond:         { label: 'Diamond',           tone: 'ink' },
  platinum:        { label: 'Platinum',          tone: 'neutral' },
  gold:            { label: 'Gold',              tone: 'gold' },
  silver:          { label: 'Silver',            tone: 'neutral' },
  none:            { label: '—',                 tone: 'neutral' },
}

// Staff status
export const STAFF_STATUS = {
  active:          { label: 'Active',            tone: 'success' },
  off_duty:        { label: 'Off Duty',          tone: 'neutral' },
  on_leave:        { label: 'On Leave',          tone: 'warning' },
}
