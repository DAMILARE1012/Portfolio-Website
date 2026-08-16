import { useState } from 'react'

export default function Portrait({ src, initials, alt }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-base-raised">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(45,212,191,0.18) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <span className="relative font-display text-6xl font-semibold text-accent/70">{initials}</span>
      </div>
    )
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-base-raised">
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
