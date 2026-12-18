'use client'

import { useState } from 'react'
import Image from 'next/image'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import type { Menu } from '@/types'

function menuPages(menu: Menu) {
  if (menu.images?.length) return menu.images.map((img) => img.imageUrl)
  return menu.imageUrl ? [menu.imageUrl] : []
}

/**
 * Shows each menu's pages (uploaded in Venue Manager) at a readable size.
 * Tapping a page opens it full screen with pinch/scroll zoom.
 */
export function MenuSelection({ menus }: { menus: Menu[] }) {
  const withPages = menus.filter((m) => menuPages(m).length > 0)
  const [activeId, setActiveId] = useState(withPages[0]?.id)
  const [zoomIndex, setZoomIndex] = useState(-1)

  if (withPages.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] bg-cream-100 p-10 text-center">
        <p className="text-lg text-ink-soft">
          Our menu is being updated. Give us a ring or pop in and we&apos;ll tell you what&apos;s on.
        </p>
      </div>
    )
  }

  const active = withPages.find((m) => m.id === activeId) || withPages[0]
  const pages = menuPages(active)

  return (
    <div>
      {withPages.length > 1 && (
        <div role="tablist" aria-label="Menus" className="mb-8 flex flex-wrap gap-2">
          {withPages.map((menu) => (
            <button
              key={menu.id}
              role="tab"
              type="button"
              aria-selected={menu.id === active.id}
              onClick={() => setActiveId(menu.id)}
              className={`rounded-full px-5 py-2.5 font-semibold transition-colors ${
                menu.id === active.id ? 'bg-forest-800 text-cream-50' : 'bg-cream-200 text-ink hover:bg-cream-300'
              }`}
            >
              {menu.name}
              {menu.isEvent && <span className="ml-2 rounded-full bg-yolk-500 px-2 py-0.5 text-xs text-ink">Seasonal</span>}
            </button>
          ))}
        </div>
      )}

      {active.description && <p className="mb-6 max-w-2xl text-lg text-ink-soft">{active.description}</p>}

      <div className={`grid gap-6 ${pages.length > 1 ? 'md:grid-cols-2' : 'mx-auto max-w-2xl'}`}>
        {pages.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setZoomIndex(i)}
            className="group relative block overflow-hidden rounded-2xl bg-white text-left shadow-[0_24px_50px_-30px_rgba(13,31,22,0.55)] ring-1 ring-ink/10"
            aria-label={`${active.name}, page ${i + 1} of ${pages.length}. Open full screen`}
          >
            <Image
              src={src}
              alt={`${active.name}, page ${i + 1}`}
              width={1414}
              height={2000}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="h-auto w-full"
            />
            <span className="absolute bottom-4 right-4 rounded-full bg-forest-800/90 px-4 py-2 text-sm font-semibold text-cream-50 opacity-90 backdrop-blur transition group-hover:opacity-100">
              Tap to zoom
            </span>
          </button>
        ))}
      </div>

      <Lightbox
        open={zoomIndex >= 0}
        index={Math.max(zoomIndex, 0)}
        close={() => setZoomIndex(-1)}
        slides={pages.map((src, i) => ({ src, alt: `${active.name}, page ${i + 1}` }))}
        plugins={[Zoom]}
        zoom={{ maxZoomPixelRatio: 3 }}
        styles={{ container: { backgroundColor: 'rgba(13, 31, 22, 0.96)' } }}
      />
    </div>
  )
}
