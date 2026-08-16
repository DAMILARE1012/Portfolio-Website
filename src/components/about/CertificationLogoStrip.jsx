import { useState } from 'react'

function LogoItem({ cert }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="flex h-14 items-center justify-center rounded-md border border-line px-4 text-center text-xs font-medium text-ink-muted">
        {cert.name}
      </div>
    )
  }

  return (
    <img
      src={cert.logo}
      alt={cert.name}
      title={cert.name}
      className="h-16 w-auto object-contain opacity-80 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0 sm:h-20"
      onError={() => setFailed(true)}
    />
  )
}

export default function CertificationLogoStrip({ certifications }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
      {certifications.map((cert) => (
        <LogoItem key={cert.id} cert={cert} />
      ))}
    </div>
  )
}
