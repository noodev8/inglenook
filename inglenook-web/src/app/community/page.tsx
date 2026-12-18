import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getVenueInfo } from '@/lib/services/venue'
import { reviewsTagged } from '@/lib/data/reviews'
import { ArrowRight, Basket, Facebook, Gift, Heart, Phone, Pin } from '@/components/ui/Icons'
import { LeafSprig } from '@/components/ui/Decor'
import { ReviewCard } from '@/components/ui/Reviews'
import { telHref, fullStreet } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Community & Welshpool Foodbank',
  description:
    'The Welshpool Foodbank runs from December 2026 to February 2027, led by Corey and the Inglenook Café. Plus free Christmas dinners, kids eat free and more.',
}

export default async function CommunityPage() {
  const venue = await getVenueInfo()
  const tel = telHref(venue.contact.phone)
  const childrenInNeed = reviewsTagged('community')[0]

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest-950 text-cream-50">
        <Image
          src="/images/stock/fairy-lights.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-50"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/30 via-forest-950/60 to-forest-950" />
        <div className="container-x py-20 text-center sm:py-28">
          <p className="kicker justify-center text-yolk-400">Giving back to Welshpool</p>
          <h1 className="mx-auto mt-5 max-w-4xl text-[2.9rem] motion-safe:animate-rise sm:text-7xl lg:text-8xl">
            More than <span className="flourish text-yolk-400">a café.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream-100/85 sm:text-xl">
            Led by Corey, the Inglenook team believe in looking after the town that looks after us. From the foodbank
            to free Christmas dinners, this is what we get up to when we&apos;re not frying eggs.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#foodbank" className="btn-yolk">
              Welshpool Foodbank <ArrowRight className="h-4 w-4 rotate-90" />
            </a>
            <a href="#christmas" className="btn-ghost-light">
              Christmas dinners
            </a>
          </div>
        </div>
      </section>

      {/* Foodbank */}
      <section id="foodbank" className="grain relative scroll-mt-20 overflow-hidden bg-cream-100 py-20 sm:py-28">
        <LeafSprig className="pointer-events-none absolute -right-10 top-10 h-96 w-52 text-forest-800/[0.07]" />
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-berry-500 px-4 py-1.5 text-sm font-semibold text-cream-50">
                <span className="h-2 w-2 rounded-full bg-cream-50" /> December 2026 – February 2027
              </p>
              <h2 className="mt-6 text-5xl sm:text-6xl">
                Welshpool <span className="flourish text-forest-700">Foodbank.</span>
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
                <p>
                  This winter, Corey and the Inglenook are running the Welshpool Foodbank, with support from businesses
                  all round the town and our local councillors.
                </p>
                <p>
                  It&apos;s simple: people who need a little help can come along and take what they need for themselves
                  and their children. As well as food, we&apos;re collecting toys so that every child has something to
                  open this Christmas.
                </p>
                <p>
                  We started filling the shelves with six trolleys of donations from Andrew&apos;s Fish Bar and the
                  Inglenook, and the town has been brilliant ever since. Every donation is hugely appreciated.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="card relative col-span-2 aspect-[16/10]">
                <Image
                  src="/images/community/foodbank-shelves-2.jpg"
                  alt="Foodbank shelves stocked with long-life milk, soups, tins, jams and peanut butter"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[center_40%]"
                />
              </div>
              <div className="card relative aspect-square">
                <Image
                  src="/images/community/foodbank-shelves-3.jpg"
                  alt="Shelves of pasta, rice, tinned tomatoes and pasta sauces"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="card relative aspect-square">
                <Image
                  src="/images/community/foodbank-shelves-1.jpg"
                  alt="Shelves of biscuits, chocolate bars and sweets"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* How it works */}
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            <HowCard
              icon={<Basket className="h-6 w-6" />}
              title="Need a hand?"
              tone="forest"
            >
              Come along to the foodbank and take what you need for yourself and your children. Everyone is welcome.
            </HowCard>
            <HowCard icon={<Heart className="h-6 w-6" />} title="Donate food" tone="cream">
              Drop off tins, packets, long-life milk and treats at the foodbank, or hand them in at the café
              on {fullStreet(venue.address.line1)} during opening hours.
            </HowCard>
            <HowCard icon={<Gift className="h-6 w-6" />} title="Give a toy" tone="yolk">
              Unwanted toys in good condition help make Christmas a bit more special for local children. Bring them to
              the café or the foodbank.
            </HowCard>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-cream-50 p-7 ring-1 ring-ink/10 sm:flex-row sm:items-center">
            <p className="max-w-xl text-lg">
              <strong>Not sure where to go or what&apos;s needed most?</strong> Give the café a ring or message us on
              Facebook and we&apos;ll point you in the right direction.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={tel} className="btn-primary">
                <Phone className="h-4 w-4" /> {venue.contact.phone}
              </a>
              {venue.social.facebook && (
                <a href={venue.social.facebook} target="_blank" rel="noopener noreferrer" className="btn-ghost text-forest-800">
                  <Facebook className="h-4 w-4" /> Facebook
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Christmas */}
      <section id="christmas" className="scroll-mt-20 bg-forest-900 py-20 text-cream-50 sm:py-28">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="kicker text-yolk-400">Every December</p>
            <h2 className="mt-4 text-5xl sm:text-6xl">
              Nobody forgotten <span className="flourish text-yolk-400">at Christmas.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream-100/85">
              Christmas should be a time for everyone to enjoy a warm meal. The team cook and give away free fish and
              chip dinners to people in the community over the festive period, and deliver meals and gifts to the
              emergency services who spend Christmas keeping us safe.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-12">
            <figure className="card relative aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[460px]">
              <Image
                src="/images/community/fire-crew-christmas.jpg"
                alt="The Inglenook team handing Christmas meals and presents to the local fire crew in front of their engine"
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-forest-950/80 px-4 py-2 text-sm backdrop-blur">
                Meals and presents for the fire crew
              </figcaption>
            </figure>
            <div className="grid gap-5 md:col-span-5">
              <figure className="card relative aspect-[4/3]">
                <Image
                  src="/images/community/air-ambulance-christmas.jpg"
                  alt="Delivering Christmas dinner to the Wales Air Ambulance crew beside their helicopter"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover object-[center_35%]"
                />
                <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-forest-950/80 px-4 py-2 text-sm backdrop-blur">
                  Christmas Day dinner for the air ambulance crew on duty
                </figcaption>
              </figure>
              <figure className="card relative aspect-[4/3]">
                <Image
                  src="/images/community/christmas-fish-and-chips.jpg"
                  alt="Stacks of fish and chip boxes ready to be given away as free Christmas dinners"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-forest-950/80 px-4 py-2 text-sm backdrop-blur">
                  Free fish &amp; chip dinners
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* All year round */}
      <section className="bg-cream-50 py-20 sm:py-28">
        <div className="container-x">
          <p className="kicker text-forest-700">All year round</p>
          <h2 className="mt-4 max-w-3xl text-5xl sm:text-6xl">
            Looking after <span className="flourish text-forest-700">our young people.</span>
          </h2>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <StoryCard
              image="/images/community/kids-eat-free.jpg"
              alt="Children enjoying free meals together on the grass in the summer holidays"
              kicker="Summer holidays"
              title="Kids eat free"
            >
              The summer holidays can be tough for families, with children out of school and the cost of feeding them
              adding up. So Corey and the team run a kids eat free scheme right through the summer break. It&apos;s a
              simple idea with a big impact.
            </StoryCard>
            <StoryCard
              image="/images/community/youth-club-christmas.jpg"
              alt="Youth club members enjoying a free Christmas dinner at the Inglenook"
              kicker="Every Christmas"
              title="Youth club Christmas meals"
            >
              We&apos;re big supporters of the local youth club and put on free Christmas meals for the young people
              each year, a chance for them to come together, celebrate and feel part of the community.
            </StoryCard>
          </div>

          {childrenInNeed && (
            <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
              <ReviewCard review={childrenInNeed} className="bg-yolk-400/25" />
              <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-forest-800 p-8 text-cream-50">
                <p className="text-2xl font-bold leading-snug tracking-tight">
                  Running an event or a cause in Welshpool and need hot food? Have a chat with Corey.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href={tel} className="btn-yolk">
                    <Phone className="h-4 w-4" /> Call the café
                  </a>
                  <Link href="/visit" className="btn-ghost-light">
                    <Pin className="h-4 w-4" /> Find us
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function HowCard({
  icon,
  title,
  tone,
  children,
}: {
  icon: React.ReactNode
  title: string
  tone: 'forest' | 'cream' | 'yolk'
  children: React.ReactNode
}) {
  const styles = {
    forest: 'bg-forest-800 text-cream-50',
    cream: 'bg-cream-50 text-ink ring-1 ring-ink/10',
    yolk: 'bg-yolk-500 text-ink',
  }[tone]
  const iconStyle = tone === 'forest' ? 'bg-yolk-500 text-ink' : 'bg-forest-800 text-cream-50'
  return (
    <div className={`rounded-[var(--radius-card)] p-7 ${styles}`}>
      <span className={`inline-grid h-12 w-12 place-items-center rounded-full ${iconStyle}`}>{icon}</span>
      <h3 className="mt-5 text-2xl">{title}</h3>
      <p className="mt-3 leading-relaxed opacity-85">{children}</p>
    </div>
  )
}

function StoryCard({
  image,
  alt,
  kicker,
  title,
  children,
}: {
  image: string
  alt: string
  kicker: string
  title: string
  children: React.ReactNode
}) {
  return (
    <article className="card flex flex-col bg-cream-100">
      <div className="relative aspect-[16/10]">
        <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="p-7 sm:p-9">
        <p className="kicker text-forest-700">{kicker}</p>
        <h3 className="mt-3 text-3xl sm:text-4xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{children}</p>
      </div>
    </article>
  )
}
