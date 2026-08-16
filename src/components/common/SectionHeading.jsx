export default function SectionHeading({ eyebrow, title, description, action, accent = false }) {
  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
        accent ? 'border-l-2 border-accent pl-5' : ''
      }`}
    >
      <div>
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">{eyebrow}</p>
        )}
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 max-w-2xl text-ink-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
