import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site'

// Add new pages here so Google finds them.
const PAGES = ['/', '/menus', '/specials', '/visit', '/buffets', '/community', '/gallery']

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${siteUrl()}${path}` }))
}
