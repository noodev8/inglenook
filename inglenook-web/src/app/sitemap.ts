import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Add new pages here so Google finds them.
const PAGES = ['/', '/menus', '/specials', '/visit', '/buffets', '/community', '/gallery']

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}` }))
}
