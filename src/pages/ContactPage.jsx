import { useGetProfileQuery } from '../features/portfolio/portfolioApi'
import Section from '../components/common/Section'
import PageHeader from '../components/common/PageHeader'
import SectionHeading from '../components/common/SectionHeading'
import QueryState from '../components/common/QueryState'
import Seo from '../components/common/Seo'
import ContactLinks from '../components/contact/ContactLinks'
import ContactForm from '../components/contact/ContactForm'
import { seoPages } from '../data/seo'

export default function ContactPage() {
  const { data: profile, isLoading, isError } = useGetProfileQuery()

  return (
    <Section>
      <Seo {...seoPages.contact} />
      <PageHeader
        title="Contact"
        description="You can reach me directly or send a message using the form below."
      />

      <div className="mt-10 border-t border-line pt-8">
        <QueryState isLoading={isLoading} isError={isError}>
          {profile && <ContactLinks profile={profile} />}
        </QueryState>
      </div>

      <div className="mt-16">
        <SectionHeading title="Send a message" />
        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
    </Section>
  )
}
