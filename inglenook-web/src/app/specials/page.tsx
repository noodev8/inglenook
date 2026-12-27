import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getSpecials, getVenueInfo } from '@/lib/services/venue'
import type { Special } from '@/types'
import { ArrowRight, Facebook } from '@/components/ui/Icons'

export const metadata: Metadata = {
  title: 'Specials',
  description: 'What’s on the specials board at the Inglenook Café on Union Street, Welshpool.',
}

export default async function SpecialsPage() {
  const [specials, venue] = await Promise.all([getSpecials(), getVenueInfo()])

  return (
    <>
      <section className="bg-cream-100 pb-10 pt-10 sm:pb-14 sm:pt-14">
        <div className="container-x">
          <p className="kicker text-forest-700">On the board</p>
          <h1 className="mt-4 text-[2.75rem] sm:text-6xl lg:text-7xl">
            Our <span className="flourish text-forest-700">specials.</span>
          </h1>
        </div>
      </section>

      <section className="bg-cream-50 py-12 sm:py-16">
        <div className="container-x">
          {specials.length > 0 ? (
            <ul className="space-y-14 sm:space-y-20">
              {specials.map((special, i) => (
                <li key={special.id}>
                  <SpecialCard special={special} first={i === 0} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="card relative aspect-[4/3]">
                <Image
                  src="/images/cafe/christmas-turkey-cob.jpg"
                  alt="Turkey cobs with roast potatoes, cranberry sauce and a jug of gravy"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl">Ask us what&apos;s on the board</h2>
                <p className="mt-4 max-w-lg text-lg text-ink-soft">
                  There&apos;s nothing listed here just now. Pop in, give us a ring on {venue.contact.phone} or have a
                  look at our Facebook page for the latest.
                </p>
              </div>
            </div>
          )}

          <div className="mt-14 flex flex-wrap gap-3 border-t border-ink/10 pt-8">
            <Link href="/menus" className="btn-primary">
              See the full menu <ArrowRight className="h-4 w-4" />
            </Link>
            {venue.social.facebook && (
              <a href={venue.social.facebook} target="_blank" rel="noopener noreferrer" className="btn-ghost text-forest-800">
                <Facebook className="h-4 w-4" /> Follow us on Facebook
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function SpecialCard({ special, first }: { special: Special; first: boolean }) {
  const [main, ...others] = special.images.slice(0, 3)

  return (
    <article className={`grid items-center gap-6 lg:gap-12 ${main ? 'lg:grid-cols-2' : ''}`}>
      {main && (
        <div className="grid grid-cols-2 gap-3">
          <Photo src={main.imageUrl} alt={special.title} className="col-span-2 aspect-[4/3]" priority={first} />
          {others.map((img, i) => (
            <Photo
              key={img.id}
              src={img.imageUrl}
              alt={`${special.title}, photo ${i + 2}`}
              className={others.length === 1 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}
            />
          ))}
        </div>
      )}
      <div>
        <h2 className="text-4xl sm:text-5xl">{special.title}</h2>
        {special.availability && (
          <p className="mt-4 inline-block rounded-full bg-yolk-400/30 px-4 py-1.5 font-semibold">{special.availability}</p>
        )}
        {special.description && (
          <p className="mt-4 max-w-xl whitespace-pre-line text-lg leading-relaxed text-ink-soft">{special.description}</p>
        )}
      </div>
    </article>
  )
}

function Photo({ src, alt, className, priority }: { src: string; alt: string; className: string; priority?: boolean }) {
  return (
    <div className={`card relative bg-cream-200 ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
  )
}
