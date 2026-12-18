import Image from 'next/image'
import type { ReactNode } from 'react'
import { LeafSprig } from './Decor'

interface PageHeroProps {
  kicker: string
  title: ReactNode
  intro?: ReactNode
  image: { src: string; alt: string; position?: string }
  children?: ReactNode
  tone?: 'cream' | 'forest'
}

/**
 * Header for inner pages: big headline on the left, a rounded photo on the
 * right that bleeds off the edge on large screens.
 */
export function PageHero({ kicker, title, intro, image, children, tone = 'cream' }: PageHeroProps) {
  const dark = tone === 'forest'
  return (
    <section
      className={`grain relative overflow-hidden ${dark ? 'bg-forest-900 text-cream-50' : 'bg-cream-100 text-ink'}`}
    >
      <LeafSprig
        className={`pointer-events-none absolute -left-10 bottom-0 h-72 w-40 ${
          dark ? 'text-cream-50/[0.06]' : 'text-forest-800/[0.07]'
        }`}
      />
      <div className="container-x grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-6 motion-safe:animate-rise">
          <p className={`kicker ${dark ? 'text-yolk-400' : 'text-forest-700'}`}>{kicker}</p>
          <h1 className="mt-5 text-[2.75rem] sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && (
            <div className={`mt-6 max-w-xl text-lg leading-relaxed ${dark ? 'text-cream-100/85' : 'text-ink-soft'}`}>
              {intro}
            </div>
          )}
          {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
        <div className="relative lg:col-span-6">
          <div className="card relative aspect-[4/3] rotate-[1.2deg] shadow-[0_30px_60px_-30px_rgba(13,31,22,0.6)] lg:aspect-[5/4]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: image.position || 'center' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
