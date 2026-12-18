import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from '@/components/ui/Icons'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-forest-950 text-cream-50">
      <Image
        src="/images/stock/welsh-hills.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/90 to-forest-950/30" />
      <div className="container-x py-24">
        <p className="kicker text-yolk-400">Page not found</p>
        <h1 className="mt-5 max-w-2xl text-6xl sm:text-7xl">
          Lost in the <span className="flourish text-yolk-400">hills?</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg text-cream-100/85">
          We couldn&apos;t find that page, but the kettle&apos;s on and breakfast is served all day.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-yolk">
            Back to the café <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/menus" className="btn-ghost-light">
            See the menu
          </Link>
        </div>
      </div>
    </section>
  )
}
