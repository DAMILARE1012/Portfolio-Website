import {
  useGetExperienceQuery,
  useGetEducationQuery,
  useGetProfileQuery,
} from '../features/portfolio/portfolioApi'
import Section from '../components/common/Section'
import PageHeader from '../components/common/PageHeader'
import SectionHeading from '../components/common/SectionHeading'
import QueryState from '../components/common/QueryState'
import Button from '../components/common/Button'
import Icon from '../components/common/Icon'
import Seo from '../components/common/Seo'
import ExperienceEntry from '../components/experience/ExperienceEntry'
import EducationList from '../components/experience/EducationList'
import { seoPages } from '../data/seo'

export default function ExperiencePage() {
  const profileQuery = useGetProfileQuery()
  const experienceQuery = useGetExperienceQuery()
  const educationQuery = useGetEducationQuery()

  return (
    <Section>
      <Seo {...seoPages.experience} />
      <PageHeader title="Experience" description="A concise record of professional roles and education." />

      <div className="mt-12">
        <SectionHeading
          title="Professional experience"
          action={
            profileQuery.data && (
              <Button
                href={profileQuery.data.cvFile}
                variant="solid"
                icon={<Icon name="download" className="h-4 w-4" />}
              >
                Download CV
              </Button>
            )
          }
        />
        <div className="mt-6">
          <QueryState isLoading={experienceQuery.isLoading} isError={experienceQuery.isError}>
            {experienceQuery.data && (
              <div>
                {experienceQuery.data.map((item, index) => (
                  <ExperienceEntry key={item.id} index={index + 1} item={item} />
                ))}
              </div>
            )}
          </QueryState>
        </div>
      </div>

      <div className="mt-16">
        <SectionHeading title="Education" />
        <div className="mt-6">
          <QueryState isLoading={educationQuery.isLoading} isError={educationQuery.isError}>
            {educationQuery.data && <EducationList items={educationQuery.data} />}
          </QueryState>
        </div>
      </div>
    </Section>
  )
}
