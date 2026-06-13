import { createContext, useContext, useState, useMemo } from 'react'
import { guests as _guests }             from '@/data/guests'
import { rooms as _rooms }               from '@/data/rooms'
import { reservations as _reservations } from '@/data/reservations'
import { staff as _staff }               from '@/data/staff'
import { hkTasks as _hkTasks }          from '@/data/housekeeping'
import { maintenanceTickets as _mx }     from '@/data/maintenance'
import { folios as _folios }             from '@/data/billing'
import { roomTypes as _roomTypes }       from '@/data/roomTypes'
import { nightsBetween }                 from '@/lib/utils'

const DataContext = createContext(null)

const TODAY = '2026-06-13'
const TAX_RATE = 0.09

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`
}

const DEFAULT_PROPERTY_SETTINGS = {
  checkInTime: '15:00',
  checkOutTime: '12:00',
  lateCheckoutTime: '14:00',
  currency: 'EUR',
  taxRate: 9,
  cancellationPolicy: '72 hours prior to arrival for full refund. Within 72 hours: 1-night penalty.',
  propertyName: 'Lumière Sal — Grand Residence',
}

export function DataProvider({ children }) {
  const [guests,            setGuests]            = useState(_guests)
  const [rooms,             setRooms]             = useState(_rooms)
  const [reservations,      setReservations]      = useState(_reservations)
  const [staff,             setStaff]             = useState(_staff)
  const [hkTasks,           setHkTasks]           = useState(_hkTasks)
  const [tickets,           setTickets]           = useState(_mx)
  const [folios,            setFolios]            = useState(_folios)
  const [roomTypes,         setRoomTypes]         = useState(_roomTypes)
  const [propertySettings,  setPropertySettings]  = useState(DEFAULT_PROPERTY_SETTINGS)
  const [auditLog,          setAuditLog]          = useState([])

  // ── Guests ──────────────────────────────────────────────────────────────────
  const addGuest = (data) => {
    const guest = { id: uid('G'), visits: 0, lifetimeSpend: 0, preferences: [], notes: '', ...data }
    setGuests(prev => [guest, ...prev])
    return guest
  }
  const updateGuest = (id, patch) =>
    setGuests(prev => prev.map(g => g.id === id ? { ...g, ...patch } : g))
  const deleteGuest = (id) =>
    setGuests(prev => prev.filter(g => g.id !== id))

  // ── Rooms ────────────────────────────────────────────────────────────────────
  const addRoom = (data) => {
    const room = { id: uid('RM'), notes: '', ...data }
    setRooms(prev => [...prev, room])
    return room
  }
  const updateRoom = (id, patch) =>
    setRooms(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r))

  // ── Reservations ─────────────────────────────────────────────────────────────
  const addReservation = (data) => {
    const res = {
      id: `RES-26-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      hotelId: 'H-01', adults: 1, children: 0, infants: 0,
      status: 'confirmed', source: 'Direct', balance: 0, specialRequests: '',
      total: 0, ...data,
    }
    setReservations(prev => [res, ...prev])
    return res
  }
  const updateReservation = (id, patch) =>
    setReservations(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r))
  const deleteReservation = (id) =>
    setReservations(prev => prev.filter(r => r.id !== id))

  // Check-in: confirmed/due_in → checked_in, room → occupied, auto-create folio
  const checkInReservation = (reservationId) => {
    setReservations(prev => prev.map(r =>
      r.id === reservationId ? { ...r, status: 'checked_in' } : r
    ))
    const res = reservations.find(r => r.id === reservationId)
    if (!res) return
    setRooms(prev => prev.map(r =>
      r.id === res.roomId ? { ...r, status: 'occupied', hkStatus: 'dirty' } : r
    ))
    // Auto-create folio if none exists
    const existingFolio = _folios.find(f => f.reservationId === reservationId)
    setFolios(prev => {
      const already = prev.find(f => f.reservationId === reservationId)
      if (already) return prev
      const nights = nightsBetween(res.checkIn, res.checkOut)
      const amount = res.total > 0 ? res.total : 0
      const tax = parseFloat((amount * TAX_RATE).toFixed(2))
      const newFolio = {
        id: `F-26-${String(Math.floor(Math.random() * 9000) + 1000)}`,
        reservationId,
        guestId: res.guestId,
        currency: propertySettings.currency,
        status: 'open',
        paymentMethod: 'To be confirmed',
        balance: parseFloat((amount + tax).toFixed(2)),
        items: amount > 0 ? [{
          description: `Room ${rooms.find(r => r.id === res.roomId)?.number ?? ''} — ${nights} night${nights !== 1 ? 's' : ''}`,
          department: 'Rooms',
          amount,
          tax,
        }] : [],
      }
      return [newFolio, ...prev]
    })
    _logAudit('CHECK_IN', `Reservation ${reservationId} checked in`)
  }

  // Check-out: checked_in/due_out → checked_out, room → dirty for HK
  const checkOutReservation = (reservationId) => {
    const res = reservations.find(r => r.id === reservationId)
    setReservations(prev => prev.map(r =>
      r.id === reservationId ? { ...r, status: 'checked_out' } : r
    ))
    if (res) {
      setRooms(prev => prev.map(r =>
        r.id === res.roomId ? { ...r, status: 'available', hkStatus: 'dirty' } : r
      ))
    }
    _logAudit('CHECK_OUT', `Reservation ${reservationId} checked out`)
  }

  // ── Staff ────────────────────────────────────────────────────────────────────
  const addStaff = (data) => {
    const member = { id: uid('ST'), status: 'active', ...data }
    setStaff(prev => [...prev, member])
    return member
  }
  const updateStaff = (id, patch) =>
    setStaff(prev => prev.map(s => s.id === id ? { ...s, ...patch } : s))
  const deleteStaff = (id) =>
    setStaff(prev => prev.filter(s => s.id !== id))

  // ── HK Tasks — syncs room hkStatus on status change ───────────────────────
  const addHkTask = (data) => {
    const task = { id: uid('HK'), status: 'pending', createdAt: new Date().toISOString(), notes: '', ...data }
    setHkTasks(prev => [task, ...prev])
    return task
  }
  const updateHkTask = (id, patch) => {
    setHkTasks(prev => prev.map(t => {
      if (t.id !== id) return t
      const updated = { ...t, ...patch }
      // Sync room hkStatus
      if (patch.status && updated.roomId) {
        if (patch.status === 'completed') {
          setRooms(r => r.map(rm => rm.id === updated.roomId ? { ...rm, hkStatus: 'clean' } : rm))
        } else if (patch.status === 'inspected') {
          setRooms(r => r.map(rm => rm.id === updated.roomId ? { ...rm, hkStatus: 'inspected' } : rm))
        } else if (patch.status === 'in_progress') {
          setRooms(r => r.map(rm => rm.id === updated.roomId ? { ...rm, hkStatus: 'cleaning' } : rm))
        }
      }
      return updated
    }))
  }

  // ── Maintenance ───────────────────────────────────────────────────────────────
  const addTicket = (data) => {
    const ticket = { id: uid('MT'), status: 'open', reportedAt: new Date().toISOString(), notes: '', ...data }
    setTickets(prev => [ticket, ...prev])
    return ticket
  }
  const updateTicket = (id, patch) =>
    setTickets(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t))

  // ── Room Types ────────────────────────────────────────────────────────────────
  const addRoomType = (data) => {
    const rt = { id: uid('RT'), amenities: [], ...data }
    setRoomTypes(prev => [...prev, rt])
    return rt
  }

  // ── Folios ────────────────────────────────────────────────────────────────────
  const addFolio = (data) => {
    const items = (data.items ?? []).map(i => ({
      ...i,
      tax: parseFloat((i.amount * TAX_RATE).toFixed(2)),
    }))
    const total = items.reduce((s, i) => s + i.amount + i.tax, 0)
    const folio = {
      id: `F-26-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      currency: propertySettings.currency,
      status: 'open',
      balance: parseFloat(total.toFixed(2)),
      ...data,
      items,
    }
    setFolios(prev => [folio, ...prev])
    return folio
  }

  const updateFolio = (id, patch) =>
    setFolios(prev => prev.map(f => f.id === id ? { ...f, ...patch } : f))

  const addFolioCharge = (folioId, charge) => {
    const tax = parseFloat((charge.amount * TAX_RATE).toFixed(2))
    const item = { ...charge, tax }
    setFolios(prev => prev.map(f => {
      if (f.id !== folioId) return f
      const items = [...f.items, item]
      const balance = parseFloat((f.balance + item.amount + item.tax).toFixed(2))
      return { ...f, items, balance }
    }))
  }

  const postFolioPayment = (folioId, amount) => {
    setFolios(prev => prev.map(f => {
      if (f.id !== folioId) return f
      const balance = parseFloat((f.balance - amount).toFixed(2))
      const status = balance <= 0 ? 'settled' : 'partial'
      return { ...f, balance: Math.max(0, balance), status }
    }))
  }

  // ── Night Audit ───────────────────────────────────────────────────────────────
  const runNightAudit = () => {
    const summary = { roomChargesPosted: 0, noShowsProcessed: 0, foliosSettled: 0, totalPosted: 0 }

    // 1. Post nightly room charge to every open folio for checked-in reservations
    setFolios(prev => prev.map(f => {
      if (f.status !== 'open') return f
      const res = reservations.find(r => r.id === f.reservationId && r.status === 'checked_in')
      if (!res) return f
      const room = rooms.find(r => r.id === res.roomId)
      const dailyRate = res.total > 0 ? Math.round(res.total / Math.max(1, nightsBetween(res.checkIn, res.checkOut))) : 0
      if (dailyRate <= 0) return f
      const tax = parseFloat((dailyRate * TAX_RATE).toFixed(2))
      const charge = {
        description: `Room ${room?.number ?? ''} — Night of ${TODAY}`,
        department: 'Rooms',
        amount: dailyRate,
        tax,
      }
      summary.roomChargesPosted++
      summary.totalPosted += dailyRate + tax
      return {
        ...f,
        items: [...f.items, charge],
        balance: parseFloat((f.balance + dailyRate + tax).toFixed(2)),
      }
    }))

    // 2. Process no-shows: due_in reservations where checkIn < today
    setReservations(prev => prev.map(r => {
      if (r.status === 'due_in' && r.checkIn < TODAY) {
        summary.noShowsProcessed++
        return { ...r, status: 'no_show' }
      }
      return r
    }))

    _logAudit('NIGHT_AUDIT', `Night audit run for ${TODAY}: ${summary.roomChargesPosted} charges, ${summary.noShowsProcessed} no-shows`)

    return summary
  }

  // ── Property Settings ─────────────────────────────────────────────────────────
  const updatePropertySettings = (patch) =>
    setPropertySettings(prev => ({ ...prev, ...patch }))

  // ── Audit Log ─────────────────────────────────────────────────────────────────
  function _logAudit(action, description) {
    setAuditLog(prev => [{
      id: uid('LOG'),
      action,
      description,
      timestamp: new Date().toISOString(),
    }, ...prev.slice(0, 199)])
  }

  // ── Live KPIs (computed from live data) ───────────────────────────────────────
  const liveKpis = useMemo(() => {
    const totalRooms = rooms.length
    const occupiedStatuses = ['occupied', 'due_out']
    const occupiedRooms = rooms.filter(r => occupiedStatuses.includes(r.status)).length
    const occupancy = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0

    const checkedIn = reservations.filter(r => r.status === 'checked_in')
    const roomRevenue = checkedIn.reduce((s, r) => s + (r.total || 0), 0)
    const occupiedNights = checkedIn.reduce((s, r) => s + Math.max(1, nightsBetween(r.checkIn, r.checkOut)), 0)
    const adr = occupiedNights > 0 ? Math.round(roomRevenue / occupiedNights) : 0
    const revpar = totalRooms > 0 ? Math.round((roomRevenue / occupiedNights || 0) * (occupancy / 100)) : 0

    const todayFolioRevenue = folios
      .filter(f => f.status === 'open' || f.status === 'partial')
      .reduce((s, f) => s + f.items.reduce((si, i) => si + i.amount, 0), 0)

    const arrivals = reservations.filter(r =>
      r.checkIn === TODAY && ['confirmed', 'due_in'].includes(r.status)
    ).length
    const departures = reservations.filter(r =>
      r.checkOut === TODAY && ['checked_in', 'due_out'].includes(r.status)
    ).length
    const inHouse = reservations.filter(r => r.status === 'checked_in').length

    return { occupancy, adr, revpar, revenueToday: todayFolioRevenue, arrivals, departures, inHouse }
  }, [rooms, reservations, folios])

  return (
    <DataContext.Provider value={{
      guests, addGuest, updateGuest, deleteGuest,
      rooms, addRoom, updateRoom,
      reservations, addReservation, updateReservation, deleteReservation,
      checkInReservation, checkOutReservation,
      staff, addStaff, updateStaff, deleteStaff,
      hkTasks, addHkTask, updateHkTask,
      tickets, addTicket, updateTicket,
      folios, addFolio, updateFolio, addFolioCharge, postFolioPayment,
      roomTypes, addRoomType,
      propertySettings, updatePropertySettings,
      auditLog,
      runNightAudit,
      liveKpis,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  return useContext(DataContext)
}
