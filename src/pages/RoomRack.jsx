import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight, CalendarDays, RotateCcw } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import { rooms, rackData } from '@/data/rooms'
import { roomTypes } from '@/data/roomTypes'
import { cn } from '@/lib/utils'

// ─── status display config ────────────────────────────────────────────────────
const CELL_COLORS = {
  available:      'bg-sage-light text-sage border-sage/20',
  reserved:       'bg-ocean-light text-ocean border-ocean/20',
  due_in:         'bg-gold-faint text-gold-dark border-gold-light',
  occupied:       'bg-ink text-white border-ink',
  due_out:        'bg-amber-light text-amber-warm border-amber-warm/30',
  blocked:        'bg-porcelain-dark text-ink/40 border-border',
  out_of_service: 'bg-amber-light text-amber-warm border-amber-warm/30',
  out_of_order:   'bg-bordeaux-light text-bordeaux border-bordeaux/20',
}
const STATUS_LABELS = {
  available: 'AVL', reserved: 'RES', due_in: 'D/I',
  occupied: 'OCC', due_out: 'D/O', blocked: 'BLK',
  out_of_service: 'OOS', out_of_order: 'OOO',
}
const LEGEND = Object.entries(STATUS_LABELS).map(([k, v]) => ({ key: k, label: v, color: CELL_COLORS[k] }))

// ─── date helpers ─────────────────────────────────────────────────────────────
function toYMD(date) {
  return date.toISOString().slice(0, 10)
}
function addDays(date, n) {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}
function buildWeek(startDate) {
  return Array.from({ length: 7 }, (_, i) => addDays(startDate, i))
}
function sameDay(a, b) {
  return toYMD(a) === toYMD(b)
}
function formatHeader(date) {
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase()
}
function formatMonthYear(date) {
  return date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
}

// Static rack covers Jun 13–19 2026; outside that window we use a simulated status
const RACK_START = new Date('2026-06-13')
function getStatus(roomId, date) {
  const diff = Math.round((date - RACK_START) / 86400000)
  const rack = rackData[roomId] ?? []
  if (diff >= 0 && diff < rack.length) return rack[diff]
  // Simulate data for other dates based on room id hash
  const seed = (roomId.charCodeAt(roomId.length - 1) + date.getDate() + date.getMonth()) % 8
  return ['available','available','available','occupied','reserved','due_in','due_out','out_of_order'][seed]
}

