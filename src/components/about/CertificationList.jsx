import Icon from '../common/Icon'

export default function CertificationList({ certifications }) {
  return (
    <div>
      {certifications.map((cert) => (
        <div key={cert.id} className="flex gap-3 border-t border-line py-4 first:border-t-0">
          <Icon name="badgeCheck" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <h3 className="font-semibold text-ink">{cert.name}</h3>
            <p className="text-sm text-ink-muted">{cert.detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
