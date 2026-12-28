// The site's public address, used for the sitemap, main page addresses and social previews.
// Set SITE_URL in Vercel once the café's own domain is connected, matching the address
// the others redirect to (with or without www). Until then it is the Vercel address.
export function siteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '')
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return 'http://localhost:3000'
}
