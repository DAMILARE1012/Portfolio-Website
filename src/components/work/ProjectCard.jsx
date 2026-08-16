import Icon from '../common/Icon'

export default function ProjectCard({ index, project }) {
  return (
    <div className="border-t border-line py-8 first:border-t-0">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex gap-4">
          <span className="font-display text-sm font-semibold text-accent">
            {String(index).padStart(2, '0')}
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">{project.kind}</p>
            <h3 className="mt-1 text-xl font-semibold text-ink">{project.title}</h3>
            <p className="mt-3 max-w-2xl text-ink-muted">{project.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="flex shrink-0 items-center gap-1 text-sm font-semibold text-accent hover:text-accent-soft"
        >
          View repository
          <Icon name="arrowUpRight" className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}
