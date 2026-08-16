import { Link } from 'react-router-dom'
import { useGetProfileQuery } from '../../features/portfolio/portfolioApi'
import { navItems } from '../../data/nav'
import Icon from '../common/Icon'

export default function Footer() {
  const { data: profile } = useGetProfileQuery()
  const year = new Date().getFullYear()

  const socialLinks = profile
    ? [
        { icon: 'mail', href: `mailto:${profile.email}`, label: 'Email' },
        { icon: 'linkedin', href: profile.social.linkedin, label: 'LinkedIn' },
        { icon: 'github', href: profile.social.github, label: 'GitHub' },
      ]
    : []

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-content px-6 py-12">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-accent font-display text-sm font-semibold text-accent">
                {profile?.initials}
              </span>
              <span className="font-display text-base font-semibold text-ink">{profile?.name}</span>
            </Link>
            {profile && (
              <p className="mt-3 text-sm text-ink-muted">
                {profile.role} at {profile.employer}
              </p>
            )}
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2" aria-label="Footer">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={link.label}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-accent transition-colors hover:border-accent/60"
              >
                <Icon name={link.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-faint">
            © {year} {profile?.name}. All rights reserved.
          </p>
          {profile && <p className="text-xs text-ink-faint">{profile.location}</p>}
        </div>
      </div>
    </footer>
  )
}
