import {
  useGetProfileQuery,
  useGetSkillCategoriesQuery,
  useGetCertificationsQuery,
  useGetHonorsQuery,
} from '../features/portfolio/portfolioApi'
import Section from '../components/common/Section'
import PageHeader from '../components/common/PageHeader'
import SectionHeading from '../components/common/SectionHeading'
import QueryState from '../components/common/QueryState'
import Seo from '../components/common/Seo'
import AboutHighlights from '../components/about/AboutHighlights'
import SkillCategoryList from '../components/skills/SkillCategoryList'
import CertificationList from '../components/about/CertificationList'
import HonorList from '../components/about/HonorList'
import { seoPages } from '../data/seo'

export default function AboutPage() {
  const profileQuery = useGetProfileQuery()
  const skillsQuery = useGetSkillCategoriesQuery()
  const certsQuery = useGetCertificationsQuery()
  const honorsQuery = useGetHonorsQuery()

  return (
    <Section>
      <Seo {...seoPages.about} />
      <PageHeader title="About" description={profileQuery.data?.aboutIntro} />

      <div className="mt-12">
        <SectionHeading title="How I work" description="From first prototype to a monitored production system." />
        <div className="mt-6">
          <AboutHighlights />
        </div>
      </div>

      <div className="mt-16">
        <SectionHeading title="Technical skills" description="Grouped by area, as they show up in day-to-day work." />
        <div className="mt-6">
          <QueryState isLoading={skillsQuery.isLoading} isError={skillsQuery.isError}>
            {skillsQuery.data && <SkillCategoryList categories={skillsQuery.data} />}
          </QueryState>
        </div>
      </div>

      <div className="mt-16 grid gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading title="Certifications" />
          <div className="mt-6">
            <QueryState isLoading={certsQuery.isLoading} isError={certsQuery.isError}>
              {certsQuery.data && <CertificationList certifications={certsQuery.data} />}
            </QueryState>
          </div>
        </div>

        <div>
          <SectionHeading title="Honors & recognition" />
          <div className="mt-6">
            <QueryState isLoading={honorsQuery.isLoading} isError={honorsQuery.isError}>
              {honorsQuery.data && <HonorList honors={honorsQuery.data} />}
            </QueryState>
          </div>
        </div>
      </div>
    </Section>
  )
}
