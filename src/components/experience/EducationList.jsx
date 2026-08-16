export default function EducationList({ items }) {
  return (
    <div>
      {items.map((item) => (
        <div key={item.id} className="border-t border-line py-5 first:border-t-0">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
            <h3 className="font-semibold text-ink">{item.school}</h3>
            <span className="text-sm text-ink-faint">{item.period}</span>
          </div>
          <p className="text-sm text-ink-muted">{item.program}</p>
        </div>
      ))}
    </div>
  )
}
