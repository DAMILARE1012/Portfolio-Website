export default function Section({ children, className = '', surface = false, padY = 'py-16' }) {
  return (
    <section className={surface ? 'bg-base-surface' : ''}>
      <div className={`mx-auto max-w-content px-6 ${padY} ${className}`}>{children}</div>
    </section>
  )
}
