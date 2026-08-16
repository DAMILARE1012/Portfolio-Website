import Icon from '../common/Icon'

export default function SkillPillarGrid({ pillars }) {
  return (
    <div className="grid gap-10 sm:grid-cols-3">
      {pillars.map((pillar) => (
        <div key={pillar.id} className="border-t border-line pt-6">
          <Icon name={pillar.icon} className="h-6 w-6 text-accent" />
          <h3 className="mt-4 font-semibold text-ink">{pillar.title}</h3>
          <p className="mt-2 text-sm text-ink-muted">{pillar.description}</p>
        </div>
      ))}
    </div>
  )
}
