import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Instrument_Serif } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { Header, Footer } from '@/components/layout'
import { getVenueInfo, getOpeningHours } from '@/lib/services/venue'
import { orderedDays } from '@/lib/hours'
import { SITE_URL } from '@/lib/site'

const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  display: 'swap',
  axes: ['opsz', 'wdth'],
})

const instrument = Instrument_Serif({
  variable: '--font-instrument',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
})

const SITE_DESCRIPTION =
  'Family-friendly café on Union Street, Welshpool. All-day breakfasts, ciabattas, jacket potatoes, homemade cakes and great coffee at honest prices. Dogs and bikers welcome.'

export async function generateMetadata(): Promise<Metadata> {
  const venue = await getVenueInfo()
  const name = `${venue.name} Café`
  return {
    metadataBase: new URL(SITE_URL),
    // Each page names its own address as the main one
    alternates: { canonical: './' },
    // Proves to Google Search Console that the site is ours. Keep it: Google rechecks.
    verification: { google: '0rH52FpP5YtYBw2e6rLhC_pYH03Sfmj3wums7zaF_EQ' },
    title: { default: `${name} | Breakfast, coffee & cake in Welshpool`, template: `%s | ${name}, Welshpool` },
    description: SITE_DESCRIPTION,
    openGraph: {
      title: `${name}, Welshpool`,
      description: SITE_DESCRIPTION,
      type: 'website',
      locale: 'en_GB',
      images: [{ url: '/images/cafe/shopfront-day.jpg', width: 1920, height: 1080, alt: `${name} shopfront` }],
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#1e4a35',
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [venue, hours] = await Promise.all([getVenueInfo(), getOpeningHours()])

  // Structured data so search engines show the right hours and address.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: `${venue.name} Café`,
    description: SITE_DESCRIPTION,
    telephone: venue.contact.phone,
    image: '/images/cafe/shopfront-day.jpg',
    priceRange: '£',
    servesCuisine: ['British', 'Breakfast', 'Cafe'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: venue.address.line1,
      addressLocality: venue.address.town,
      postalCode: venue.address.postcode,
      addressCountry: 'GB',
    },
    openingHoursSpecification: orderedDays(hours)
      .filter((d) => !d.isClosed)
      .flatMap((d) =>
        (d.periods || []).map((p) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: d.day[0].toUpperCase() + d.day.slice(1),
          opens: p.open,
          closes: p.close,
        }))
      ),
    sameAs: [venue.social.facebook].filter(Boolean),
  }

  return (
    <html lang="en-GB" className={`${bricolage.variable} ${instrument.variable}`}>
      <body className="overflow-x-hidden">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-yolk-500 px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col">
          <Header phone={venue.contact.phone} />
          <main id="main" className="flex-grow">
            {children}
          </main>
          <Footer venue={venue} hours={hours} />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Counts visits: totals only, no cookies. See VISITS.md in the Venue Manager docs. */}
        <Script src="https://venuemanager.noodev8.com/api/visits/count.js" />
      </body>
    </html>
  )
}
