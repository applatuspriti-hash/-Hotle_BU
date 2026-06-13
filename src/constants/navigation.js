import {
  LayoutDashboard, CalendarDays, Grid3X3, BedDouble,
  Users, Sparkles, Wrench, Receipt, Tag, UserCog,
  BarChart3, Settings,
} from 'lucide-react'

export const NAV_SECTIONS = [
  {
    label: 'Operations',
    items: [
      { label: 'Dashboard',     path: '/',              icon: LayoutDashboard },
      { label: 'Reservations',  path: '/reservations',  icon: CalendarDays },
      { label: 'Room Rack',     path: '/room-rack',     icon: Grid3X3 },
      { label: 'Rooms',         path: '/rooms',         icon: BedDouble },
    ],
  },
  {
    label: 'Guest Services',
    items: [
      { label: 'Guests',        path: '/guests',        icon: Users },
      { label: 'Housekeeping',  path: '/housekeeping',  icon: Sparkles },
      { label: 'Maintenance',   path: '/maintenance',   icon: Wrench },
    ],
  },
  {
    label: 'Business',
    items: [
      { label: 'Billing',       path: '/billing',       icon: Receipt },
      { label: 'Rate Plans',    path: '/rate-plans',    icon: Tag },
      { label: 'Analytics',     path: '/analytics',     icon: BarChart3 },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Staff',         path: '/staff',         icon: UserCog },
      { label: 'Settings',      path: '/settings',      icon: Settings },
    ],
  },
]
