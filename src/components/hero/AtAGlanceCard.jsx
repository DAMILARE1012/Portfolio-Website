export default function AtAGlanceCard({ items }) {
  return (
    <div className="rounded-lg border border-line bg-base-raised p-6">
      <h3 className="font-display text-lg font-semibold text-ink">At a glance</h3>
      <dl className="mt-2">
        {items.map((item) => (
          <div key={item.label} className="border-t border-line py-4 first:border-t-0">
            <dt className="text-sm text-ink-faint">{item.label}</dt>
            <dd className="mt-1 font-semibold text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
