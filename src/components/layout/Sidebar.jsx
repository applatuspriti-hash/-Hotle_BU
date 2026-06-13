import { NavLink } from 'react-router-dom'
import { NAV_SECTIONS } from '@/constants/navigation'
import PropertySwitcher from './PropertySwitcher'
import { cn } from '@/lib/utils'

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 w-[264px] bg-ink flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/8">
        <p className="font-display text-xl text-white tracking-tight leading-tight">Lumière</p>
        <p className="text-2xs uppercase tracking-[0.2em] text-brand-mid mt-0.5">Collection · PMS</p>
      </div>

      {/* Property switcher */}
      <div className="px-2 py-3 border-b border-white/8">
        <PropertySwitcher />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-5">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <p className="px-3 mb-1.5 text-2xs uppercase tracking-widest text-white/25">{section.label}</p>
            <div className="space-y-0.5">
              {section.items.map(({ label, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors duration-150',
                      isActive
                        ? 'bg-brand/15 text-white [&>svg]:text-brand-mid'
                        : 'text-white/50 hover:text-white/80 hover:bg-white/6',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon size={15} className={isActive ? 'text-brand-mid' : ''} />
                      <span>{label}</span>
                      {isActive && <span className="ml-auto w-1 h-4 bg-brand rounded-full" />}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-white/8">
        <p className="text-2xs text-white/20">v1.0.0 · Demo Mode</p>
      </div>
    </aside>
  )
}
