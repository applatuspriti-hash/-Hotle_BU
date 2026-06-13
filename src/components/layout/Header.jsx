import { useState } from 'react'
import { Bell, Search, Plus, LogOut, ChevronDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '@/components/ui/Button'
import Avatar from '@/components/ui/Avatar'
import { useAuth } from '@/context/AuthContext'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function Header({ onNewReservation }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const today = formatDate(new Date().toISOString())

  const [firstName, ...rest] = (user?.name ?? '').split(' ')
  const lastName = rest.join(' ')

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="h-14 bg-white border-b border-border flex items-center px-6 gap-4 sticky top-0 z-30">
      <span className="text-xs text-ink/40 font-mono-data whitespace-nowrap">{today}</span>

      <div className="relative flex-1 max-w-sm ml-2">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30 pointer-events-none" />
        <input
          type="text"
          placeholder="Search reservations, guests, rooms…"
          className="w-full h-8 pl-8 pr-3 text-sm bg-porcelain border border-border rounded-md text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-colors"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <Button variant="gold" size="sm" onClick={onNewReservation}>
          <Plus size={13} /> New Reservation
        </Button>

        <button className="relative p-2 rounded-md text-ink/40 hover:text-ink hover:bg-porcelain transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-bordeaux rounded-full" />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="flex items-center gap-2 pl-2 rounded-md hover:bg-porcelain transition-colors py-1 pr-1"
          >
            <Avatar firstName={firstName} lastName={lastName} size="sm" />
            <div className="text-left hidden sm:block">
              <p className="text-xs font-medium text-ink leading-tight">{user?.name}</p>
              <p className="text-2xs text-ink/40">{user?.role}</p>
            </div>
            <ChevronDown size={12} className={cn('text-ink/30 transition-transform ml-1', menuOpen && 'rotate-180')} />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-border rounded-lg shadow-modal z-20 overflow-hidden">
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-sm font-medium text-ink">{user?.name}</p>
                  <p className="text-xs text-ink/40 truncate">{user?.role}</p>
                  <p className="text-xs text-brand mt-0.5 truncate">{user?.property}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2.5 w-full px-4 py-3 text-sm text-bordeaux hover:bg-bordeaux-light transition-colors"
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
