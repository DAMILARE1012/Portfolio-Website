const paths = {
  arrowUpRight: 'M7 17 17 7M7 7h10v10',
  download: 'M12 3v12m0 0-4-4m4 4 4-4M4 21h16',
  mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 0 8 7 8-7',
  linkedin:
    'M4 10h3v9H4v-9Zm.2-4a1.7 1.7 0 1 1 3.4 0 1.7 1.7 0 0 1-3.4 0ZM10 10h3v1.3c.6-1 1.7-1.6 3-1.6 2.5 0 4 1.6 4 4.6V19h-3v-4.3c0-1.4-.5-2.3-1.7-2.3-1 0-1.6.7-1.6 2.1V19h-3V10Z',
  github:
    'M12 3.3a9.7 9.7 0 0 0-3.1 18.9c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.8 0-1 .4-1.9 1-2.6-.1-.3-.5-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .6 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.6 0 3.7-2.3 4.6-4.5 4.8.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A9.7 9.7 0 0 0 12 3.3Z',
  cpu: 'M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M7 7h10v10H7V7Zm3 3h4v4h-4v-4Z',
  sparkles:
    'M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Zm7 9 .8 2.2L22 15l-2.2.8L19 18l-.8-2.2L16 15l2.2-.8L19 12ZM5 13l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z',
  cloud: 'M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9.05 4.5 4.5 0 0 1 16.5 18H7Z',
  badgeCheck: 'M9 12l2 2 4-4M7.5 4.2 12 3l4.5 1.2 1.3 4.5L19 13l-1.2 4.5L12 21l-4.5-3.5L6.3 13 5 8.7l1.3-4.5Z',
  connected: 'M6 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM6 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12-8a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM8 8l8-2M8 16l8 2M8 10v4',
  chevronRight: 'm9 6 6 6-6 6',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42',
  moon: 'M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z',
}

const filledIcons = new Set(['linkedin', 'github', 'moon'])

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.6 }) {
  const d = paths[name]
  if (!d) return null

  const filled = filledIcons.has(name)

  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}
