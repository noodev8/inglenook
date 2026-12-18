import type { Metadata } from 'next'
import Image from 'next/image'
import { getMenus, getVenueInfo } from '@/lib/services/venue'
import { reviewsTagged } from '@/lib/data/reviews'
import { PageHero } from '@/components/ui/PageHero'
import { ReviewCard } from '@/components/ui/Reviews'
import { ArrowRight, Facebook, Leaf, Phone } from '@/components/ui/Icons'
import { MenuSelection } from './MenuSelection'
import { telHref } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'All-day breakfasts, baps, ciabattas, burgers, wraps, omelettes, jacket potatoes, mains, kids’ meals and drinks at the Inglenook Café, Welshpool.',
}

/*
 * Quick overview of what's on the printed menu, so people (and search engines)
 * can see it at a glance. The menu pages themselves come from Venue Manager:
 * if the menu changes a lot, update this list too.
 */
const ON_THE_MENU = [
  { name: 'Breakfasts', note: 'Early Bird to the Mighty, all served with toast' },
  { name: 'Baps & sandwiches', note: 'bacon, sausage, egg & the Mighty Bap' },
  { name: 'Omelettes', note: 'three eggs, up to three fillings' },
  { name: 'Ciabattas & wraps', note: 'with side salad and tortillas or chips' },
  { name: 'Burgers', note: 'beef, chicken, lamb, veggie & the Triple Stack' },
  { name: 'Jacket potatoes', note: 'including chilli and chicken tikka' },
  { name: 'Mains', note: 'fish & chips, scampi, gammon and more' },
  { name: 'Toasties & light bites', note: 'build your own toastie' },
  { name: 'Kids’ meals', note: 'with a Fruit Shoot included' },
  { name: 'Drinks', note: 'coffees, teas, hot chocolate & milkshakes' },
]

export default async function MenusPage() {
  const [menus, venue] = await Promise.all([getMenus(), getVenueInfo()])
  const tel = telHref(venue.contact.phone)
  const veggie = reviewsTagged('veggie')[0]

  return (
    <>
      <PageHero
        kicker="The menu"
        title={
          <>
            Good food, <span className="flourish text-forest-700">honest prices.</span>
          </>
        }
        intro={
          <p>
            Everything is cooked fresh to order. Breakfasts, including veggie and Slimming World options, are served all
            day, so there&apos;s never a wrong time for a fry-up.
          </p>
        }
        image={{
          src: '/images/cafe/breakfast-menu.jpg',
          alt: 'A full breakfast on a wooden table next to a printed Inglenook menu',
        }}
      >
        <a href="#menu" className="btn-primary">
          Read the menu <ArrowRight className="h-4 w-4 rotate-90" />
        </a>
        <a href={tel} className="btn-ghost text-forest-800">
          <Phone className="h-4 w-4" /> Order a takeaway
        </a>
      </PageHero>

      {/* At a glance */}
      <section className="border-y border-ink/10 bg-cream-50 py-12">
        <div className="container-x">
          <h2 className="sr-only">On the menu</h2>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
            {ON_THE_MENU.map((item) => (
              <li key={item.name}>
                <p className="text-lg font-bold">{item.name}</p>
                <p className="text-sm text-ink-muted">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Menu pages from Venue Manager */}
      <section id="menu" className="scroll-mt-24 bg-cream-50 py-16 sm:py-24">
        <div className="container-x">
          <MenuSelection menus={menus} />
        </div>
      </section>

      {/* Specials */}
      <section className="grain relative overflow-hidden bg-forest-900 py-20 text-cream-50 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="kicker text-yolk-400">On the specials board</p>
            <h2 className="mt-4 text-5xl sm:text-6xl">
              Something a little <span className="flourish text-yolk-400">different.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream-100/85">
              Alongside the menu there are home-cooked specials every week, like this winter&apos;s turkey cob with
              cranberry and gravy, or pigs in blankets on a toasted flatbread. Keep an eye on our Facebook page for
              what&apos;s on today.
            </p>
            {venue.social.facebook && (
              <a
                href={venue.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-yolk mt-8"
              >
                <Facebook className="h-4 w-4" /> Today&apos;s specials on Facebook
              </a>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="card relative aspect-[3/4] -rotate-2">
              <Image
                src="/images/cafe/christmas-turkey-cob.jpg"
                alt="Turkey cobs with roast potatoes, cranberry sauce and a jug of gravy"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="card relative mt-10 aspect-[3/4] rotate-2">
              <Image
                src="/images/cafe/christmas-flatbread.jpg"
                alt="Pigs in blankets and cheese on a toasted flatbread with crispy potatoes and gravy"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover object-[center_45%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dietary */}
      <section className="bg-cream-100 py-20">
        <div className="container-x grid items-start gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-forest-800 text-cream-50">
              <Leaf className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-4xl sm:text-5xl">Allergies &amp; dietary needs</h2>
            <p className="mt-5 max-w-lg text-lg text-ink-soft">
              We&apos;re happy to help with gluten-free, dairy-free, vegetarian and vegan requests. Vegetarian dishes are
              clearly marked on the menu. If you have an allergy, please tell us when you order so we can look after
              you properly.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {['Vegetarian', 'Vegan', 'Gluten free', 'Dairy free', 'Slimming World'].map((d) => (
                <li key={d} className="rounded-full bg-cream-50 px-4 py-2 text-sm font-semibold ring-1 ring-ink/10">
                  {d}
                </li>
              ))}
            </ul>
          </div>
          {veggie && <ReviewCard review={veggie} />}
        </div>
      </section>
    </>
  )
}
