import type { Metadata } from 'next'
import { GalleryGrid } from '@/components/gallery'
import { getGalleryImages, getVenueInfo } from '@/lib/services/venue'
import { Facebook } from '@/components/ui/Icons'
import { LeafSprig } from '@/components/ui/Decor'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos of the Inglenook Café in Welshpool: the food, the café and the people.',
}

export default async function GalleryPage() {
  const [venue, gallery] = await Promise.all([getVenueInfo(), getGalleryImages()])

  return (
    <>
      <section className="grain relative overflow-hidden bg-cream-100">
        <LeafSprig className="pointer-events-none absolute -right-8 -top-6 h-80 w-44 rotate-12 text-forest-800/[0.07]" />
        <div className="container-x flex flex-col justify-between gap-8 py-14 sm:py-20 lg:flex-row lg:items-end">
          <div>
            <p className="kicker text-forest-700">Gallery</p>
            <h1 className="mt-5 text-[2.9rem] motion-safe:animate-rise sm:text-7xl">
              Have a <span className="flourish text-forest-700">look around.</span>
            </h1>
          </div>
          <p className="max-w-md text-lg text-ink-soft">
            The food, the café and the people who make it. For today&apos;s specials and the latest news, follow us on
            Facebook.
            {venue.social.facebook && (
              <a
                href={venue.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-fit items-center gap-2 font-semibold text-forest-700 underline-offset-4 hover:underline"
              >
                <Facebook className="h-5 w-5" /> Inglenook on Facebook
              </a>
            )}
          </p>
        </div>
      </section>

      <section className="bg-cream-50 py-12 sm:py-16">
        <div className="container-x">
          <GalleryGrid images={gallery.images} />
        </div>
      </section>
    </>
  )
}
