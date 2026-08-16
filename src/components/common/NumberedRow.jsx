export default function NumberedRow({ index, title, meta, children }) {
  return (
    <div className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-t border-line py-6 sm:grid-cols-[3rem_1fr_auto] sm:items-start">
      <span className="font-display text-sm font-semibold text-accent">
        {String(index).padStart(2, '0')}
      </span>
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      {meta && <span className="text-sm text-ink-faint sm:text-right">{meta}</span>}
      {children && <div className="col-start-2 sm:col-span-2">{children}</div>}
    </div>
  )
}
