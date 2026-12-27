import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getMenus, getVenueInfo } from '@/lib/services/venue'
import { ArrowRight, Phone } from '@/components/ui/Icons'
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

  return (
    <>
      {/* The menus come first: title, then straight into the pages from Venue Manager */}
      <section className="bg-cream-50 pb-16 pt-8 sm:pb-24 sm:pt-12">
        <div className="container-x">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h1 className="text-3xl sm:text-4xl">
              Our <span className="flourish text-forest-700">menu{menus.length > 1 && 's'}</span>
            </h1>
            <a href={tel} className="inline-flex items-center gap-2 font-semibold text-forest-800 underline-offset-4 hover:underline">
              <Phone className="h-4 w-4" /> Order a takeaway: {venue.contact.phone}
            </a>
          </div>
          <MenuSelection menus={menus} />
        </div>
      </section>

      {/* At a glance */}
      <section className="border-t border-ink/10 bg-cream-100 py-14 sm:py-16">
        <div className="container-x">
          <h2 className="text-3xl sm:text-4xl">At a glance</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            Everything is cooked fresh to order, and breakfasts are served all day.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
            {ON_THE_MENU.map((item) => (
              <li key={item.name}>
                <p className="text-lg font-bold">{item.name}</p>
                <p className="text-sm text-ink-muted">{item.note}</p>
              </li>
            ))}
          </ul>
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
              Alongside the menu there are home-cooked specials, like this winter&apos;s turkey cob with
              cranberry and gravy, or pigs in blankets on a toasted flatbread.
            </p>
            <Link href="/specials" className="btn-yolk mt-8">
              See the specials <ArrowRight className="h-4 w-4" />
            </Link>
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

    </>
  )
}
