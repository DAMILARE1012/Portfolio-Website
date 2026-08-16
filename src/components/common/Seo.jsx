import { useEffect } from 'react'
import { siteMeta } from '../../data/seo'

function setMetaByName(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setMetaByProperty(property, content) {
  let tag = document.querySelector(`meta[property="${property}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('property', property)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setCanonical(href) {
  let tag = document.querySelector('link[rel="canonical"]')
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', 'canonical')
    document.head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

/**
 * Applies per-page title/description/canonical at runtime. Google's crawler
 * executes JS and picks these up, but link-preview bots (LinkedIn, Slack, X)
 * do not — they only ever see the static tags in index.html.
 */
export default function Seo({ title, description, path, noIndex = false }) {
  useEffect(() => {
    const url = `${siteMeta.siteUrl}${path === '/' ? '/' : path}`

    document.title = title
    setMetaByName('description', description)
    setMetaByName('robots', noIndex ? 'noindex, nofollow' : 'index, follow')
    setCanonical(url)

    setMetaByProperty('og:title', title)
    setMetaByProperty('og:description', description)
    setMetaByProperty('og:url', url)
    setMetaByName('twitter:title', title)
    setMetaByName('twitter:description', description)
  }, [title, description, path, noIndex])

  return null
}
