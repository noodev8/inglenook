import type { Metadata } from 'next'
import Image from 'next/image'
import { getOpeningHours, getVenueInfo } from '@/lib/services/venue'
import { reviewsTagged } from '@/lib/data/reviews'
import { groupedHours } from '@/lib/hours'
import { PageHero } from '@/components/ui/PageHero'
import { OpenStatus } from '@/components/ui/OpenStatus'
import { HoursList } from '@/components/ui/HoursList'
import { ReviewCard } from '@/components/ui/Reviews'
import { DIRECTIONS_URL, MapEmbed } from '@/components/ui/MapEmbed'
import { Bike, Facebook, Mail, Paw, Phone, Pin } from '@/components/ui/Icons'
import { telHref, fullStreet } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Find us & opening hours',
  description:
    'The Inglenook Café is on Union Street, Welshpool SY21 7PG. Opening hours, directions, phone number and everything you need to plan your visit.',
}

export default async function VisitPage() {
  const [venue, hours] = await Promise.all([getVenueInfo(), getOpeningHours()])
  const { address, contact, social } = venue
  const tel = telHref(contact.phone)
  const street = fullStreet(address.line1)
  const bikerReview = reviewsTagged('bikers')[0]
  const dogReview = reviewsTagged('dogs')[0]

  return (
    <>
      <PageHero
        kicker="Find us"
        title={
          <>
            Pop in <span className="flourish text-forest-700">and say hello.</span>
          </>
        }
        intro={
          <>
            <dl className="mb-5 space-y-1 text-xl text-ink">
              {groupedHours(hours).map((g) => (
                <div key={g.days} className="flex gap-4">
                  <dt className="w-28 font-semibold">{g.days}</dt>
                  <dd>{g.times}</dd>
                </div>
              ))}
            </dl>
            <p>
              You&apos;ll find us on {street} in the middle of {address.town}, just away from the bustle of the High
              Street, with seats inside and under cover outside.
            </p>
          </>
        }
        image={{
          src: '/images/cafe/shopfront-night.jpg',
          alt: 'The Inglenook Café lit up on a winter evening, with wooden benches under the covered terrace',
          position: '70% center',
        }}
      >
        <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <Pin className="h-4 w-4" /> Get directions
        </a>
        <OpenStatus hours={hours} />
      </PageHero>

      {/* Hours, contact, map */}
      <section className="bg-cream-50 py-16 sm:py-24">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          <div className="rounded-[2.25rem] bg-forest-800 p-8 text-cream-50 sm:p-10 lg:col-span-5">
            <h2 className="text-4xl">Opening hours</h2>
            <p className="mt-2 text-cream-100/70">Breakfast served all day, every day we&apos;re open.</p>
            <div className="mt-6">
              <HoursList hours={hours} tone="dark" />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2.25rem] bg-cream-200 p-7">
                <Pin className="h-7 w-7 text-forest-700" />
                <h2 className="mt-4 text-2xl">Address</h2>
                <address className="mt-2 not-italic leading-relaxed text-ink-soft">
                  {venue.name} Café
                  <br />
                  {street}
                  {address.line2 && (
                    <>
                      <br />
                      {address.line2}
                    </>
                  )}
                  <br />
                  {address.town} {address.postcode}
                </address>
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 !px-5 !py-3">
                  Get directions
                </a>
              </div>
              <div className="rounded-[2.25rem] bg-cream-200 p-7">
                <Phone className="h-7 w-7 text-forest-700" />
                <h2 className="mt-4 text-2xl">Get in touch</h2>
                <ul className="mt-2 space-y-2 text-ink-soft">
                  <li>
                    <a href={tel} className="text-lg font-semibold text-ink hover:text-forest-700">
                      {contact.phone}
                    </a>
                  </li>
                  {contact.email && (
                    <li>
                      <a href={`mailto:${contact.email}`} className="flex items-center gap-2 break-all hover:text-forest-700">
                        <Mail className="h-4 w-4 shrink-0" /> {contact.email}
                      </a>
                    </li>
                  )}
                  {social.facebook && (
                    <li>
                      <a
                        href={social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 hover:text-forest-700"
                      >
                        <Facebook className="h-4 w-4 shrink-0" /> Message us on Facebook
                      </a>
                    </li>
                  )}
                </ul>
                <p className="mt-4 text-sm text-ink-muted">Ring ahead for takeaway orders.</p>
              </div>
            </div>
            <MapEmbed className="min-h-[340px] flex-1" />
          </div>
        </div>
      </section>

      {/* Bikers & dogs */}
      <section className="grain relative overflow-hidden bg-forest-950 py-20 text-cream-50 sm:py-28">
        <Image src="/images/stock/valley-road.jpg" alt="" fill sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-forest-950/30" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-yolk-500 text-ink">
              <Bike className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-5xl sm:text-6xl">
              Bikers <span className="flourish text-yolk-400">welcome.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream-100/85">
              We&apos;re a stop on the Bike &amp; Brew Passport, and a handy first (or last) brew for anyone heading
              into Mid Wales or out to the coast. Pull in, grab a table outside and refuel with a proper breakfast.
            </p>
          </div>
          {bikerReview && <ReviewCard review={bikerReview} className="lg:ml-auto lg:max-w-md" />}
        </div>
      </section>

      <section className="bg-cream-100 py-20 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="card relative aspect-[3/2]">
            <Image
              src="/images/stock/dog-at-table.jpg"
              alt="A small terrier resting its chin on a café table"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-forest-800 text-cream-50">
              <Paw className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-5xl sm:text-6xl">
              Bring the <span className="flourish text-forest-700">dog.</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-ink-soft">
              Well-behaved dogs are welcome inside and out. Our four-legged regulars know they&apos;ll get a fuss made of
              them.
            </p>
            {dogReview && <ReviewCard review={dogReview} className="mt-8" />}
          </div>
        </div>
      </section>

      {/* Make a day of it */}
      <section className="bg-cream-50 py-20 sm:py-24">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-[2.25rem] text-cream-50">
            <Image
              src="/images/stock/powis-castle.jpg"
              alt="Powis Castle, the red sandstone castle above Welshpool, surrounded by trees"
              fill
              sizes="100vw"
              className="-z-10 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/90 via-forest-950/40 to-transparent" />
            <div className="flex min-h-[420px] flex-col justify-end p-8 sm:p-12">
              <p className="kicker text-yolk-400">Make a day of it</p>
              <h2 className="mt-4 max-w-2xl text-4xl sm:text-5xl">Breakfast first, then off to explore.</h2>
              <p className="mt-4 max-w-xl text-lg text-cream-100/85">
                Welshpool is a lovely base for a day out, with Powis Castle and its famous gardens just outside town and
                the Mid Wales hills all around. Fuel up with us before you set off.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
