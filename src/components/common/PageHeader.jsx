export default function PageHeader({ title, description }) {
  return (
    <div className="border-l-2 border-accent py-2 pl-5">
      <h1 className="text-4xl font-bold text-ink sm:text-5xl">{title}</h1>
      {description && <p className="mt-3 max-w-2xl text-ink-muted">{description}</p>}
    </div>
  )
}
