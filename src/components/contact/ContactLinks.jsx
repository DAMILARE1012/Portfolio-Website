import Icon from '../common/Icon'

export default function ContactLinks({ profile }) {
  const links = [
    { icon: 'mail', href: `mailto:${profile.email}`, label: 'Email' },
    { icon: 'linkedin', href: profile.social.linkedin, label: 'LinkedIn' },
    { icon: 'github', href: profile.social.github, label: 'GitHub' },
  ]

  return (
    <div className="flex items-center gap-6">
      <p className="font-semibold text-ink">Direct contact</p>
      <div className="flex gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={link.label}
            className="flex h-12 w-12 items-center justify-center rounded-md border border-line text-accent transition-colors hover:border-accent/60"
          >
            <Icon name={link.icon} className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  )
}
