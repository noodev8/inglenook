import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { reviewsTagged } from '@/lib/data/reviews'
import { PageHero } from '@/components/ui/PageHero'
import { ReviewCard } from '@/components/ui/Reviews'
import { ArrowRight, Facebook, Phone } from '@/components/ui/Icons'
import { telHref } from '@/lib/format'

export const metadata: Metadata = {
  title: 'The Little Nook Buffets',
  description:
    'Fresh, homemade buffets delivered across Welshpool for birthdays, christenings, funerals, work events and get-togethers. Call Sharon on 07551 428162.',
}

const BUFFET_PHONE = '07551 428162'
const BUFFET_FACEBOOK = 'https://www.facebook.com/profile.php?id=61555788602413'

const OCCASIONS = ['Birthdays', 'Christenings', 'Funerals & wakes', 'Work events', 'Leaving dos', 'Get-togethers']

const GALLERY = [
  {
    src: '/images/cafe/buffet-afternoon-tea.jpg',
    alt: 'Afternoon tea box with scones, sandwiches, cupcakes and strawberries',
    label: 'Afternoon tea boxes',
    className: 'md:col-span-2 aspect-[3/2]',
  },
  {
    src: '/images/cafe/buffet-sandwiches.jpg',
    alt: 'Platter of freshly made sandwiches with a variety of fillings',
    label: 'Sandwich platters',
    className: 'aspect-[3/4] md:aspect-auto',
  },
  {
    src: '/images/cafe/buffet-savoury.jpg',
    alt: 'Savoury platter with scotch eggs, sausage rolls, pork pies and quiche',
    label: 'Savoury platters',
    className: 'aspect-[3/4]',
  },
  {
    src: '/images/cafe/buffet-crudites.jpg',
    alt: 'Fresh fruit and vegetable platter with breadsticks and dips',
    label: 'Fruit & veg platters',
    className: 'md:col-span-2 aspect-[3/2] md:aspect-auto',
  },
]

export default function BuffetsPage() {
  const tel = telHref(BUFFET_PHONE)
  const review = reviewsTagged('buffet')[0]

  return (
    <>
      <PageHero
        kicker="From the Inglenook family"
        title={
          <>
            The Little Nook <span className="flourish text-forest-700">Buffets.</span>
          </>
        }
        intro={
          <p>
            A buffet delivery service for every occasion. Whatever you&apos;re celebrating, or remembering, Sharon and the
            team will put together something special and bring it to your door.
          </p>
        }
        image={{
          src: '/images/cafe/buffet-savoury.jpg',
          alt: 'A Little Nook savoury platter with scotch eggs, sausage rolls, pork pie and quiche',
          position: 'center 35%',
        }}
      >
        <Link href="/menus#buffet" className="btn-primary">
          Menu &amp; prices <ArrowRight className="h-4 w-4" />
        </Link>
        <a href={BUFFET_FACEBOOK} target="_blank" rel="noopener noreferrer" className="btn-ghost text-forest-800">
          <Facebook className="h-4 w-4" /> Little Nook on Facebook
        </a>
      </PageHero>

      {/* Occasions */}
      <section className="bg-forest-800 py-8 text-cream-50">
        <ul className="container-x flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-lg font-semibold">
          {OCCASIONS.map((o) => (
            <li key={o} className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-yolk-400" aria-hidden />
              {o}
            </li>
          ))}
        </ul>
      </section>

      {/* Showcase */}
      <section className="bg-cream-50 py-20 sm:py-28">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="kicker text-forest-700">What we make</p>
              <h2 className="mt-4 text-5xl sm:text-6xl">
                Fresh, homemade <span className="flourish text-forest-700">&amp; delivered.</span>
              </h2>
            </div>
            <p className="text-lg text-ink-soft">
              Everything is freshly prepared and beautifully presented, ready to be delivered straight to your door.
              Choose from a range of platters and boxes to suit your event.
            </p>
          </div>

          <div className="mt-12 grid auto-rows-[minmax(240px,auto)] gap-4 md:grid-cols-3">
            {GALLERY.map((g) => (
              <figure key={g.src} className={`card group relative ${g.className}`}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-cream-50/90 px-4 py-2 text-sm font-semibold text-ink backdrop-blur">
                  {g.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Review + contact */}
      <section className="bg-cream-100 py-20 sm:py-24">
        <div className="container-x grid items-center gap-6 lg:grid-cols-2">
          {review && <ReviewCard review={review} />}
          <div className="flex flex-col justify-between gap-8 rounded-[var(--radius-card)] bg-forest-900 p-8 text-cream-50 sm:p-10">
            <div>
              <p className="kicker text-yolk-400">Get a quote</p>
              <h2 className="mt-4 text-4xl sm:text-5xl">Talk to Sharon.</h2>
              <p className="mt-4 text-lg text-cream-100/85">
                Sharon looks after all buffet enquiries. Give her a call to talk through your event, get a quote or
                place an order. You&apos;ll also find the latest platters and offers on Facebook.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={tel} className="btn-yolk text-lg">
                <Phone className="h-5 w-5" /> {BUFFET_PHONE}
              </a>
              <Link href="/menus#buffet" className="btn-ghost-light">
                Menu &amp; prices
              </Link>
              <a href={BUFFET_FACEBOOK} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                <Facebook className="h-4 w-4" /> Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
