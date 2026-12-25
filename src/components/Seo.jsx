import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { buildJsonLd, getPageSeo, SITE_NAME } from '../data/seo'
import { absoluteUrl, getSiteOrigin } from '../data/site'

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(attrs.tag || 'meta')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([key, value]) => {
    if (key !== 'tag') el.setAttribute(key, value)
  })
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = getPageSeo(pathname)
    const origin = getSiteOrigin()
    const url = absoluteUrl(page.path, origin)
    const image = absoluteUrl('/og-image.png', origin)

    document.title = page.title
    document.documentElement.lang = 'en'

    upsertMeta('meta[name="description"]', { name: 'description', content: page.description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: page.index ? 'index, follow' : 'noindex, follow' })
    const canonical = document.head.querySelector('link[rel="canonical"]')
    if (page.index === false) {
      canonical?.remove()
    } else {
      upsertMeta('link[rel="canonical"]', { tag: 'link', rel: 'canonical', href: url })
    }

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: page.title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: page.description })
    upsertMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: page.type === 'article' ? 'article' : 'website',
    })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
    upsertMeta('meta[property="og:image:width"]', { property: 'og:image:width', content: '1200' })
    upsertMeta('meta[property="og:image:height"]', { property: 'og:image:height', content: '630' })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME })

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: page.title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: page.description })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })

    let script = document.getElementById('seo-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'seo-jsonld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(buildJsonLd(page, origin))

    document.querySelectorAll('script[type="application/ld+json"]').forEach((node) => {
      if (node.id !== 'seo-jsonld') node.remove()
    })
  }, [pathname])

  return null
}
