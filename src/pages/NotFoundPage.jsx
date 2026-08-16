import Button from '../components/common/Button'
import Section from '../components/common/Section'
import Seo from '../components/common/Seo'
import { siteMeta } from '../data/seo'

export default function NotFoundPage() {
  return (
    <Section className="text-center">
      <Seo
        title={`Page not found | ${siteMeta.siteName}`}
        description="The page you're looking for doesn't exist."
        path="/404"
        noIndex
      />
      <h1 className="font-display text-4xl font-bold text-ink">Page not found</h1>
      <p className="mt-3 text-ink-muted">The page you're looking for doesn't exist.</p>
      <div className="mt-6 flex justify-center">
        <Button to="/">Back home</Button>
      </div>
    </Section>
  )
}
