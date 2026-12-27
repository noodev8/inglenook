'use client'

import { useState } from 'react'
import Image from 'next/image'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import type { Menu } from '@/types'

function menuPages(menu: Menu) {
  if (menu.images?.length) return menu.images.map((img) => img.imageUrl)
  return menu.imageUrl ? [menu.imageUrl] : []
}

/**
 * Every menu uploaded in Venue Manager, one after another, each under its own
 * title. The title stays pinned while its pages scroll past, and is repeated
 * full screen, so it's always clear which menu (and prices) you're reading.
 */
export function MenuSelection({ menus }: { menus: Menu[] }) {
  const [zoom, setZoom] = useState<{ menuId: string; page: number } | null>(null)
  const withPages = menus.filter((m) => menuPages(m).length > 0)

  if (withPages.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] bg-cream-100 p-10 text-center">
        <p className="text-lg text-ink-soft">
          Our menu is being updated. Give us a ring or pop in and we&apos;ll tell you what&apos;s on.
        </p>
      </div>
    )
  }

  const zoomed = withPages.find((m) => m.id === zoom?.menuId)

  return (
    <div>
      {withPages.length > 1 && (
        <nav aria-label="Choose a menu" className="mb-6 grid gap-3 sm:flex sm:flex-wrap">
          {withPages.map((menu) => (
            <a key={menu.id} href={`#${menu.slug}`} className="btn-ghost !py-3.5 text-lg text-forest-800">
              {menu.name}
            </a>
          ))}
        </nav>
      )}

      <div className="space-y-16 sm:space-y-24">
        {withPages.map((menu) => {
          const pages = menuPages(menu)
          return (
            <section key={menu.id} id={menu.slug} aria-labelledby={`${menu.slug}-title`} className="scroll-mt-[72px]">
              <div className="sticky top-[72px] z-20 -mx-5 mb-5 flex items-center justify-between gap-4 bg-forest-800 px-5 py-4 text-cream-50 shadow-lg sm:mx-0 sm:rounded-b-2xl sm:px-7 sm:py-5">
                <h2 id={`${menu.slug}-title`} className="min-w-0 break-words text-3xl sm:text-5xl">
                  {menu.name}
                </h2>
                <span className="shrink-0 text-sm font-medium text-cream-100/80">Tap to zoom</span>
              </div>

              {menu.description && <p className="mb-5 max-w-2xl text-lg text-ink-soft">{menu.description}</p>}

              <div className={`grid gap-6 ${pages.length > 1 ? 'md:grid-cols-2' : 'mx-auto max-w-3xl'}`}>
                {pages.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setZoom({ menuId: menu.id, page: i })}
                    className="block cursor-zoom-in overflow-hidden rounded-2xl bg-white text-left shadow-[0_24px_50px_-30px_rgba(13,31,22,0.55)] ring-1 ring-ink/10"
                    aria-label={`${menu.name}, page ${i + 1} of ${pages.length}. Open full screen`}
                  >
                    <Image
                      src={src}
                      alt={`${menu.name}, page ${i + 1}`}
                      width={1414}
                      height={2000}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      loading="eager"
                      className="h-auto w-full"
                    />
                  </button>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <Lightbox
        open={Boolean(zoomed)}
        index={zoom?.page ?? 0}
        close={() => setZoom(null)}
        slides={
          zoomed
            ? menuPages(zoomed).map((src, i) => ({ src, alt: `${zoomed.name}, page ${i + 1}`, title: zoomed.name }))
            : []
        }
        plugins={[Captions, Zoom]}
        carousel={{ finite: true }}
        zoom={{ maxZoomPixelRatio: 3 }}
        styles={{ container: { backgroundColor: 'rgba(13, 31, 22, 0.96)' } }}
      />
    </div>
  )
}
