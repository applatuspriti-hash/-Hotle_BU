import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import NewReservationModal from '@/components/reservations/NewReservationModal'

export default function AppLayout() {
  const [newResOpen, setNewResOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-porcelain">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-[264px]">
        <Header onNewReservation={() => setNewResOpen(true)} />
        <main className="flex-1 page-padding">
          <Outlet />
        </main>
      </div>
      <NewReservationModal open={newResOpen} onClose={() => setNewResOpen(false)} />
    </div>
  )
}
