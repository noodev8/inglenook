import Link from 'next/link'
import type { OpeningHours, VenueInfo } from '@/types'
import { Badge } from '@/components/brand/Badge'
import { groupedHours } from '@/lib/hours'
import { Facebook, Mail, Phone, Pin } from '@/components/ui/Icons'
import { LeafSprig } from '@/components/ui/Decor'
import { navigation } from './navigation'
import { telHref, fullStreet } from '@/lib/format'

interface FooterProps {
  venue: VenueInfo
  hours: OpeningHours
}

export function Footer({ venue, hours }: FooterProps) {
  const year = new Date().getFullYear()
  const { address, contact, social } = venue

  return (
    <footer className="grain relative overflow-hidden bg-forest-950 text-cream-100">
      <LeafSprig className="pointer-events-none absolute -right-6 -top-10 h-96 w-52 rotate-12 text-cream-50/[0.05]" />

      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Badge className="h-28 w-28" disc="var(--color-forest-800)" />
            <p className="mt-6 max-w-sm text-2xl font-bold leading-snug tracking-tight text-cream-50">
              Proper food, honest prices and a{' '}
              <span className="flourish text-yolk-400">warm welcome</span> on Union Street.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-yolk-400">Opening hours</h2>
              <dl className="mt-4 space-y-2">
                {groupedHours(hours).map((g) => (
                  <div key={g.days}>
                    <dt className="font-semibold text-cream-50">{g.days}</dt>
                    <dd className="text-cream-100/75">{g.times}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-yolk-400">Find us</h2>
              <ul className="mt-4 space-y-3 text-cream-100/85">
                <li className="flex gap-2.5">
                  <Pin className="mt-0.5 h-5 w-5 shrink-0 text-cream-100/50" />
                  <address className="not-italic">
                    {fullStreet(address.line1)}
                    {address.line2 && <>, {address.line2}</>}
                    <br />
                    {address.town} {address.postcode}
                  </address>
                </li>
                <li>
                  <a href={telHref(contact.phone)} className="flex gap-2.5 hover:text-yolk-400">
                    <Phone className="h-5 w-5 shrink-0 text-cream-100/50" />
                    {contact.phone}
                  </a>
                </li>
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`} className="flex gap-2.5 break-all hover:text-yolk-400">
                      <Mail className="h-5 w-5 shrink-0 text-cream-100/50" />
                      {contact.email}
                    </a>
                  </li>
                )}
                {social.facebook && (
                  <li>
                    <a
                      href={social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-2.5 hover:text-yolk-400"
                    >
                      <Facebook className="h-5 w-5 shrink-0 text-cream-100/50" />
                      Facebook
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-yolk-400">Explore</h2>
              <ul className="mt-4 space-y-2">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-cream-100/85 hover:text-yolk-400">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-cream-50/10 pt-6 text-sm text-cream-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {venue.name} Café, {address.town}
          </p>
          <p>We count visits to this website. No cookies, and nothing about you.</p>
          <p>
            <Link href="/credits" className="hover:text-cream-50">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
