const highlights = [
  {
    title: 'Ship production systems',
    body: 'I take models past the notebook — serving, scaling, and monitoring them as reliable cloud-native services on AWS and Azure.',
  },
  {
    title: 'Bridge research and engineering',
    body: 'From conformal prediction for clinical reliability to spectral analysis for audio forensics, I turn research techniques into shipped features.',
  },
  {
    title: 'Operate with reliability in mind',
    body: 'CI/CD, observability, and drift detection are part of the build from day one, not an afterthought bolted on later.',
  },
]

export default function AboutHighlights() {
  return (
    <div>
      {highlights.map((item, index) => (
        <div key={item.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-6 first:border-t-0">
          <span className="font-display text-sm font-semibold text-accent">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="font-semibold text-ink">{item.title}</h3>
            <p className="mt-1 text-ink-muted">{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
