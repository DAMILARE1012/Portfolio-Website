import {
  useGetProfileQuery,
  useGetExperienceQuery,
  useGetProjectsQuery,
  useGetSkillPillarsQuery,
  useGetCertificationsQuery,
} from '../features/portfolio/portfolioApi'
import Section from '../components/common/Section'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import Icon from '../components/common/Icon'
import QueryState from '../components/common/QueryState'
import Seo from '../components/common/Seo'
import Hero from '../components/hero/Hero'
import ExperiencePreviewList from '../components/experience/ExperiencePreviewList'
import ProjectPreviewCard from '../components/work/ProjectPreviewCard'
import SkillPillarGrid from '../components/skills/SkillPillarGrid'
import CertificationLogoStrip from '../components/about/CertificationLogoStrip'
import { seoPages } from '../data/seo'

export default function HomePage() {
  const profileQuery = useGetProfileQuery()
  const experienceQuery = useGetExperienceQuery()
  const projectsQuery = useGetProjectsQuery()
  const pillarsQuery = useGetSkillPillarsQuery()
  const certsQuery = useGetCertificationsQuery()

  return (
    <>
      <Seo {...seoPages.home} />
      <QueryState isLoading={profileQuery.isLoading} isError={profileQuery.isError}>
        {profileQuery.data && (
          <Section padY="py-0">
            <Hero profile={profileQuery.data} />
          </Section>
        )}

        <Section padY="py-10 sm:py-12">
          <QueryState isLoading={certsQuery.isLoading} isError={certsQuery.isError}>
            {certsQuery.data && (
              <>
                <p className="mb-8 text-center text-xs font-semibold uppercase tracking-wide text-ink-faint">
                  Certified by
                </p>
                <CertificationLogoStrip certifications={certsQuery.data} />
              </>
            )}
          </QueryState>
        </Section>

        {profileQuery.data && (
          <Section surface>
            <div className="border-l-2 border-accent pl-5">
              <h2 className="text-xl font-semibold text-ink">{profileQuery.data.workingNow.heading}</h2>
              <p className="mt-2 max-w-2xl text-ink-muted">{profileQuery.data.workingNow.body}</p>
            </div>
          </Section>
        )}

        <Section>
          <SectionHeading
            title="Professional experience"
            description="Roles across MLOps, generative AI, and production ML systems."
            action={
              <Button to="/experience" variant="ghost" icon={<Icon name="arrowUpRight" className="h-4 w-4" />}>
                View full experience
              </Button>
            }
          />
          <div className="mt-8">
            <QueryState isLoading={experienceQuery.isLoading} isError={experienceQuery.isError}>
              {experienceQuery.data && <ExperiencePreviewList items={experienceQuery.data.slice(0, 4)} />}
            </QueryState>
          </div>
        </Section>

        <Section surface>
          <SectionHeading
            title="Selected work"
            description="Production systems spanning generative AI, MLOps pipelines, and fraud detection."
            action={
              <Button to="/work" variant="ghost" icon={<Icon name="arrowUpRight" className="h-4 w-4" />}>
                View all work
              </Button>
            }
          />
          <div className="mt-8">
            <QueryState isLoading={projectsQuery.isLoading} isError={projectsQuery.isError}>
              {projectsQuery.data && (
                <div>
                  {projectsQuery.data.map((project, index) => (
                    <ProjectPreviewCard key={project.id} index={index + 1} project={project} />
                  ))}
                </div>
              )}
            </QueryState>
          </div>
        </Section>

        <Section>
          <SectionHeading
            title="What I bring to a team"
            description="My work covers the model, the way it behaves in production, and the systems it connects to."
          />
          <div className="mt-10">
            <QueryState isLoading={pillarsQuery.isLoading} isError={pillarsQuery.isError}>
              {pillarsQuery.data && <SkillPillarGrid pillars={pillarsQuery.data} />}
            </QueryState>
          </div>
        </Section>

        <Section surface>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Icon name="badgeCheck" className="h-8 w-8 text-accent" />
              <div>
                <h2 className="font-display text-xl font-semibold text-ink">
                  M.Sc. Engineering AI, Carnegie Mellon University
                </h2>
                <p className="mt-1 max-w-xl text-ink-muted">
                  {certsQuery.data?.length ?? ''} certifications across AWS and NVIDIA infrastructure, plus
                  recognition from Black in AI and Deep Learning Indaba.
                </p>
              </div>
            </div>
            <Button to="/about" variant="outline">
              View education & certifications
            </Button>
          </div>
        </Section>
      </QueryState>
    </>
  )
}
