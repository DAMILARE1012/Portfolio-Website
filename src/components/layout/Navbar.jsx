import { NavLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMobileMenu, closeMobileMenu } from '../../features/ui/uiSlice'
import { useGetProfileQuery } from '../../features/portfolio/portfolioApi'
import { navItems } from '../../data/nav'
import ThemeToggle from './ThemeToggle'

function NavLinks({ onNavigate, className = '' }) {
  return (
    <nav className={className}>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `border-b-2 pb-1 text-sm font-medium transition-colors ${
              isActive ? 'border-accent text-ink' : 'border-transparent text-ink-muted hover:text-ink'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default function Navbar() {
  const dispatch = useDispatch()
  const mobileMenuOpen = useSelector((state) => state.ui.mobileMenuOpen)
  const { data: profile } = useGetProfileQuery()

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-base/90 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <NavLink to="/" onClick={() => dispatch(closeMobileMenu())} className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-accent font-display text-sm font-semibold text-accent">
            {profile?.initials}
          </span>
          <span className="font-display text-base font-semibold text-ink">{profile?.name}</span>
        </NavLink>

        <div className="hidden items-center gap-6 sm:flex">
          <NavLinks className="flex items-center gap-8" />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 sm:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="relative block h-3 w-4">
              <span className="absolute inset-x-0 top-0 h-px bg-current" />
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
              <span className="absolute inset-x-0 bottom-0 h-px bg-current" />
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-line px-6 py-4 sm:hidden">
          <NavLinks
            onNavigate={() => dispatch(closeMobileMenu())}
            className="flex flex-col gap-4"
          />
        </div>
      )}
    </header>
  )
}
