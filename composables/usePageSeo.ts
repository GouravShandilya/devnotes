import {
  absoluteUrl,
  DEFAULT_OG_IMAGE,
  fullTitle,
  OG_HEIGHT,
  OG_WIDTH,
  SITE_NAME,
  type PageMeta,
} from '~/utils/seo'

interface SeoLinks {
  prev?: string
  next?: string
}

/** One call per page: title, description, canonical, Open Graph, Twitter card and optional prev/next. */
export function usePageSeo(meta: PageMeta, links: SeoLinks = {}) {
  const origin = useSiteConfig().url
  const url = absoluteUrl(origin, meta.path)
  const title = fullTitle(meta.title)
  const image = absoluteUrl(origin, meta.image ?? DEFAULT_OG_IMAGE)

  useSeoMeta({
    title,
    description: meta.description,
    ogTitle: title,
    ogDescription: meta.description,
    ogType: meta.type ?? 'website',
    ogUrl: url,
    ogSiteName: SITE_NAME,
    ogImage: image,
    ogImageWidth: OG_WIDTH,
    ogImageHeight: OG_HEIGHT,
    ogImageAlt: title,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: meta.description,
    twitterImage: image,
    twitterImageAlt: title,
    articlePublishedTime: meta.publishedTime,
    articleModifiedTime: meta.modifiedTime,
    robots: meta.noindex ? 'noindex, follow' : undefined,
  })

  useHead({
    link: [
      { rel: 'canonical', href: url },
      ...(links.prev ? [{ rel: 'prev', href: absoluteUrl(origin, links.prev) }] : []),
      ...(links.next ? [{ rel: 'next', href: absoluteUrl(origin, links.next) }] : []),
    ],
  })
}
