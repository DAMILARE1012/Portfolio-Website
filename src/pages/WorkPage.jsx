import { useGetProjectsQuery } from '../features/portfolio/portfolioApi'
import Section from '../components/common/Section'
import PageHeader from '../components/common/PageHeader'
import QueryState from '../components/common/QueryState'
import Seo from '../components/common/Seo'
import ProjectCard from '../components/work/ProjectCard'
import { seoPages } from '../data/seo'

export default function WorkPage() {
  const { data: projects, isLoading, isError } = useGetProjectsQuery()

  return (
    <Section>
      <Seo {...seoPages.work} />
      <PageHeader
        title="Selected work"
        description="Production systems I've designed and shipped end-to-end, spanning generative AI, MLOps pipelines, and fraud detection."
      />
      <div className="mt-10">
        <QueryState isLoading={isLoading} isError={isError}>
          {projects && (
            <div>
              {projects.map((project, index) => (
                <ProjectCard key={project.id} index={index + 1} project={project} />
              ))}
            </div>
          )}
        </QueryState>
      </div>
    </Section>
  )
}
