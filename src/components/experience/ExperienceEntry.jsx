export default function ExperienceEntry({ index, item }) {
  return (
    <div className="grid grid-cols-1 gap-4 border-t border-line py-8 sm:grid-cols-[6rem_1fr]">
      <div>
        <span className="font-display text-2xl font-semibold text-accent">
          {String(index).padStart(2, '0')}
        </span>
        <p className="mt-1 text-sm text-ink-faint">{item.period}</p>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-ink">
          {item.role}, {item.org}
        </h3>
        <p className="mt-2 text-ink-muted">{item.summary}</p>
        <ul className="mt-4 space-y-2">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm text-ink-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
