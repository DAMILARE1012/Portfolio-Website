import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors'

const variants = {
  solid: 'bg-accent text-accent-contrast hover:bg-accent-soft',
  outline: 'border border-line text-ink hover:border-accent/60',
  ghost: 'text-accent hover:text-accent-soft',
}

export default function Button({
  as,
  to,
  href,
  variant = 'solid',
  icon,
  children,
  className = '',
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {icon}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target={rest.target} rel="noreferrer" {...rest}>
        {content}
      </a>
    )
  }

  const Component = as || 'button'
  return (
    <Component className={classes} {...rest}>
      {content}
    </Component>
  )
}
