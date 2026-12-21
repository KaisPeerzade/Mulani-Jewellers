import { useEffect } from 'react'

interface PageMetaProps {
  title: string
  description: string
  image?: string
  canonical?: string
}

export function PageMeta({ title, description, image, canonical }: PageMetaProps) {
  useEffect(() => {
    document.title = `${title} | Mulani Jewellers`
    const absoluteImage = image?.startsWith('http')
      ? image
      : `${window.location.origin}${image?.startsWith('/') ? image : `/${image || 'mulani-logo.png'}`}`
    const url = canonical || window.location.href
    const values: Record<string, string> = {
      'meta[name="description"]': description,
      'meta[property="og:title"]': `${title} | Mulani Jewellers`,
      'meta[property="og:description"]': description,
      'meta[property="og:image"]': absoluteImage,
      'meta[property="og:url"]': url,
    }
    Object.entries(values).forEach(([selector, content]) => {
      const element = document.querySelector<HTMLMetaElement>(selector)
      if (element) element.content = content
    })
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.rel = 'canonical'
      document.head.append(canonicalLink)
    }
    canonicalLink.href = url
  }, [title, description, image, canonical])
  return null
}
