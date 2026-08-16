import Icon from '../common/Icon'

export default function ProjectPreviewCard({ index, project }) {
  return (
    <div className="flex items-start justify-between gap-6 border-t border-line py-6 first:border-t-0">
      <div className="flex gap-4">
        <span className="font-display text-sm font-semibold text-accent">
          {String(index).padStart(2, '0')}
        </span>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">{project.kind}</p>
          <h3 className="mt-1 font-semibold text-ink">{project.title}</h3>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">{project.description}</p>
        </div>
      </div>
      <Icon name="arrowUpRight" className="mt-1 h-4 w-4 shrink-0 text-ink-faint" />
    </div>
  )
}