export default function RoomRack() {
  const today = useMemo(() => {
    const d = new Date(); d.setHours(0,0,0,0); return d
  }, [])

  const [weekStart, setWeekStart] = useState(() => {
    // Start from Monday of current week (or today for demo: Jun 13)
    const d = new Date('2026-06-13'); d.setHours(0,0,0,0); return d
  })
  const [floor, setFloor] = useState('all')
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickerValue, setPickerValue] = useState(toYMD(weekStart))

  const week = useMemo(() => buildWeek(weekStart), [weekStart])
  const floors = ['all', ...Array.from(new Set(rooms.map(r => r.floor))).sort()]
  const filtered = floor === 'all' ? rooms : rooms.filter(r => r.floor === Number(floor))
  const rtName = (typeId) => roomTypes.find(rt => rt.id === typeId)?.name ?? typeId

  const isCurrentWeek = sameDay(weekStart, new Date('2026-06-13'))

  function goToToday() {
    setWeekStart(new Date('2026-06-13'))
    setPickerValue('2026-06-13')
  }
  function prevWeek() {
    const d = addDays(weekStart, -7)
    setWeekStart(d)
    setPickerValue(toYMD(d))
  }
  function nextWeek() {
    const d = addDays(weekStart, 7)
    setWeekStart(d)
    setPickerValue(toYMD(d))
  }
  function handlePickerChange(e) {
    const d = new Date(e.target.value)
    d.setHours(0,0,0,0)
    setWeekStart(d)
    setPickerValue(e.target.value)
    setPickerOpen(false)
  }

  return (
    <div>
      <PageHeader eyebrow="Operations" title="Room Rack" />

      {/* ── Date navigation bar ───────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {/* Prev / Next */}
        <div className="flex items-center bg-white border border-border rounded-lg overflow-hidden shadow-card">
          <button
            onClick={prevWeek}
            className="px-3 h-9 flex items-center text-ink/50 hover:text-ink hover:bg-porcelain transition-colors border-r border-border"
            title="Previous week"
          >
            <ChevronLeft size={15} />
          </button>
          <span className="px-4 text-sm font-medium text-ink whitespace-nowrap min-w-[180px] text-center">
            {formatMonthYear(weekStart)}
          </span>
          <button
            onClick={nextWeek}
            className="px-3 h-9 flex items-center text-ink/50 hover:text-ink hover:bg-porcelain transition-colors border-l border-border"
            title="Next week"
          >
            <ChevronRight size={15} />
          </button>
        </div>

        {/* Today */}
        <button
          onClick={goToToday}
          className={cn(
            'flex items-center gap-1.5 h-9 px-3 rounded-lg border text-sm font-medium transition-colors',
            isCurrentWeek
              ? 'bg-gold-faint border-gold-light text-gold-dark'
              : 'bg-white border-border text-ink/60 hover:text-ink hover:border-gold',
          )}
        >
          <RotateCcw size={13} />
          Today
        </button>

        {/* Date picker */}
        <div className="relative">
          <button
            onClick={() => setPickerOpen(v => !v)}
            className="flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border bg-white text-sm text-ink/60 hover:text-ink hover:border-gold transition-colors"
          >
            <CalendarDays size={14} />
            Jump to date
          </button>
          {pickerOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setPickerOpen(false)} />
              <div className="absolute left-0 top-full mt-1 z-20 bg-white border border-border rounded-lg shadow-modal p-3">
                <p className="text-2xs uppercase tracking-widest text-ink/40 mb-2">Select start date</p>
                <input
                  type="date"
                  value={pickerValue}
                  onChange={handlePickerChange}
                  className="h-9 px-3 text-sm border border-border rounded-md text-ink focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
            </>
          )}
        </div>

        {/* Divider */}
        <div className="h-5 w-px bg-border" />

        {/* Floor filter */}
        <div className="flex items-center gap-2">
          <span className="micro-label">Floor</span>
          <div className="flex items-center gap-1">
            {floors.map(f => (
              <button
                key={f}
                onClick={() => setFloor(String(f))}
                className={cn(
                  'px-3 py-1 rounded text-xs font-medium transition-colors',
                  String(floor) === String(f)
                    ? 'bg-ink text-white'
                    : 'bg-white border border-border text-ink/60 hover:border-gold',
                )}
              >
                {f === 'all' ? 'All' : `F${f}`}
              </button>
            ))}
          </div>
        </div>

        {/* Week range label */}
        <span className="ml-auto text-xs text-ink/40 font-mono-data">
          {week[0].toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
          {' — '}
          {week[6].toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
        </span>
      </div>

      {/* ── Rack grid ─────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-lg border border-border shadow-card overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-porcelain border-b border-border">
            <tr>
              <th className="sticky left-0 bg-porcelain px-4 py-3 text-left text-2xs uppercase tracking-widest text-ink/40 w-36 z-10">
                Room
              </th>
              {week.map(d => {
                const isToday = sameDay(d, new Date('2026-06-13'))
                return (
                  <th
                    key={toYMD(d)}
                    className={cn(
                      'px-2 py-3 text-center text-2xs uppercase tracking-wide min-w-[100px]',
                      isToday ? 'text-gold font-semibold' : 'text-ink/40',
                    )}
                  >
                    {formatHeader(d)}
                    {isToday && (
                      <span className="block mx-auto mt-0.5 w-1 h-1 rounded-full bg-gold" />
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(room => (
              <tr key={room.id} className="hover:bg-porcelain/40 transition-colors">
                <td className="sticky left-0 bg-white px-4 py-2 z-10 border-r border-border">
                  <p className="font-mono-data font-medium text-ink">{room.number}</p>
                  <p className="text-ink/40 text-2xs truncate max-w-[88px]">{rtName(room.typeId)}</p>
                </td>
                {week.map(d => {
                  const status = getStatus(room.id, d)
                  const isToday = sameDay(d, new Date('2026-06-13'))
                  return (
                    <td key={toYMD(d)} className={cn('px-1 py-1.5 text-center', isToday && 'bg-gold-faint/30')}>
                      <span className={cn(
                        'inline-block w-full py-1.5 rounded border text-2xs font-medium tracking-wide',
                        CELL_COLORS[status] ?? 'bg-border',
                      )}>
                        {STATUS_LABELS[status] ?? status}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Legend ────────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3 mt-4">
        {LEGEND.map(({ key, label, color }) => (
          <div key={key} className="flex items-center gap-1.5">
            <span className={cn('inline-block px-1.5 py-0.5 rounded border text-2xs font-medium', color)}>{label}</span>
            <span className="text-xs text-ink/50 capitalize">{key.replace(/_/g, ' ')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
