import Button from '../common/Button'
import Icon from '../common/Icon'
import AtAGlanceCard from './AtAGlanceCard'
import AvailabilityBadge from './AvailabilityBadge'
import Portrait from './Portrait'

export default function Hero({ profile }) {
  return (
    <div className="grid gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:py-24">
      <div>
        {profile.availability && <AvailabilityBadge label={profile.availability} />}

        <p className="mb-4 flex items-center gap-3 text-sm font-medium text-accent">
          <span className="h-px w-6 bg-accent" />
          {profile.eyebrow}
        </p>

        <h1 className="text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
          {profile.heroHeading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-xl text-lg text-ink-muted">{profile.heroSummary}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/work" variant="solid" icon={<Icon name="arrowUpRight" className="h-4 w-4" />}>
            View selected work
          </Button>
          <Button href={profile.cvFile} variant="outline" icon={<Icon name="download" className="h-4 w-4" />}>
            Download CV
          </Button>
        </div>

        <div className="mt-4 flex gap-3">
          <Button href={profile.social.linkedin} variant="ghost" className="px-0">
            <Icon name="arrowUpRight" className="h-4 w-4" /> LinkedIn
          </Button>
          <Button href={profile.social.github} variant="ghost" className="px-0">
            <Icon name="arrowUpRight" className="h-4 w-4" /> GitHub
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <Portrait
          src="/Olatunji_Damilare_Emmanuel_Photo.png"
          initials={profile.initials}
          alt={profile.name}
        />
        <AtAGlanceCard items={profile.atAGlance} />
      </div>
    </div>
  )
}
