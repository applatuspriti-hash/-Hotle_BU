import { createContext, useContext, useState } from 'react'
import { guests as _guests }             from '@/data/guests'
import { rooms as _rooms }               from '@/data/rooms'
import { reservations as _reservations } from '@/data/reservations'
import { staff as _staff }               from '@/data/staff'
import { hkTasks as _hkTasks }          from '@/data/housekeeping'
import { maintenanceTickets as _mx }     from '@/data/maintenance'
import { folios as _folios }             from '@/data/billing'
import { roomTypes as _roomTypes }       from '@/data/roomTypes'

const DataContext = createContext(null)

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`
}

export function DataProvider({ children }) {
  const [guests,       setGuests]       = useState(_guests)
  const [rooms,        setRooms]        = useState(_rooms)
  const [reservations, setReservations] = useState(_reservations)
  const [staff,        setStaff]        = useState(_staff)
  const [hkTasks,      setHkTasks]      = useState(_hkTasks)
  const [tickets,      setTickets]      = useState(_mx)
  const [folios,       setFolios]       = useState(_folios)
  const [roomTypes,    setRoomTypes]    = useState(_roomTypes)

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

  // ── HK Tasks ─────────────────────────────────────────────────────────────────
  const addHkTask = (data) => {
    const task = { id: uid('HK'), status: 'pending', createdAt: new Date().toISOString(), notes: '', ...data }
    setHkTasks(prev => [task, ...prev])
    return task
  }
  const updateHkTask = (id, patch) =>
    setHkTasks(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t))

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

  return (
    <DataContext.Provider value={{
      guests, addGuest, updateGuest, deleteGuest,
      rooms, addRoom, updateRoom,
      reservations, addReservation, updateReservation, deleteReservation,
      staff, addStaff, updateStaff, deleteStaff,
      hkTasks, addHkTask, updateHkTask,
      tickets, addTicket, updateTicket,
      folios, setFolios,
      roomTypes, addRoomType,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  return useContext(DataContext)
}
