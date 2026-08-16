export default function HonorList({ honors }) {
  return (
    <div>
      {honors.map((honor, index) => (
        <div key={honor.id} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-5 first:border-t-0">
          <span className="font-display text-sm font-semibold text-accent">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="font-semibold text-ink">{honor.title}</h3>
            <p className="mt-1 text-sm text-ink-muted">{honor.detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
