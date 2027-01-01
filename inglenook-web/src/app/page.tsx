import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getMenus, getOpeningHours, getVenueInfo } from '@/lib/services/venue'
import { groupedHours, isOpenSevenDays } from '@/lib/hours'
import { reviews } from '@/lib/data/reviews'
import { OpenStatus } from '@/components/ui/OpenStatus'
import { HoursList } from '@/components/ui/HoursList'
import { RatingsRow } from '@/components/ui/Reviews'
import { ReviewRow } from '@/components/ui/ReviewRow'
import { LeafSprig, Marquee } from '@/components/ui/Decor'
import { Sticker } from '@/components/ui/Sticker'
import { DIRECTIONS_URL, MapEmbed } from '@/components/ui/MapEmbed'
import { ArrowRight, Bag, Bike, Clock, Cup, Gift, Heart, Paw, Phone, Pin, Sun } from '@/components/ui/Icons'
import { telHref, fullStreet } from '@/lib/format'

// Set here because Vercel calls this page /index when it refreshes it, which the
// layout's './' would pass on to Google as the main address.
export const metadata: Metadata = { alternates: { canonical: '/' } }

export default async function HomePage() {
  const [venue, hours, menus] = await Promise.all([getVenueInfo(), getOpeningHours(), getMenus()])
  const tel = telHref(venue.contact.phone)
  const sevenDays = isOpenSevenDays(hours)
  // Takeaway prices differ, so the takeaway tile goes straight to that menu when there is one.
  const takeaway = menus.find((m) => /take[\s-]?(away|out)/i.test(m.name))

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="grain relative overflow-hidden bg-cream-100">
        <LeafSprig className="pointer-events-none absolute -left-12 top-24 hidden h-[420px] w-56 text-forest-800/[0.07] lg:block" />
        <div className="container-x grid items-center gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24">
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="motion-safe:animate-rise">
              <OpenStatus hours={hours} />
            </div>
            <h1 className="mt-6 text-[3.1rem] motion-safe:animate-rise sm:text-7xl xl:text-[5.4rem]" style={{ animationDelay: '80ms' }}>
              Proper breakfasts, good coffee &amp; a{' '}
              <span className="flourish text-forest-700">warm welcome.</span>
            </h1>
            <p
              className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft motion-safe:animate-rise sm:text-xl"
              style={{ animationDelay: '160ms' }}
            >
              A family-friendly café on {fullStreet(venue.address.line1)} in the heart of{' '}
              {venue.address.town}. Freshly cooked food, homemade cakes and honest prices
              {sevenDays ? ', seven days a week' : ''}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 motion-safe:animate-rise" style={{ animationDelay: '240ms' }}>
              <Link href="/menus" className="btn-primary">
                See the menu <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/visit" className="btn-ghost text-forest-800">
                <Pin className="h-4 w-4" /> Find us
              </Link>
            </div>
            <ul
              className="mt-8 space-y-2 font-medium motion-safe:animate-rise"
              style={{ animationDelay: '280ms' }}
            >
              <li>
                <Link href="/visit" className="inline-flex gap-2.5 hover:text-forest-700">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" />
                  <span className="flex flex-wrap gap-x-4">
                    {groupedHours(hours).map((g) => (
                      <span key={g.days}>
                        {g.days} <span className="text-ink-soft">{g.times}</span>
                      </span>
                    ))}
                  </span>
                </Link>
              </li>
              <li>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex gap-2.5 hover:text-forest-700"
                >
                  <Pin className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" />
                  <span>
                    {fullStreet(venue.address.line1)}, {venue.address.town} {venue.address.postcode}
                  </span>
                </a>
              </li>
            </ul>
            <div className="mt-8 motion-safe:animate-rise" style={{ animationDelay: '320ms' }}>
              <RatingsRow />
            </div>
          </div>

          {/* Photo collage */}
          <div className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
            <Link href="/menus" aria-label="See the menu" className="card relative ml-auto block aspect-[4/5] w-[86%] -rotate-[1.5deg] shadow-[0_40px_80px_-40px_rgba(13,31,22,0.7)] sm:aspect-[5/5]">
              <Image
                src="/images/cafe/shopfront-day.jpg"
                alt="The Inglenook Café shopfront on Union Street with its covered seating area in the sunshine"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-[30%_center] contrast-[1.08] saturate-[1.12]"
              />
            </Link>
            <Link href="/menus" aria-label="See the menu" className="card absolute -bottom-8 left-0 aspect-[4/3] w-[52%] rotate-[3deg] border-[6px] border-cream-50 shadow-2xl">
              <Image
                src="/images/cafe/black-pudding.webp"
                alt="A full cooked breakfast with black pudding, bacon, sausages, eggs, beans, mushrooms, tomatoes, hash browns and toast"
                fill
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="object-cover object-[center_65%]"
              />
            </Link>
            <Sticker
              text="Dogs welcome ✦ Bikers welcome ✦ "
              className="absolute -top-6 left-[6%] h-32 w-32 sm:h-36 sm:w-36"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Marquee */}
      <Marquee
        className="bg-forest-800 py-5 text-2xl font-bold tracking-tight text-cream-50 sm:text-3xl"
        items={[
          'All-day breakfasts',
          'Omelettes',
          'Homemade cakes',
          'Ciabattas',
          'Jacket potatoes',
          'Specials',
          'Takeaway',
          'Dogs welcome',
          'Bikers welcome',
        ]}
      />

      {/* ------------------------------------------------------------ Food bento */}
      <section className="bg-cream-50 py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="kicker text-forest-700">What&apos;s cooking</p>
              <h2 className="mt-4 max-w-2xl text-5xl sm:text-6xl">
                Hearty, homemade <span className="flourish text-forest-700">&amp; never fussy.</span>
              </h2>
            </div>
            <p className="max-w-md text-lg text-ink-soft">
              Breakfasts, including a veggie option, are served all day. Check out the specials board, and you
              really have to try the omelettes.
            </p>
          </div>

          <div className="mt-12 grid auto-rows-[minmax(220px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            <BentoTile
              href="/menus"
              className="sm:col-span-2 lg:col-span-7 lg:row-span-2"
              image="/images/cafe/breakfast.jpg"
              alt="A full breakfast with bacon, sausages, egg, hash browns, beans, mushrooms and toast"
              position="center 70%"
              title="All-day breakfasts"
              text="From an Early Bird to the Mighty Breakfast, with veggie and Slimming World options too. Served all day."
              big
            />
            <BentoTile
              href="/menus"
              className="lg:col-span-5"
              image="/images/cafe/coffee.jpg"
              alt="A frothy coffee in a stoneware cup on a leaf-print tablecloth"
              title="Coffee & cake"
              text="Proper coffee, teas, milkshakes and homemade bakes."
            />
            <BentoTile
              href="/specials"
              className="lg:col-span-5"
              image="/images/cafe/christmas-turkey-cob.jpg"
              alt="Festive turkey cobs with roast potatoes, cranberry sauce and gravy"
              position="center 40%"
              title="Specials"
              text="Home-cooked dinners on the board, like our festive turkey cob."
            />
            <BentoTile
              href={takeaway ? `/menus#${takeaway.slug}` : '/menus'}
              className="lg:col-span-4"
              image="/images/cafe/iced-drinks.jpg"
              alt="An iced matcha and a caramel iced coffee on an outdoor table in front of the café"
              position="center 70%"
              title="Takeaway too"
              text="Grab a brew, a bap or a full meal to go."
              icon={<Bag className="h-5 w-5" />}
            />
            <BentoTile
              className="lg:col-span-4"
              image="/images/stock/dog-at-table.jpg"
              alt="A small terrier resting its chin on a café table"
              position="center 30%"
              title="Dogs welcome"
              text="Inside and out. Our four-legged regulars always get a fuss made of them."
              icon={<Paw className="h-5 w-5" />}
            />
            <Link
              href="/menus"
              className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-yolk-500 p-7 text-ink lg:col-span-4"
            >
              <Cup className="h-10 w-10" />
              <div>
                <p className="text-3xl font-bold tracking-tight">See the full menu</p>
                <p className="mt-2 text-ink/75">Breakfasts, burgers, omelettes, kids&apos; meals and more.</p>
              </div>
              <span className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-ink text-cream-50 transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Story */}
      <section className="grain relative overflow-hidden bg-forest-900 py-20 text-cream-50 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="card relative aspect-[4/3] shadow-2xl">
              <Image
                src="/images/cafe/interior.jpg"
                alt="Window seats looking out over Union Street towards Welshpool's clock tower"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="card absolute -bottom-10 -right-2 hidden aspect-[3/4] w-40 rotate-[4deg] border-[6px] border-forest-900 shadow-2xl sm:block lg:-right-8 lg:w-48">
              <Image
                src="/images/cafe/team.jpg"
                alt="The Inglenook team pulling faces for a selfie in the kitchen"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <p className="kicker text-yolk-400">Your local on Union Street</p>
            <h2 className="mt-4 text-5xl sm:text-6xl">
              Cosy inside, <span className="flourish text-yolk-400">sunny outside.</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-cream-100/85">
              <p>
                Pull up a stool by the window and watch Welshpool go by, settle in under the stained glass, or grab a
                table in our covered outdoor seating area if you&apos;re one of our hardier guests.
              </p>
              <p>
                Locals, families, walkers, workers in hi-vis and bikers on the way to the coast all end up here, and
                our team will look after every one of them.
              </p>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-3 text-[0.95rem] sm:grid-cols-3">
              {[
                { icon: <Sun className="h-5 w-5" />, label: 'Covered outdoor seating' },
                { icon: <Paw className="h-5 w-5" />, label: 'Dog friendly' },
                { icon: <Bike className="h-5 w-5" />, label: 'Bike & Brew Passport stop' },
                { icon: <Bag className="h-5 w-5" />, label: 'Takeaway' },
                { icon: <Heart className="h-5 w-5" />, label: 'Highchairs & baby changing' },
                { icon: <Cup className="h-5 w-5" />, label: 'Table service' },
              ].map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 rounded-2xl bg-cream-50/[0.07] px-3.5 py-3">
                  <span className="text-yolk-400">{f.icon}</span>
                  {f.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Reviews */}
      <section className="overflow-hidden bg-cream-100 py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="kicker text-forest-700">Kind words</p>
              <h2 className="mt-4 max-w-2xl text-5xl sm:text-6xl">
                Don&apos;t just take <span className="flourish text-forest-700">our word for it.</span>
              </h2>
            </div>
            <div className="lg:shrink-0">
              <RatingsRow />
            </div>
          </div>
        </div>
        <div className="mt-12">
          <ReviewRow items={reviews} />
        </div>
      </section>

      {/* ------------------------------------------------------------ Community */}
      <section className="relative overflow-hidden bg-forest-950 py-20 text-cream-50 sm:py-28">
        <Image
          src="/images/stock/fairy-lights.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/90 to-forest-950/40" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="kicker text-yolk-400">December 2026 – February 2027</p>
            <h2 className="mt-4 text-5xl sm:text-6xl">
              The Welshpool <span className="flourish text-yolk-400">Foodbank.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/85">
              This winter Corey and the Inglenook team are running the Welshpool Foodbank, backed by businesses all
              round the town and our local councillors. Anyone who needs a hand can come along and take what they need
              for themselves and their children.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream-100/85">
              Donations of food and toys can be dropped off at the foodbank or right here at the café.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/community#foodbank" className="btn-yolk">
                How to help <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/community" className="btn-ghost-light">
                Our community work
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="card relative aspect-[3/4] -rotate-2">
              <Image
                src="/images/community/foodbank-shelves-2.jpg"
                alt="Foodbank shelves stocked with long-life milk, soups, tins and jars"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-10 space-y-4">
              <div className="card relative aspect-[4/3] rotate-2">
                <Image
                  src="/images/community/fire-crew-christmas.jpg"
                  alt="Christmas meals and presents being handed over to the local fire crew"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <ul className="space-y-2 text-sm text-cream-100/85">
                <li className="flex gap-2">
                  <Gift className="h-5 w-5 shrink-0 text-yolk-400" /> Free Christmas dinners
                </li>
                <li className="flex gap-2">
                  <Heart className="h-5 w-5 shrink-0 text-yolk-400" /> Christmas Day meals for the air ambulance crew
                </li>
                <li className="flex gap-2">
                  <Sun className="h-5 w-5 shrink-0 text-yolk-400" /> Kids eat free in the summer holidays
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Buffets */}
      <section className="bg-cream-50 py-20 sm:py-28">
        <div className="container-x">
          <div className="grid items-center gap-10 overflow-hidden rounded-[2.25rem] bg-cream-200 lg:grid-cols-2">
            <div className="relative aspect-[3/2] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <Image
                src="/images/cafe/buffet-afternoon-tea.jpg"
                alt="A Little Nook afternoon tea box with sandwiches, scones, cakes and strawberries"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 sm:p-12 lg:pl-2">
              <p className="kicker text-forest-700">From the Inglenook family</p>
              <h2 className="mt-4 text-4xl sm:text-5xl">
                The Little Nook <span className="flourish text-forest-700">Buffets.</span>
              </h2>
              <p className="mt-5 max-w-md text-lg text-ink-soft">
                Birthdays, christenings, funerals, work dos or just a get-together. Sharon and the team put together
                fresh, homemade platters and boxes and deliver them to your door.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/buffets" className="btn-primary">
                  Plan a buffet <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/menus#buffet" className="btn-ghost text-forest-800">
                  Menu &amp; prices
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Visit */}
      <section className="bg-cream-50 pb-24">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          <div className="rounded-[2.25rem] bg-forest-800 p-8 text-cream-50 sm:p-10 lg:col-span-5">
            <p className="kicker text-yolk-400">Come and see us</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">Opening hours</h2>
            <div className="mt-4">
              <OpenStatus hours={hours} tone="dark" />
            </div>
            <div className="mt-6">
              <HoursList hours={hours} tone="dark" />
            </div>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-7">
            <MapEmbed className="min-h-[320px] flex-1" />
            <div className="flex flex-col justify-between gap-5 rounded-[2.25rem] bg-cream-200 p-7 sm:flex-row sm:items-center">
              <address className="not-italic">
                <p className="text-xl font-bold">
                  {venue.name} Café
                </p>
                <p className="text-ink-soft">
                  {fullStreet(venue.address.line1)}, {venue.address.town} {venue.address.postcode}
                </p>
              </address>
              <div className="flex flex-wrap gap-3">
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Pin className="h-4 w-4" /> Directions
                </a>
                <a href={tel} className="btn-ghost text-forest-800">
                  <Phone className="h-4 w-4" /> Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/** Photo tile. With an href the whole tile is a link and shows an arrow; without one it's just a picture. */
function BentoTile({
  href,
  image,
  alt,
  title,
  text,
  className = '',
  position = 'center',
  icon,
  big = false,
}: {
  href?: string
  image: string
  alt: string
  title: string
  text: string
  className?: string
  position?: string
  icon?: React.ReactNode
  big?: boolean
}) {
  const frame = `card relative isolate flex min-h-[260px] items-end ${className}`
  const content = (
    <>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={big ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw'}
        className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/85 via-forest-950/25 to-transparent" />
      <div className="p-6 text-cream-50 sm:p-7">
        {icon && <span className="mb-3 inline-grid h-10 w-10 place-items-center rounded-full bg-yolk-500 text-ink">{icon}</span>}
        <h3 className={big ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'}>{title}</h3>
        <p className={`mt-2 max-w-md text-cream-100/85 ${big ? 'text-lg' : ''}`}>{text}</p>
      </div>
    </>
  )

  if (!href) return <article className={frame}>{content}</article>
  return (
    <Link href={href} className={`group ${frame}`}>
      {content}
      <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-cream-50 text-ink transition-transform duration-300 group-hover:-rotate-45">
        <ArrowRight className="h-5 w-5" />
      </span>
    </Link>
  )
}
